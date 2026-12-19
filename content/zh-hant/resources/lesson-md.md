---
title: "LESSON.md"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/lesson-md"
source_updated: "2026-10-24T08:37:08-04:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一種針對區塊式 eLearning 課程的開放純文字格式，外加一個能以此格式撰寫課程、評量與整包教材的代理技能。"
url: https://lesson.md/
author: "Dan Bashaw (LXD Integral)"
author_url: https://lxdintegral.com/
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source, multimodal]
resource_type: [open format or specification, agent skill]
access: [free]
last_verified: "2026-09-20"
level: [higher ed]
audience: [instructional designers, curriculum designers, software developers, educational technology developers]
confidence: high
connected_resources: [id-toolbox, liascript]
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
connected_concepts: [learning-design, open-source, online-teaching-and-learning, multimodal, educational-technology-developers, assessment, edtech-platform]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**LESSON.md** 是一種針對區塊式 eLearning 內容的開放格式：一個帶 YAML frontmatter 的 Markdown 檔案，以 `:::` 指示詞描述文字、圖片與知識檢核，人可以直接讀，任何工具也能解析。它之所以存在，是因為課程內容通常被鎖在單一編輯工具裡，也因為[[llm|大型語言模型]]只能協助它們真正讀得到的課程。

## 你可以用它做什麼
在任何文字編輯器裡寫好一課，再匯入任何支援此格式的工具，不必複製貼上或重新排版。互動元件——有作答次數上限與各選項回饋的多選知識檢核——以簡單的屬性表達，而不是靠圖形介面。放在教材包根目錄的 `ASSESSMENT.md` 會成為課程的計分[[assessment|評量]]。專案也附帶一個 `lesson-md` 技能，教 Claude、Codex 或其他[[agentic-ai|代理]]使用這套格式，因此用平實語言描述一門課程，就能取回課程、評量與完整的教材包。

## 適用對象
希望自家內容能熬過工具更換的教學設計師與課程創作者、想要一套使用者已經看得懂的匯入匯出格式的 eLearning 廠商，以及任何想在可讀格式之上打造 AI 輔助撰寫的人。貢獻者包括 LXD Integral 的 Dan Bashaw，該格式有公開的變更紀錄，已到 v1.8。
