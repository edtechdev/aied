---
title: "MyEssayFeedback"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/my-essay-feedback"
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一個由教師掌控的大學作文 AI 回饋平台：回饋提示取自 200 多種類型的 OER 庫、學生對每項 AI 建議撰寫結構化反思、教師儀表板附有 AI 班級摘要，並透過 LTI 與 Canvas、Blackboard 和 Moodle 整合。"
url: https://myessayfeedback.ai/
author: "Eric Kean"
resource_type: [assessment instrument, application, prompt or gem library]
access: [freemium]
last_verified: "2026-11-12"
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [metacognition, self-regulated-learning]
assessment: [ai-feedback-quality, feedback-literacy, formative-assessment]
ethics: [ai-use-disclosure]
audience: [instructors, learners, faculty developers]
level: [higher ed]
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
connected_concepts: [ai-feedback-quality, feedback-literacy, formative-assessment, metacognition, self-regulated-learning, ai-literacy]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

MyEssayFeedback 把教師放在學生與模型之間。教師不把通用[[conversational-ai|聊天機器人]]交給學生，而是設定作業、選擇 AI 可以提供哪幾種回饋，然後同時閱讀草稿與學生對 AI 說法的書面反思。這個設計押注的是：[[ai-feedback-quality|AI 回饋]]的價值在於它開啟的修改對話，而不在於它產出的評語數量。

## 你可以用它做什麼

建立作業，從平台的 [200 多種共享提示的 OER 庫](https://myessayfeedback.ai/oer/types-of-feedback-library)挑選回饋類型（論點發展、論證結構、證據、文法、風格），或自己撰寫。學生透過 LMS 或存取碼提交草稿，就你選定的面向收到回饋，然後完成一份結構化的[[reflection|反思]]：哪些接受、哪些質疑、接下來要改什麼。教師儀表板會把每篇作文與回饋、反思並列顯示，並有一份 AI 產生的班級摘要，報告全班的常見強項與弱項，讓下一次上課可以針對這些地方。[[peer-review|同儕互評]]與 AI 迴圈並行，整合則透過 LTI 進入 Canvas、Blackboard 與 Moodle。

反思這一步最值得研究：它明確試圖把[[ai-feedback-quality|AI 回饋]]變成判斷的對象，而不是標準答案，也最接近[[feedback-literacy|回饋素養]]研究中所描述、決定評語究竟能不能改變草稿的那項能力。因為這個迴圈圍繞修改而非分數，它同時也扮演[[formative-assessment|形成性評量]]的基礎設施，儘管平台本身並不評分。

## 適用對象

想要 AI 回饋但不願交出「它能說什麼」控制權的大一寫作教師與英語系、補充人工輔導的寫作中心、想要在沒有課程的情況下取得草稿結構化回饋的個別學生，以及自學家庭的[[parents-and-families|家長]]。創辦人 Eric Kean 在西華盛頓大學任教二十年，並開發開放教育科技；AI 寫作研究常被引用的寫作教師 Anna Mills 擔任本專案顧問，並撰寫了反思範本。

## 注意事項與限制

網站宣稱有 12,000+ 名學生、700+ 門課程與 41,000+ 篇已審閱作文。這些是廠商自報的數字，不是獨立稽核。FERPA 遵循、GDPR 就緒與無障礙也同樣是廠商自己的說法；作文經 Azure OpenAI 處理，網站聲明不用於訓練模型，學區應在資料處理協議中確認，而不是從行銷頁面上採信。定價採免費增值模式，並依對象而異：新教師第一學期免費（需申請，每校限三個名額），之後每名學生每學期約 \$12 至 15 美元，個別學生另有按次計費的方案，第一次審閱免費。與 [[generative-ai|ChatGPT]] Plus、Packback 和 Grammarly 的比較表是廠商自製的。與 UC Davis 在 PAIRR 專案上的合作是研究協作，並不是該平台能改善寫作的已發表證據。
