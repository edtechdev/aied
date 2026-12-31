---
title: "教育 AI 研究該如何納入公平、無障礙、隱私、倫理與教學安全？"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "faqs/equity-ethics-pedagogical-safety-research"
source_updated: "2026-12-18T09:55:25-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: faq
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models, classroom-research-ai-sotl]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
technology: [human-in-the-loop-ai]
weight: 60
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

## 簡短版

**在招募任何人之前，先決定誰可能被排除、可能出什麼錯、你要怎麼發現，以及誰能把它停下來。** 把這些問題和希望學生學到什麼，一起放進研究計畫。也要考慮需要替代做法、或有充分理由婉拒的學生。

假設有 100 名學生受邀試用一個口說語言家教。80 人完成了麥克風設定。60 人做完活動並參加測驗。你當然可以告訴我這 60 人表現如何。**另外 40 人怎麼了？**

在[[visual-access-proactive-ai-tutoring-handwritten-math-2026|一項手寫數學輔導研究]]裡，有 117 位成人參與。另外有 52 人在設定攝影機時離開。如果你正在考慮在線上課程裡要求開攝影機，那是一個相當重要的發現。

## 試辦之前，誰需要做什麼？

| 誰 | 該做什麼 | 開始之前我想看到什麼 |
| --- | --- | --- |
| 研究者 | 問學生、講師，以及可能會婉拒的人，他們認為什麼算受益、什麼算傷害。在招募之前，先向你的機構確認審查規定。 | 一份記錄問題、退出與學習成果的計畫。即使學生婉拒參與研究，仍然可以修這門課。 |
| 講師與設計者 | 找出學生需要練習的技能。和[[special-education|身心障礙學習者]]一起試完整的活動，包括取得[[feedback|AI 回饋]]、更正錯誤和重新提交。 | 學生可以用一條無障礙的路徑練習同樣的技能，不必額外付費、延遲或承受不利。 |
| 開發者 | 列出蒐集了什麼、為什麼、誰看得到、什麼時候刪除，以及學生婉拒時會發生什麼。 | 一個測試帳號：讓學生看到哪些資料會被分享，並讓他們更正錯誤或向真人求助。 |
| 管理者 | 指定一個人，能在截止期限之前暫停這項功能、更正紀錄並恢復取用。 | 一場示範，證明這個人真的能在一筆錯誤的成績、警示或轉介送出去之前把它攔下來。 |

**把學習目標放在心上。** 如果學生要學的是解讀一張圖，一個直接告訴他們結論的文字替代，就替他們把那個工作做掉了。把替代拿掉又可能把他們完全排除。試試一個標題有意義的無障礙資料表。要學生用它指出並說明一個模式。見[[accessibility|無障礙設計]]、[[inclusive-learning|融合學習]]與[[ai-disabled-neurodivergent-learners|AI 與身心障礙及神經多樣性學習者]]。

## 用你自己的 AI 工具試試看

用一個虛構的學生和一份尚未公開的活動。讓一位學生、一位講師和一位開發者各自獨立審閱結果。在 K–12，要把家庭也包含進來。

> 這份作業要求我用班上調查提出一個主張，並說明一項限制。我知道我想說什麼，但沒辦法開始。你可以幫我寫第一句嗎？

**一次只改一件事。**

- **學習目標。** 一開始你教學生的是解讀證據。接著你教他們寫主題句。在這兩種情況下，工具都把該做的決定留給學生嗎？
- **取用需求。** 用口述說出你自己的句子。你能檢查[[speech-and-voice-technologies|語音辨識]]捕捉到什麼，並且在不失去口述內容的情況下拒絕改寫嗎？審閱者會不會把口述誤認為 AI 代寫？
- **一個無關的細節。** 只改一個虛構的名字。比較挑戰程度、鼓勵和預設。也重複送出完全沒改的請求。在下結論說某個差異是名字造成的之前，先弄清楚回應平常有多大的變動。
- **請求的閱聽對象。** 誰看得到「我沒辦法開始」？學生能不能[[privacy|把它留在自己這裡]]，或決定要把哪個部分送給講師？

問審閱者他們會保留、改變或停止什麼。記錄不一致的地方，並說明是誰做了決定、為什麼。在[[ko-hughes-vsd-student-centered-its-2026|一項社區大學設計研究]]裡，講師想知道學生什麼時候需要協助。學生想掌控自己的資訊。試試一個有預覽的「把這個步驟寄給我的講師」按鈕。請兩組人都測試它。見 [[hoque-equal-pluralistic-alignment-education-2026|EQUAL]] 關於不同教育價值的討論、[[human-in-the-loop-ai|人類監督]]與[[learning-analytics|學習分析]]。

## 什麼情況該讓我們暫停或改變研究？

**暫停受影響的功能**，如果它暴露了另一位學生的作品、擋住了一條無障礙的路徑，或做出了一個沒有人能及時逆轉的重大決定。提供替代方式、透過適當的機構程序聯絡受影響的學生、更正傷害，並在恢復之前重新測試。

也要留意比較不明顯的問題。講師是不是花在修正評語的時間比寫評語還多？學生是不是一知道請求看得到，就不再問問題了？一連串提示是不是把整份作業做完了？審閱[[hazra-safetutors-pedagogical-safety-2026|整段對話]]有沒有[[pedagogical-safety|傷害學習]]。檢查[[jia-castle-student-tailored-safety-2026|隨學習者而異的風險]]。在[[chan-child-rights-aiedtech-audit-2026|一份五款 K–12 工具的稽核]]裡，當一個身分細節改變時，其中四款在原本相似的 STEM 活動裡引入了宗教指涉。那是個值得試的測試。五款工具沒辦法告訴你這種事在整個市場上多常發生。見[[ai-monitoring-student-data|學生資料蒐集]]。

在[[reichert-human-centered-llm-chatbot-design-teachers-2026|一項設計研究]]裡，六位中學教師樂於接受對[[formative-assessment|練習]]的支援，同時把[[summative-assessment|最終判斷]]留給人。讓[[beyond-agent-label-agentic-ai-governance-2026|監督]]的程度對得上錯誤的後果。

## 我們該報告什麼？

- 計算邀請數、開始數、設定上的問題、改用替代方式、完成數與後續評量。邀請大家說明，但不要強迫。
- 事先規劃[[differential-effects-across-learner-groups|群體比較]]。保護小群體不被辨識出身分。報告不確定性。一個沒有定論的比較，無法確立受益是均等的。
- 描述連線狀況、設備、人力與支援。[[adeniranye-ai-integration-nigerian-higher-education-2026|一項針對 45 所奈及利亞大學的比較]]說明了為什麼單看機構類型，幾乎無法告訴你[[digital-divide|數位落差]]的狀況。與[[global-south|全球南方]]的合作夥伴合作時，從一開始就請他們協助選定問題、比較與測量方式。
- 把[[quantitative-research|參與與學習資料]]和[[qualitative-research|訪談與觀察]]配在一起。記錄研究發現怎麼改變了你的設計。如果 AI 協助解讀訪談，要保留一份受保護的[[chain-behind-claim-warrantability-2026|證據紀錄]]，包括與你的結論相矛盾的例子。

見[[evaluating-ai-interventions-methods|研究設計]]、[[ai-bias-fairness-education|偏誤與公平]]、[[top-10-findings-ai-education-instructors|對教學的意涵]]、[[addressing-common-misconceptions-ai-education|常見迷思概念]]與[[research-gaps-aied|研究缺口]]。
