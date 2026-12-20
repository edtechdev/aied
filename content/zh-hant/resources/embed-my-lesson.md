---
title: "EmbedMy Lesson"
created: "2026-12-13T15:00:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一款開源應用程式與 ChatGPT、Claude 和 Grok 的連接器，把描述出來的課程變成可直接在聊天回覆中播放的 H5P 活動——涵蓋 55 種內容類型中的任一種——並交回一個 .h5p 檔案，供 Moodle 或 WordPress 使用。"
url: https://embed-my.org/
source_code: https://github.com/embed-my/website
author: "Missing Elements"
author_url: https://embed-my.org/support/
resource_type: [application, developer tool]
access: [free]
license: "MIT (site and H5P Toolkit); the H5P runtime the play page loads is GPL-3.0, and each H5P library keeps its own license"
last_verified: "2026-12-13"
foundations: [learning-design]
technology: [generative-ai, llm]
assessment: [formative-assessment]
audience: [instructors, instructional designers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/embed-my-lesson
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
source_updated: "2026-12-13T09:17:40-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [formative-assessment, learning-design, generative-ai, llm]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**EmbedMy Lesson** 把 H5P 創作放進 AI 聊天裡。描述一個測驗、一段互動影片或一個分支情境，回覆裡就帶著一個能就地播放的活動，外加一個 `.h5p` 檔案，可以直接放進 Moodle、WordPress 或任何其他 H5P 網站。它以連接器的形式面向 ChatGPT、Claude 和 Grok 運作；支援自訂連接器的聊天位址是 `https://mcp.embed-my.org/mcp`。

## 你可以用它做什麼

**不用安裝 H5P 也能做出[[formative-assessment|檢查題]]。** H5P 活動通常需要一個 H5P 網站來創作。這裡活動由聊天寫出來、在瀏覽器裡建構，所以一個五題測驗、一個拖字任務、一組對話卡片或一本互動書會直接出現在回覆裡，無需任何託管。應用程式認識 55 種 H5P 內容類型，可以按名稱索取，也可以從描述中自行挑選一種。

**把你自己的材料變成活動。** 起點可以是一個主題、貼上的文字、一個 PDF，或來自 YouTube 或 Vimeo 的影片。對影片，聊天並不觀看片段：你說明它的長度與內容，它便在你隨後透過播放活動來核對的時間點上放置問題。

**把結果帶到別處。** 每張卡片都能下載一個標準的 `.h5p` 套件，因此在聊天裡做出的成品可以透過機構自己的[[learning-design|課程設計]]和 LMS 交付。

**靠提問來迭代。**「把第二題改簡單些」會產生一張帶有改動後活動的新卡片，而不是打開一個編輯器工作階段。

## 適用對象

想要 H5P 式互動、但不想有伺服器、不想裝外掛、也不想學 H5P 編輯器的教師與教學設計者。它也適合那些已經在用[[generative-ai|生成式 AI]]備課、並希望產出是可攜帶的格式而不是一大段文字的人。一個接受連接器的聊天應用程式是唯一的前提，而那筆訂閱費才是真正的成本。

## 注意事項與限制

它免費、以 MIT 授權發布、無需帳號；網站稱檔案留在裝置上、伺服器不保留任何內容，細節見其隱私頁面。效率方面的說法——一個活動約有 70% 由瀏覽器端建構寫出，1,730 個 token，而同樣一課直接提問需要 5,680 個——是專案自己對[[llm|模型]]輸出的測量，只宜當作方向，不宜當作基準。產生的題目出自聊天，因此每個活動都需要在學習者接觸之前核查。套件以目前的 H5P 函式庫建構，需要 Moodle 4.5.11、5.0.7、5.1.4 或更新版本，或 WordPress 的 H5P 外掛 1.17 或更新版本。本站與 H5P Group 無隸屬關係。

## 相關概念

- [[formative-assessment]]
- [[learning-design]]
- [[generative-ai]]
- [[llm]]
