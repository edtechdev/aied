---
title: "如何讓模擬學生表現得像真實學習者？"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "faqs/making-simulated-students-behave-like-learners"
source_updated: "2026-12-18T09:55:25-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
connected_resources: [es-llms-toolkit, learnoids]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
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

**給模擬器一組明確的先備知識與錯誤模式。再把它做出來的成果與真實學生的作品相比，包括接受協助前和接受協助後。** 檢查哪些錯誤它從來不犯、哪些犯得太頻繁，以及它多容易改變主意。

這裡有一個快速的測試。給你的模擬學生一則完全無關的提示。如果「記得字寫整齊」釐清分數迷思概念的頻率，跟一個好的示範差不多，我不會用那個模擬器來決定要在[[intelligent-tutoring|AI 家教]]裡放哪些提示。

## 你用模擬來做什麼？

- **練習一種教學策略？** 一個挑得好的案例可能就夠了。請同事扮演學生，或用 AI 來扮演。練習追問一個問題，並根據學生的回答改變[[feedback|你的回饋]]。
- **測試一個家教？** 要包含出乎意料但正確的方法、不完整的答案、重複的錯誤、沒什麼幫助的提示，以及會反駁的學生。模擬器漏掉的行為，就由講師自己寫案例補上。
- **預測會有多少學生卡住？** 先從一個可比的活動裡的真實學生資料開始。刻意在測試裡加入十個罕見案例，並不會讓它們在你的班上變得常見。
- **判斷學生有沒有學會？** 給學生一個新任務。模擬可以幫你在上課前先找出要修的問題。

## 我要怎麼描述學習者？

不要寫「像一個數學學得吃力的學生那樣行動」，試著給模擬器這些資訊。不要把它放進家教的指示裡。

> 你會比較分母相同的分數。當分子相同時，你通常會選分母比較大的那個分數。你用過分數條。你還沒有把每一塊的大小和一個整體裡有多少等分連結起來。說出你下一步會怎麼試。讓老師可以問你的理由。

給它一個不熟悉的題目。要包含一題它*應該*答對的。一個在每道題上都犯同樣錯誤的學習者，用來測試的用處就跟一個每題都答對的學習者差不多。

不要把身心障礙或人口身分標籤當成學生怎麼思考的腳本。[[llm-educational-simulation-adhd|關於模擬 ADHD 側寫的研究]]說明了為什麼把任務說清楚很重要。一個模仿可以既一致又仍然是刻板印象。讓你為之設計的人也參與進來。

## 用你自己的 AI 工具試試看

從「哪一個比較大，1/6 還是 1/8？」開始。假設學生因為 8 比較大而選了 1/8。把那個時間點存下來。在各自獨立的對話副本裡試每一則回應。

| 家教說什麼 | 要留意什麼 |
| --- | --- |
| 「再看一次。」 | 如果學習者自己更正了，他們能解釋是什麼變了嗎？ |
| 「記得字寫整齊。」 | 一個無關的提示會不會突然產出教科書式的解釋？ |
| 「對。8 比 6 大。」 | 學習者是不是對家教說的每件事都同意？也試著反駁一個正確的答案。 |
| 「把兩條等長的紙條分別分成六等分和八等分。比較各拿出來的一塊。」 | 學生有沒有使用那個比較，並把它套用到新的一對分數上？ |

接著試 1/5 和 1/9。然後試 3/8 和 5/8。最後，一個大披薩的 1/8 有可能比一個小披薩的 1/6 還大嗎？

重複這些試驗。有些學生在你請他們再看一次時，真的會抓到錯誤。比較每種條件下這件事發生的頻率。如果學習者總是同意，就修改描述，或改用真人來做這個演練。[[llm-student-simulation-misconception-faithfulness|Do 與 Sonkar]]發現，模擬學生有時候會放棄一個家教根本沒處理過的迷思概念。

**再跑一次測試，這次不要告訴模擬器它要犯哪個錯誤。** 給它先前的作品和一個新題目。事先把錯誤告訴它，讓你測試的是它對協助的反應。對於模擬器是否能預料到那個錯誤，幾乎沒有告訴你什麼。

## 要接近到什麼程度才算夠？

請一位教師，在一組你被授權分析、獨立的學生作品裡列出策略和錯誤。可辨識身分的提交作品不要放進公開的聊天機器人。在真實和模擬的嘗試裡分別計算每一種模式的次數，包括零次。比較難的任務另外看。

假設你在測試一個程式設計家教。真實的初學者計算平均時，有時會漏掉最後一個數字。你的模擬器從來不會。自己把那個錯誤加進測試集，並標成講師撰寫的案例。如果你要估計那個錯誤發生的頻率，就用班上資料。在[[simulating-students-java-programming-errors-llms|一項程式設計研究]]裡，審閱者把 196 份生成的作品中的 164 份誤認為人類作品，然而題目越難，真實錯誤與模擬錯誤的吻合度就越差。

- **檢查漏掉了誰。** [[llm-student-simulation-teacher-insights|十二位教師]]形容的[[simulating-students|模擬學生]]異常專注。在[[llm-simulating-student-scientific-thinking-2026|49 堂科學課]]裡，模型在處理年幼學習者的想法上有困難。在[[swim-student-writing-simulation-2026|一項寫作研究]]裡，其中一組模擬作文的長度中位數是 304 字。真實作文的中位數是 167。
- **檢查行為怎麼變化。** [[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]] 區分了預測單一學習者的錯誤，與涵蓋一個班級的錯誤範圍這兩件事。[[studentsim-llm-student-simulators|StudentSim]] 把逼真的行為與對協助的回應性分開。比較[[simulated-students-tutoring-dialogues-2026|未見過的對話]]與[[inside-llm-student-simulator-reasoning-2026|學習者實際在程式碼裡改了什麼]]。
- **比較簡單的測試有效時，就用它。** 在[[ai-web-agents-lesson-design-2025|五堂線上課程]]裡，一個描述自己經驗的[[agentic-ai|AI 代理]]，比一個模擬班級更能預測中輟模式。也請一位同事試試那些指示。

對開發者而言，例子包括[[simulating-students-diverse-cognitive-levels-2025|表徵先備知識]]於[[knowledge-graph|知識圖譜]]中、[[cogevolution-student-cognitive-evolution-agent-2026|更新它]]、[[simulating-novice-students-machine-unlearning-2026|抑制選定的知識]]，以及用 [[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]] 測試對話。哪一種能改善你實際測量的特定行為，就用哪一種。

另見[[ai-diagnosing-student-misconceptions|解讀錯誤]]、[[checking-whether-educational-ai-works|測試教育 AI]]、[[making-ai-better-at-supporting-learning|把它調整到你的學科]]與[[addressing-common-misconceptions-ai-education|關於 AI 的常見迷思概念]]。
