---
title: "精通教學設計（Master Instructional Design）"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/master-instructional-design"
source_updated: "2026-09-24T05:08:48-04:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一個 Claude 技能，把資深教學設計師的方法打包成十五種互動模式與三十一份隨選參考檔案，涵蓋學習與發展的完整光譜。"
url: https://github.com/narosemena/master-instructional-design
source_code: https://github.com/narosemena/master-instructional-design
author: "Norman Arosemena"
author_url: https://www.linkedin.com/in/normanarosemena/
resource_type: [agent skill]
access: [free]
license: "CC BY-NC-ND 4.0"
last_verified: "2026-09-24"
foundations: [learning-design, design-thinking]
pedagogy: [professional-training, online-teaching-and-learning]
technology: [generative-ai, prompt-engineering]
ethics: [universal-design-for-learning, inclusive-learning]
assessment: [assessment, feedback]
audience: [instructional designers, faculty developers, administrators]
level: [adult learning, higher ed]
confidence: high
connected_resources: [id-toolbox, education-agent-skills]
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
connected_concepts: [learning-design, design-thinking, professional-training, online-teaching-and-learning, assessment, generative-ai, universal-design-for-learning, ai-literacy]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Master Instructional Design** 是一個 Claude 技能，把一位在職實務者的方法打包成隨選顧問：十五種互動模式、三十一個只在相關時才載入的參考檔案，以及一套涵蓋九個面向的稽核框架——對齊、以學習者為中心、認知負荷、練習與遷移、回饋品質、參與度、視覺設計、包容性與顧問姿態。它涵蓋學習與發展的完整光譜，而不只是課程設計：從需求與任務分析，到以 Storyline、Rise 與 Captivate 製作 eLearning、帶領與虛擬工作坊設計、學習者體驗設計、L&D 團隊的敏捷實務、以 Kirkpatrick 層級與 Phillips ROI 進行的[[assessment|評量規劃]]，以及給學習長的組織學習策略。它的參考檔案也收錄了這個領域的學術經典，並能產出已填妥的成品，例如講師指南、對齊矩陣與內容稽核；它會先診斷專案，再開始撰寫任何內容。

這個技能附帶一套支援性的外殼：兩個子代理，一個負責需求訪談、一個負責[[assessment|評量]]架構；一些鉤子（hooks）會把每則提示導向相關的參考檔案，並保護自身檔案不被誤改；另有跨會話的專案記憶，以及可選的 Perplexity、Google Drive 與 Notion 連接器，使用各使用者自己的憑證。它可以作為上傳的技能安裝到 Claude Projects，或把技能、鉤子與代理複製到專案設定中，安裝進 Claude Code。

## 授權條款與注意事項

授權為 Creative Commons BY-NC-ND 4.0，而作者明示的條款對多數機構讀者都很重要：歡迎個人、非商業的研習與專業進修，但商業使用、再散布與白標（white-labeling）需要商業授權。儲存庫報告在十項自訂挑戰中取得 320 分中的 314 分，這是作者自行的評分而非獨立評量；同一位作者也以此框架販售顧問服務與工作坊。專案被描述為與其僱主無關的個人計畫，最後一次提交是在 2026 年 4 月。
