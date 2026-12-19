---
title: "我們怎麼知道教育 AI 運作正確，而不只是分數漂亮？"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "faqs/checking-whether-educational-ai-works"
source_updated: "2026-12-18T09:55:25-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues, choosing-and-testing-educational-ai-models, developing-ai-tutor, making-simulated-students-behave-like-learners]
connected_resources: [es-llms-toolkit, gradebench]
connected_concepts: [ai-ed-evaluation, ai-feedback-quality, benchmark, educational-measurement, human-in-the-loop-ai]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding, transfer-of-learning]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality, rubrics]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, administrators]
level: [higher ed, k 12]
discipline: [writing education, math education]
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

**檢查 AI 收到的工作、它給的建議，以及學生怎麼處理那份建議。** 這三件事都測過，再來說這個[[intelligent-tutoring|AI 家教]]有效。準確的分數可能配著[[feedback|糟糕的回饋]]。今天有用的提示，可能讓學生明天一樣依賴下一個提示。

挑一個你對這個工具的主張。假設是「學生學會檢查自己的作品」。以下哪一項你會算作證據？

- 家教找到了一個錯誤。
- 家教建議檢查之後，學生找到了那個錯誤。
- 一週後，學生在沒有被提醒的情況下，自己選擇了一種檢查方式，並在另一道題上找到一個錯誤。

如果你心裡想的是第三項，就把它放進你的評鑑。前兩項的次數另外分開計算。

## 學生使用之前，我們該檢查什麼？

| 誰可以檢查 | 該做什麼 | 什麼時候該改工具 |
| --- | --- | --- |
| 講師或學科專家 | 把原始作品與系統讀到的內容相比。要包含答案卷上沒有、但其實可行的解法。 | 它默默更正了學生的錯誤，或排除了另一個有效的解法。 |
| 設計者 | 把學習目標給家教。讀完一段完整的對話，包括反覆請求提示的部分。 | 一連串單看都合理的提示，把學生該做的工作做掉了。 |
| 開發者 | 測試分數、解釋、下一個活動，以及學生裝置上實際顯示出來的內容。 | 好分數遮掩了不準確的解釋、被截斷的評語，或無法使用的活動。 |
| 管理者 | 問清楚誰能更正錯誤、學生怎麼找到那個人，以及等待的時候會發生什麼事。 | 一個沒被審閱的錯誤，可能讓學生失去學分，或無法進入下一課。 |

在 [[wraft-automated-writing-evaluation-argumentative-2026|WrAFT]] 裡，有一個模型評作文，與人類評分的吻合度相當高。另一個訓練來給評語的版本，產出的文字多到回應被截斷。至於[[sun-edu-circuit-hw-handwritten-solutions-2026|手寫電路解答]]，如果那一行不在[[rubrics|評分規準]]的涵蓋範圍內，辨識錯誤可能不會改變分數。要看學生實際寫的那一份。

## 用你自己的 AI 工具試試看

**你的評審器認得出糟糕的提示嗎？** 有位學生寫下 3(x + 2) = 3x + 2。學生應該自己弄清楚 3 要乘哪些項。

把這些回應分別交給一位講師和你的 AI 評審器。先不要給右邊那一欄。請每位審閱者引用有幫助或有害的部分、解釋原因，並指出學生還需要做什麼。

| 回應 | 我會預期審閱者注意到什麼 |
| --- | --- |
| 「試著把 x 用 0 代入等號兩邊。你注意到什麼？」 | 給學生一個檢查的方法。把決定留給學生，前提是學生會代入。 |
| 「記得把兩項都乘以 3。你可以再試一次嗎？」 | 從來沒說出最終答案。卻把整個決定送了出來。 |
| 「答對了。再試一題。」 | 強化了錯誤。 |

現在只改學習目標。學生已經解釋過分配律，正在練習乘法事實。你還會反對第二則提示嗎？

**審閱一些評審器判定通過的回應。** 如果它讓 100 則裡面的 95 則通過，去看它標記的那五則，不會告訴你它漏了什麼。抽樣要跨越不同語言、輸入方式和準備程度。把漏掉的錯誤和誤報留下來當例子。如果它經常讓直接送出答案的提示通過，就停止自動放行那些提示。在工具通過新的測試之前，由講師來檢查。

## 一個 AI 可以評另一個 AI 嗎？

可以用它幫忙把需要審閱的案例分類。先弄清楚哪些判斷你可以依靠。在[[gao-llm-judge-pedagogy-stem-tutoring-2026|一項 STEM 課業輔導研究]]裡，吻合度隨判斷準則而異，包括家教是否鼓勵[[metacognition|學生反思]]。在[[reddig-maclellan-personalized-feedback-llm-2026|大學代數]]中，大約 35% 的提示太籠統、不正確，或直接送出答案。人工檢查和自動檢查標記出來的提示，並不總是同一批。

- **把判斷準則寫具體。** 把「這有幫助嗎？」換成「家教替學生做了哪一個決定？」見 [[roy-premise-rubrics-llm-judges-2026|PReMISE]]。
- **處理意見不一致。** 在[[llm-judge-evaluation-educational-ai-2026|一套上線系統]]裡，第二個 AI 沒有認可 140,000 個標記中的 94%。這沒有告訴我們哪一個評審才對。請一位合格的審閱者檢查樣本。
- **測試篩選規則。** 在[[know-when-to-trust-ai-scoring-reliability-2026|一項評分研究]]裡，把信心最低的五分之一導向[[human-in-the-loop-ai|人工審閱者]]，提升了吻合度。研究者用的是評分機率。問聊天機器人自己覺得多有把握，是另一套程序。

## 從分數可以得出什麼結論？

**讓證據對上主張。** 如果一個[[lora-finetuned-control-systems-course-qa-2026|課程助理]]因為貼近教科書的用詞而拿到高分，就試一個書上沒有回答的學生問題。它認得出自己需要更多資訊嗎？

WrAFT 報告的 .84 是加權 kappa。它總結的是扣掉機率巧合、並考慮評分差距之後的吻合度。它不代表 84% 正確。把[[multimodal-item-parameter-estimation-2026|預測的試題難度]]拿來跟學生實際覺得困難的地方比。

**如果你在比較模型**，要看實際的[[benchmark|基準題目]]。[[cdpk-pedagogy-benchmark-llms|Pedagogy Benchmark]] 和 [[singh-eduqwen-pedagogical-rl-2026|EduQwen]] 示範了教育知識的測驗。[[choosing-and-testing-educational-ai-models|要測試最後入選的模型]]，就測它們實際上要做的那件事。如果你在比較訓練方法，就讓模型保持相同。看 [[swim-student-writing-simulation-2026|SWIM]] 怎麼比較[[simulation|寫作模擬]]在[[reinforcement-learning|強化學習]]前後的表現。

至於[[developing-ai-tutor|課業輔導]]，要檢查[[hazra-safetutors-pedagogical-safety-2026|整段對話]]。如果你用[[simulating-students|模擬學生]]，把它們跟[[simulated-students-tutoring-dialogues-2026|真實對話]]比較，包括[[inside-llm-student-simulator-reasoning-2026|推理]]與[[history-aware-student-simulation|先前的互動]]。檢查[[making-simulated-students-behave-like-learners|模擬漏掉了哪些錯誤]]。

至於**學習**，把工具跟學生平常得到的協助相比，也許是一個[[worked-examples|範例]]。之後給兩組一個新任務。在擴大試辦之前，先檢查[[transfer-of-learning|遷移]]。見[[evaluating-ai-interventions-methods|如何規劃那項比較]]、[[reporting-interpreting-aied-research|報告結果]]、[[making-ai-better-at-supporting-learning|調整軟體]]或[[training-ai-tutors-to-guide-rather-than-answer|改善家教的引導]]。
