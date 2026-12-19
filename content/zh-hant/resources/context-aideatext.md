---
title: "conText"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一個免費的瀏覽器家教，能讀取筆記本照片、PDF 或文字，接著以英語或西班牙語用蘇格拉底式對話引導學生，並在學生說話時即時畫出他們所連結概念的圖譜。"
url: https://context.aideatext.ai/?lang=en
author: "AIdeaText"
author_url: https://aideatext.ai/
resource_type: [ai tutor, application]
access: [free]
last_verified: "2026-11-12"
pedagogy: [socratic-method, metacognition, scaffolding]
technology: [conversational-ai, knowledge-graph, speech-and-voice-technologies]
assessment: [formative-assessment]
audience: [learners, instructors, faculty developers]
level: [k 12, higher ed]
translation_of: "resources/context-aideatext"
source_updated: "2026-12-16T14:34:11-05:00"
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
connected_concepts: [socratic-method, knowledge-graph, metacognition, scaffolding, formative-assessment, speech-and-voice-technologies]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

conText 是某個方向最簡潔的小型示範——[[intelligent-tutoring|AI 家教]]多半只是談論、鮮少真正實作：模型不回答學生的問題，而是問下一個問題，並且在學生說話時把他們的想法畫成圖譜。上傳一頁筆記本的照片、一份 PDF 或一段文字，工具會先說出它理解到什麼，然後開始一段口說的[[socratic-method|蘇格拉底式]]對話。學生說出的每個想法都會成為即時[[knowledge-graph|知識圖譜]]中的節點；當對話把它們連結起來時就會出現邊，面板也會回報還有多少想法尚未連結。

## 你可以用它做什麼

整個循環刻意保持精簡。材料送進去（上限 10 MB、八頁 PDF 或 15,000 字元文字），家教讀回來，對話以語音進行；網站也表示家教不評分，也不替學生寫作。圖譜是讓這段工作階段在事後仍具價值的產物：它顯示學生實際把哪些想法放進關係之中、哪些仍懸而未連，這比一份聊天逐字稿具體得多。工作階段可匯出為圖譜 XML 檔，改天重新上傳即可繼續；按下刪除鍵會立即清除，否則伺服器會在一小時後丟棄。

這種組合——一個忍住不給答案的家教，加上推理的視覺化紀錄——正是[[scaffolding|鷹架]]與[[metacognition|後設認知]]反思試圖達成的效果，也讓[[teacher-role|教師]]有具體的東西可以追問，而不是一篇完成的文章或一個正確的數字。網站自己的說法是：當[[generative-ai|生成式 AI]] 能產出正確結果之後，正確結果已不再能證明理解，因此歷程必須是可見的。

## 適用對象

正在研讀一篇讀物或一份習題的學生，希望被提問而不是被代為回答；想以低利害方式檢核學生能否串連概念的老師；以及正在尋找具體歷程證據範例的教學發展人員。教師版有一份對齊[[curriculum-design|課程]]的指南，提供英語、西班牙語、葡萄牙語與法語版本；工具本身支援英語與西班牙語，操作導覽影片則是西班牙語。

## 注意事項與限制

面向學生的工具並未公布價格或帳號機制，而機構部署（雲端、地端或混合）須透過個別提案與會議洽談；因此「免費」應視為 2026 年 11 月公開示範版的狀態，而非保證。文字與影像會送到由 Claude 驅動的託管服務，網站本身也提醒使用者在上傳前先移除姓名、金額、地址與公司名稱，等於把去識別化的責任轉嫁給上傳者，而不是平台。除非匯出，工作階段會在一小時後自動刪除。背後的公司也向機構推銷一套更完整的推理圖譜評量平台，其關於區辨演繹、歸納、溯因與類比圖譜的說法來自四份參考文獻。網站稱此為示範，大規模驗證仍待進行。
