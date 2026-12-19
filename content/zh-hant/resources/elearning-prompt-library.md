---
title: "eLearning Prompt Library 與 ActionMap Prompt Studio"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "Sunil Iyer 的兩個教學設計儲存庫：一套 22 則可複製貼上的 AI 提示函式庫，每則標註其應用的學習理論；以及 ActionMap Prompt Studio，一個純瀏覽器的建置工具，能把績效目標與 SOP 轉成 JSON 提示，並在固定的無障礙外殼中呈現模型的回覆。"
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT (the prompt library; the studio states none)"
last_verified: "2026-11-28"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: "resources/elearning-prompt-library"
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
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
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**eLearning Prompt Library** 是 Sunil Iyer 的 GitHub 儲存庫，蒐集為[[learning-design|教學設計]]師、eLearning 開發者與 L&D 專案經理撰寫的[[prompt-engineering|AI 提示]]。22 個提示檔案分置於七個類別資料夾——教學設計、內容開發、Articulate Storyline 與 Rise、評量、專案管理、QA 與審閱，以及 AI 媒體。每個檔案都是一個含方括號佔位符的可複製貼上區塊，並標明所應用的[[learning-theories|學習理論]]；另有一份搭配的參考文件列出六大族群的六十種理論。作者的說法是：通用提示產出的內容看起來像教材，卻沒有扎根於人們如何學習；而為每則提示標註具名理論，正是讓這套集合可用的關鍵。

**ActionMap Prompt Studio** 是同一位作者的純瀏覽器搭檔，位於 [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio)。它接收一個績效目標與一份來源流程，從同一套六十種理論中選出主、輔理論，組裝出一則輸出限定為 JSON 的主提示。提示需手動複製到 Gemini、Claude 或 [[generative-ai|ChatGPT]]，回覆再貼回來，由一個固定的課程外殼渲染成單一自足的 `.html` 檔。整個過程不在伺服器上執行，也不涉及 API 金鑰。

## 你可以用它做什麼

這套函式庫依製作任務而非依工具編排。其教學設計提示涵蓋對照[[bloom-taxonomy|Bloom 分類法]]的落差分析、認知負荷稽核、把領域專家筆記轉成教案、選擇理論、規劃 Gagné 九事件模組、行動對映與 UDL 無障礙稽核。內容類提示用於建立分鏡外殼、旁白腳本與 ARCS 動機檢視。Storyline 與 Rise 的提示處理觸發邏輯、Rise 區塊排序與 HTML5 互動規格；評量提示涵蓋分支情境、題庫與 Kirkpatrick 評估計畫；另有兩則專案管理與兩則 QA 提示補齊整套內容。

這些提示不綁定工具——README 表示它們可在 Claude、ChatGPT 或 Gemini 中執行——貢獻指南則要求每位作者提供三到五則簡短的「Notes」，附上迭代訣竅。

工作室把同一套理論變成三個步驟的製作路徑。你輸入目標與 SOP；決策引擎挑選理論，並把修訂版 Bloom 動詞規則與八年級可讀性上限嵌入提示；你把該提示複製到模型，再把 JSON 貼回來。接著由外殼提供版面，因此即使模型寫出糟糕的標記，也弄不壞頁面。

其儲存庫包含兩份由同一份來源文件（一份釣魚郵件應變 SOP）產出的匯出檔：一個被動式學習頁面，含翻卡與「正確／不正確」評分；以及一個行動對映的模擬，從一封偽冒的高階主管郵件開始，並以時間軸呈現後果。這一對範例是作者主張最清楚的示範，但屬於作者自己的比較，而非獨立測試。

輸出是單一 HTML 檔，README 表示適合用於網站主機、嵌入 Rise 360 或以 SCORM 包裝。

## 適用對象

想要一個標註理論的起點、而不是空白提示框的教學設計師與教育科技開發者，以及正在製作 Articulate Rise 或 Storyline 課程的 L&D 團隊。它適合已經知道哪種理論適用於某個專案、只想要提示鷹架的人。這是一套面向成人與[[professional-training|職場學習]]的專業製作工具組，而不是給學生用的課堂工具。

工作室適合同一個人在較後面的階段使用，也就是交付物是情境模擬而非文件的時候。它要求提供來源流程，因此與其說是教學工具，不如說先是職場或法遵工具。

## 注意事項與限制

- **數量對不上。** 函式庫 README 的徽章與其類別表都寫 23 則提示；儲存庫實際只有 22 個 Markdown 提示檔，其索引表也止於 22。
- **理論標註是作者自己的對映。** 沒有任何機制驗證某則提示真的套用了它所標明的理論。「有證據依據」與「可投入製作」都是作者的主張，每個輸出在進入課程之前仍需領域內容的檢查。工作室的六十理論庫也是同一套未經檢證的對映。
- **無障礙是主張，不是稽核。** 工作室的外殼被描述為鎖定且符合 WCAG 2.1 AA，但未報告任何第三方檢查。把它當成比模型生成的頁面更好的起點，而不是合規紀錄。
- **示範比較出自作者本人。** 同一份 SOP 的兩份匯出檔，讓被動頁面與行動對映模擬並列；後者是否教得更多則未經測量。
- **兩者的授權不同。** 提示函式庫採 MIT 授權，可自由複製與改作，但須標明出處。工作室儲存庫未聲明授權，因此其程式碼可閱讀，但未授權重複使用。
- **非常年輕且未經檢驗。** 函式庫只有一位貢獻者、兩顆星，建立於 2026 年 11 月 15 日；工作室建立於 2026 年 11 月 26 日，有八次提交、兩顆星。兩者都未發布任何 release。採用數據為 2026 年 11 月 28 日所見。
- **依賴模型。** 工作室的輸出品質取決於模型回傳的 JSON；格式錯誤的回覆與不合適的理論選擇，都會原封不動地落進外殼。
