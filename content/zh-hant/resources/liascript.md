---
title: "LiaScript"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/liascript"
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一種開放的 Markdown 方言，能把純文字檔變成瀏覽器中的互動課程，附有測驗與可執行的程式碼，另有一個用來建課的多代理助理。"
url: https://liascript.github.io/
source_code: https://github.com/LiaScript/LiaScript
author: "André Dietrich and contributors"
resource_type: [open format or specification, developer tool, collection of tools]
access: [free]
license: "BSD-3-Clause"
last_verified: "2026-09-24"
foundations: [learning-design]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source]
audience: [instructors, learners, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [lesson-md]
connected_videos: [liascript-hello]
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
connected_concepts: [learning-design, open-source, online-teaching-and-learning, active-learning, cs-education, edtech-platform]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**LiaScript** 是一種擴充的 Markdown 方言，以及它的解譯器。一個純文字檔就能變成互動式課程：同一份文件可以當敘事閱讀、當投影片播放，或當課程逐步操作，全部在瀏覽器中進行。無論撰寫或閱讀，都不需要安裝任何東西。

## 你可以用它做什麼

測驗以教師熟悉的形式呈現，包括單選、矩陣題、文字輸入、下拉選單與填空，全部直接寫在 Markdown 裡。程式碼區塊可以設成可編輯、可執行，用於[[cs-education|程式設計]]教學；巨集系統把 JavaScript 程式庫包成可重複使用的區塊，讓互動圖表不必由每位作者自己寫程式。課程可以放在作者原本存放文字的任何地方，不會被某項服務綁住，而且一切都在用戶端執行，所以載入後的課程可離線使用。LiaScript Exporter 可把課程打包成 SCORM，供 Moodle、ILIAS 及其他[[edtech-platform|學習管理系統]]使用。

## 用來建課的教學代理

專案也發布一個用來撰寫 LiaScript 課程的**[教學代理](https://github.com/LiaScript/teaching-agent)**，採 Boost Software License 1.0 授權。四個代理分別負責教學、視覺設計、學習者審閱與發布，圍繞單一專案檔運作，該檔案保存課程狀態；流程採「先定義」：目標、對象與教學法都在動筆之前定案，之後才過驗證關卡。草稿可以由指定的學習者人物誌來審閱，檢查[[cognitive-load-theory|認知負荷]]與假設的先備知識。這個代理不綁定編輯器，能從同一份規格生成 Claude Code、Copilot、Codex、Cursor 或網頁聊天的設定；儲存庫本身也是現成的範例，內含一門關於歐盟 NIS2 指令的六單元課程，以及一份說明它如何產生的文件。

## 說明與注意事項

LiaScript 免費，沒有付費方案，也不需要帳號，並以 BSD-3-Clause 授權公開開發，機構可以自行架設與修改。若要在規模化情境中依賴 Live Classroom 功能，值得先仔細看看，因為即時同步使用的是共用服務，而非純本機渲染。教學代理問世不久、採用者不多，請把它當成可用的原型，而不是有支援的產品。
