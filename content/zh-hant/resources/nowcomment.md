---
title: "NowComment"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/nowcomment"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一個免費、需註冊帳號的註記平台，討論串附著在特定句子、圖像區域與影片時間戳上，而以 OpenAI 為基礎的「AI 思考夥伴」可以針對選取的段落起草回覆，供學生編輯後再張貼。"
url: https://nowcomment.com/
author: "Paul Allison"
author_url: https://youtube.com/@paulallison
resource_type: [application, collection of activities]
access: [free with account]
last_verified: "2026-11-12"
foundations: [ai-literacy, human-ai-collaboration]
pedagogy: [collaborative-learning, student-ai-interaction]
assessment: [peer-assessment, ai-feedback-quality, formative-assessment]
audience: [instructors, learners, faculty developers]
level: [k 12, higher ed]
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
connected_concepts: [collaborative-learning, peer-assessment, ai-feedback-quality, formative-assessment, human-ai-collaboration, student-ai-interaction]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

NowComment 把一段文字、一張圖片或一段影片變成討論介面：留言以討論串形式附著在它們所回應的確切句子、段落、圖像區域或時間戳上，因此班級對話會錨定在證據上，而不是漂散成一串留言。AI 層就在同一個介面上運作。可以對讀者選取的段落詢問一個[以 OpenAI 為基礎](https://nowcomment.com/)的「AI 思考夥伴」，結果會以可編輯的草稿形式送達。

## 你可以用它做什麼

上傳文件、邀請讀者，任何被選取的段落都可以承載多個對話，顯示在側欄或行內。在雙擊的句子或段落上按 **Ask AI** 會開啟夥伴選擇器：讀者選擇一個 *GPT Thinking Partner*、寫下問題、可選填一段關於讀者自己的說明，並可反覆按 **Resubmit** 直到輸出可用。回覆在張貼前會就地編輯，這讓學生成為 AI 文本的共同作者，而不是轉發者。經審核的夥伴目錄與使用者自建的夥伴並列，網站的說明資源也包含[[prompt-engineering|提示]]指南，讓助理持續要求讀者規劃修改，而不是直接產出修改。搭配的 *GPT Dialogue Notebook* 模式會蒐集每週的書面紀錄，以及它們所連結的讀物、圖片與影片，[[privacy|隱私]]設定依文件而定，因此 AI 對話會在一學期中累積，而不是每次工作階段重置。內建[[learning-analytics|分析]]會統計每份文件的留言與造訪次數，並可匯出為 CSV。

註記迴圈本身就是[[collaborative-learning|協作學習]]較早期意義下的設計：讀者回應同一份證據，討論串記錄了誰對哪一句說了什麼。由於回覆可以來自同儕或 AI，它也可作為低風險的[[peer-assessment|同儕評量]]介面，而夥伴提示可以對準[[ai-feedback-quality|有用 AI 回饋]]的特質，而不是對準答案。

## 適用對象

在 [[k-12|K-12]] 或[[higher-ed|高等教育]]帶領細讀、文件研讀或媒體分析的教師，以及希望學生公開地與助理協商文本、而不是在私密聊天視窗裡進行的教師發展人員。維護者 Paul Allison 在[他的 YouTube 頻道](https://youtube.com/@paulallison)定期錄製操作導覽與課堂示例，包括一系列關於寫作課堂中 AI 思考夥伴的影片，這是在把班級投入之前實際看清夥伴工作流程的方法。

## 注意事項與限制

帳號免費，文件可以公開或與受邀群組共享。AI 夥伴在 OpenAI [[llm|大型語言模型]]上執行，因此被選取的段落與問題會離開平台自有主機，並受該供應商條款約束。學區在與未成年人使用前應先閱讀資料處理安排。輸出受權杖上限限制，網站表示仍在擴大；夥伴目錄需要登入才能查看；AI 介面是產品中變動很快的部分：請把這裡描述的任何能力視為 2026 年 11 月網站的狀態，而不是定型的功能集。
