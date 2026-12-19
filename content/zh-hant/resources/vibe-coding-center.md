---
title: "Vibe-Coding Center"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/vibe-coding-center"
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一份給教育者的實用指南，說明如何用 AI 編碼助理建置靜態教育網站：四份分別處理設計、安全、學生隱私與修復的 Markdown 指令檔，外加一座可供代理使用的技能庫與可下載的完整套件。"
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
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
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Vibe-Coding Center** 是 Miguel Guhlin 的免費實用指南，寫給想用 AI 編碼助理[[vibe-coding|氛圍編程]]一個小型靜態教育網站的[[teacher-role|教師]]——出口票、測驗、班級作品集——而且不會順便把暴露的 API 金鑰或學生資料一起送上線。

## 你可以用它做什麼

指引由四個指令檔承載：`WEB_DESIGN.md`、`EDU_COMPLIANCE.md`、`securevcc.md`，以及較新的第四份指南 Vibe-Code Rescue，用來穩定一個不斷壞掉的專案。把它們下載到專案根目錄，並附上一份填好的 `PROJECT_BRIEF.md`，記錄你要建置什麼、服務對象是誰，然後要求助理讀取並套用全部四份；指南明白指出，檔案存在不等於已生效，因此必須在請求中指名這些檔案。可讀的指南會逐一解說，包括一套分享前的四項檢查：少蒐集一點學生資料、檢查是否暴露 API 金鑰、讓工具的設計貼合其學習任務，以及在信任修復之前先重現並修好錯誤。

指南之外還有一座含 25 項可重用技能的庫，涵蓋學習、寫作、證據與應用開發等工作流程，每一項都以 Markdown 提供，附上設定提示與使用提示，另有概念草圖與主視覺插畫，用來提示而非直接提供完成品。每項技能也可以在專案內建立為代理技能。完整套件包含四份主打指南、29 個可供代理使用的技能檔（指南本身也計入）、SecureVCC 的參考與來源檔案、`AGENTS.md` 與 `CLAUDE.md` 的指標範例、主視覺與兩份視覺說明，以及含資源審查與重建腳本的網站原始碼。下載旁另附一份 SHA-256 清單，閱讀不需要帳號。

配套的 [EduSynth Hub 範例](https://mguhlin.github.io/funquiz/examples.html) 頁面把成果呈現為可運作的靜態工具，而不是截圖：一個能依所選 SOLO 分類層級出題的出口票產生器、一個在 GitHub Pages 上以單一 HTML 檔構成的學生作品集，以及一座可搜尋的專業發展資源庫，全部在使用者端執行，不需要 LMS 登入。

## 適用對象

[[k-12|K-12]] 與[[higher-ed|高等教育]]中，能說清楚自己想要什麼工具、也願意檢查助理產出結果的教師與[[stakeholders|教學設計師]]。它也適合想在任何人發布面向學生的工具之前，先有一套共同檢查清單的系所，以及以動手建置、而非以批判來教[[ai-literacy|AI 素養]]的教師。

## 注意事項與限制

這個中心是指引，不是法遵產品：教育指南把工程防護與法律審查、學校授權分開，因此工程審查無法取代其中任何一項。安全指南要求提供來源證據與安全的合成測試，而不是把一個隱藏的按鈕、一個能運作的登入或一份乾淨的掃描報告，當成私人資訊已受保護的證明。重建已發布的 HTML 頁面需要 Python 與 `requirements.txt` 列出的相依套件，那是建置相依，不是訪客相依。儲存庫採 MIT 授權，第三方美術與連結的專案則各自保留其條款，記載於 `CREDITS.md`；網站把設計微調歸功於 Damir Sokolovsky 的 unslop，採 CC BY 4.0。
