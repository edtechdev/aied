---
title: "Code Viva"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一個免費的瀏覽器工具，能為程式設計課程的每位學生進行書面、限時版的程式碼口試，提出分數並附上引用的證據，供教師核可。"
url: https://code-viva.hintwise.org/
author: "Code Viva"
author_url: https://code-viva.pisan.me/
resource_type: [assessment instrument, application]
access: [free]
last_verified: "2026-11-04"
assessment: [oral-assessment, process-oriented-assessment, academic-integrity]
discipline: [cs education]
audience: [instructors]
level: [higher ed]
translation_of: "resources/code-viva"
source_updated: "2026-11-04T17:55:00-05:00"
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
connected_concepts: [oral-assessment, process-oriented-assessment, academic-integrity, cs-education]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

Code Viva 會為程式設計課程的每位學生進行書面、限時版的[[oral-assessment|口試]]（viva），每人約十五到二十分鐘，過程中不需要教師在場。它會讀取學生提交的程式碼與提交歷程，針對該學生自己的函式、命名與提交記錄寫出四到六個問題，並給每位學生一組個人連結來作答。

## 你可以用它做什麼

提交內容可來自 Gradescope 匯出檔、Canvas 下載的 zip、每個學生一個資料夾的 zip，或附有讀取權杖的 GitHub Classroom。教師可設定場次長度、題數與截止時間，以 1.25 倍到 3 倍標記延長時間，並在送出連結前閱讀、編輯或替換生成的題目。題目涵蓋遞迴的基底情況、邊界防護、資料結構選擇、語意不明的變數名稱、規模與追蹤、作業說明中的句子，以及提交模式，例如一次大量提交或深夜提交。答案以回覆代碼傳回，審閱畫面會在每份逐字稿旁顯示建議的 0 到 3 分與作為依據的句子，另有一個依「值得進一步對談的程度」排序的標記佇列。結果可匯出為 CSV，另有十一門示範課程，讓讀者用虛構資料跑完整個流程。

## 適用對象

程式設計課程的教師，想要取得學生能解釋自己程式碼的證據，且寧可與一小份名單上的學生對談，而不是全部學生；提交記錄相關的題目使它成為一種[[process-oriented-assessment|歷程導向評量]]。

## 注意事項與限制

所有運算都在瀏覽器中進行：課程資料存在本機儲存空間並可匯出為 JSON，題目放在連結中瀏覽器不會傳給伺服器的那一段，答案也只以學生選擇送出的代碼回傳，因此沒有任何學生資料會流向第三方。出題器是規則式而非模型驅動。依工具自己的說法，其程式碼讀取器屬於啟發式，特殊格式或巨集可能讓某個函式被漏掉；分數也可能獎勵「知道術語」而非「理解程式碼」，這正是分數僅為供教師核可的建議、且工具建議把利害關係壓低的原因。本工具未公布授權，也未公開原始碼儲存庫；由於連結本身攜帶題目，長度會達到數 KB，足以在學習管理系統的訊息框中換行顯示。
