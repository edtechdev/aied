---
title: "edrys-Lite"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一個開源、以瀏覽器運作的遠距實驗室教室：學生以連結加入、在某個測站共用真實設備，並在房間中協作；本地開發伺服器可讓 AI 代理建置實驗，另有家教代理在實驗進行中回答學生問題。"
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
translation_of: "resources/edrys-lite"
source_updated: "2026-12-01T18:30:00-05:00"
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
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**edrys-Lite** 是一個完全在瀏覽器中運作的遠距實驗室教室。[[teacher-role|教師]]以 `lab.yml` 檔撰寫一堂課，在其中指定房間、測站與模組；學生開啟連結，持有該測站的人便透過點對點連線，把真實設備——Arduino、機器人、序列埠儀器——分享給房間裡的每個人。伺服器上無須安裝任何東西、沒有資料庫、也不用帳號：身分是在瀏覽器中產生的一組金鑰，課程狀態以 CRDT 同步，因此兩位學生同時編輯同一段程式碼也不會互相覆蓋。

若網路封鎖 WebRTC，課程可以改為退回 WebSocket 中繼，這是機構可能需要自行架設的唯一一項基礎設施。

## 你可以用它做什麼

一個**測站**是連接到硬體的一個瀏覽器分頁。一個**房間**把學生分組，可移動、拆成討論小組，或鎖定成只有教師能在房間之間移動人員。一個**模組**是一個窗格——編輯器、終端機、序列埠繪圖器、視訊畫面、測驗——模組之間透過一套小型即時 API 互相溝通，因此測站的量測值可以出現在學生的圖表中，學生的程式碼也能在測站的開發板上執行。專案附有模組庫與實驗範本：供弗萊貝格工業大學（TU Bergakademie Freiberg）課程使用的嵌入式系統、ROS2 機器人、web-serial 入門範本、Arduino Alvik 範本。

這使它成為一種[[virtual-labs|遠距實驗室]]，服務那些確實有硬體但數量不足的課程，而不是[[simulation|模擬]]器。實驗器材維持真實；搬到線上的是工作檯、排隊順序與房間。

### 兩個[[pedagogical-agent|代理]]

專案在 2026 年底加入 AI 層，兩個代理刻意設計成不對稱。

**教師代理**執行於本地開發伺服器（`edrys-dev`），就是你自己的程式碼代理——Claude Code 或 Copilot——透過 MCP 連線。它會從停靠在進行中課程旁的聊天面板編輯 `lab.yml` 與你的模組，也能讀取正在進行的課程：有哪些房間、哪些使用者、哪個模組送了什麼訊息，以及你自己程式碼的錯誤。一個沒接到任何東西的「Execute」按鈕，會以一則從未抵達的訊息現形，而不是只能從設定檔猜測。

**家教代理**透過課程工具列上的按鈕提供給學生。它會以學生的語言回答關於實驗的問題，給提示而非解答，並讀取目前的 `lab.yml` 以及該學生所在房間中模組所分享的內容。實驗檔旁的 `tutor.md` 用來引導它——「任務 2 是關於延遲數值，不要給出數字」——而學生永遠不會收到這個檔案。

每個問題都會在一個空資料夾中啟動獨立程序，沒有工具、沒有 MCP 伺服器、也沒有你的任何設定，因此學生無法透過家教代理觸及你的檔案或你的 shell。對於沒有單一「停用工具」開關的代理，伺服器會逐一停用每項工具，並丟棄任何仍使用了工具的答案。速率限制以每位學生每小時與每門課分別計算，聊天內容在瀏覽器與教師分頁之間加密，學生也會被告知是由 AI 回答，且教師可以讀取對話。

## 適用對象

已擁有實驗器材、卻無法讓每個人都實際上機的課程：嵌入式系統、機器人、控制與量測，以及同一問題的學校版本——一塊 Arduino 要供一整班使用。它也適合想打造實驗模組而非平台的開發者：模組就是普通的 web components，課程檔則是一份簡短的 YAML 文件。

## 注意事項與限制

這套軟體以 Mozilla Public License 2.0 免費釋出。**代理並不是同樣意義上的免費**：每個問題都會消耗代理所登入帳號的額度，而用個人的 Claude 或 [[generative-ai|ChatGPT]] 方案來回答一整班，可能違反其條款，因此一堂課最好準備一組 API 金鑰。家教功能需要 Node.js 20 或更新版本與本地的程式碼代理，這意味著教師的電腦是教室的一部分——學生工作期間該分頁必須保持開啟。

這些限制是誠實的。家教看不到學生的螢幕或終端機，因此會請學生貼上輸出。`tutor.md` 不是機密儲存處，因為有心的學生可能說服家教把它複述出來。兩個代理都會出錯，專案自己也這麼說：先用第二個瀏覽器以學生身分試跑實驗、在代理寫的程式碼於測站執行前先讀過一遍，並在最初幾堂課留意學生提出的問題。

平台本身在一篇會議論文中描述——Dietrich、Zug、Aubel 與 Hyadi（2026），*Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*，收於 Auer 等編，《Smart Technologies for an All-Electric Society》（STE 2025），Springer，pp. 83–95，[https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8)。該章並非開放取用，因此以上內容全部來自專案自身的文件、儲存庫與部落格；其摘要描述了相同的架構——以 WebRTC 傳輸、以 Yjs 處理分散式狀態、以可擴展性與韌性論證無伺服器設計，以及把模組分享視為 OER。

## 為何它屬於虛擬與遠距實驗室之列

它是文獻不斷描述、卻鮮少真正建構出來的那種安排的一項具體實作：真實器材、遠端存取、多位學生共用一套裝置、無須維護伺服器。它也像實驗檯一樣承載[[pedagogy|教學]]法——設計工作落在課程檔與任務裡，而不是在平台裡——這正是遠距實驗室[[meta-analysis-systematic-review|範疇回顧]]所指出的缺口。它還把 [[llm|LLM]] 協助放在文獻最薄弱之處：在實驗課的進行之中，而非旁邊，並且明確區分負責建置的代理與負責協助的代理。
