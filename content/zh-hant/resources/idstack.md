---
title: "idstack"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/idstack"
source_updated: "2026-09-24T05:08:48-04:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一套開源的十一個 Claude Code 技能，依教學設計的證據基礎稽核課程，並為每項建議標註證據等級。"
url: https://idstack.org/
source_code: https://github.com/savvides/idstack
author: "savvides"
resource_type: [agent skill, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [learning-design, design-thinking, ai-literacy]
pedagogy: [online-teaching-and-learning, active-learning]
technology: [open-source, generative-ai, prompt-engineering]
ethics: [accessibility, universal-design-for-learning, bias-mitigation]
assessment: [assessment, formative-assessment, feedback]
audience: [instructional designers, instructors, curriculum designers, faculty developers]
level: [higher ed, adult learning]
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
connected_concepts: [learning-design, design-thinking, online-teaching-and-learning, accessibility, universal-design-for-learning, assessment, generative-ai, open-source]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**idstack** 是一套以證據為本的 [[learning-design|教學設計]]開源技能集，共十一個技能，以 Claude Code 外掛形式發布，並附帶一個搭配使用的 Chrome 側邊面板擴充功能。這些技能不是替你起草課程，而是稽核課程：它們對照修訂版[[bloom-taxonomy|布魯姆分類法]]為學習目標分類、檢查目標、活動與評量之間的建構式對齊、標出認知負荷問題，並對照 WCAG 2.1 AA 與通用設計學習（Universal Design for Learning）檢視無障礙。每一項建議都帶有證據等級，從 T1（統合分析與隨機對照試驗）到 T5（專家意見）。專案聲稱其引用出自十一個研究領域的 108 項同儕審查研究；這個數字是專案自己的說法，其參考文獻以 Markdown 公開，審閱者可以自行核查。

課程可透過 Canvas API 連線、IMS Common Cartridge 檔案、SCORM 套件、編輯工具匯出的 PDF，或貼上的文件進入系統。一份共享的專案資訊清單會跨工作階段記住這門課程，而流程技能會串接各設計階段並跳過已完成的工作。審查報告對照 Quality Matters 的八項標準與探究社群（Community of Inquiry）架構，分別呈現教學臨場、社會臨場與認知臨場，再依嚴重程度為建議排序。

## 採用前須知

這個外掛需要 Claude Code 與 bash shell 才能安裝；PowerShell 與 cmd 無法執行安裝腳本，若要檢視分數趨勢則建議具備 Python 3。課程資料留在讀者自己電腦上的專案資料夾裡，只有透過使用者主動呼叫的整合（例如 Canvas API 呼叫）才會離開。Chrome 擴充功能的即時推論需要讀者自備免費的 Google AI Studio API 金鑰，不過模擬模式可以在沒有金鑰的情況下示範其效果。專案自標 3.5.1.0 版為 beta，並警告次要版本之間可能出現破壞性變更；它發布在 savvides 的 GitHub 帳號下，而不是由具名作者發布。
