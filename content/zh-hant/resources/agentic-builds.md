---
title: "Agentic Builds"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/agentic-builds"
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一座開放式的課堂應用展示架，這些應用是透過向編碼代理下提示打造而成，依六條教學路徑編排，背後還有一個更完整的 35 個建置的藝廊——每個應用都從一個教學問題出發，並附上自己的 AI 使用揭露。"
url: https://marcwatkins.org/builds/
source_code: https://github.com/mwatkins03-netizen?tab=repositories
author: "Marc Watkins"
author_url: https://marcwatkins.org/about/
resource_type: [app gallery, collection of tools]
access: [free]
last_verified: "2026-11-13"
foundations: [learning-design, agentic-ai]
pedagogy: [desirable-difficulties]
technology: [generative-ai, simulation]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed]
connected_resources: [vibe-coding-center]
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
connected_concepts: [vibe-coding, learning-design, desirable-difficulties, agentic-ai, generative-ai, simulation]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Agentic Builds** 是 Marc Watkins 的開放式課堂應用展示架，這些應用是在與編碼代理對話的過程中打造出來的——其中三十五個收在 Grove Lab 藝廊裡，每一個都從一個教學問題出發，並附上自己的 AI 使用揭露。

## 你可以用它做什麼

六條路徑組織起這個合集。獨立學習應用是學生開啟、完成並匯出的一項聚焦活動——*Pause Before You Prompt* 在使用 AI 之前先要求提出關鍵來源與真正重要的問題，*Sentence Sound Lab* 則讓句子長短變得可以聽見。遊戲化應用與[[simulation|模擬]]從 *Career Futures*——一個由即時資料驅動、關於 AI 暴露與勞動的決策遊戲——延伸到 *The AI Midway*——一場由[[higher-ed|高等教育]]對 AI 臨時拼湊而相互矛盾的反應所組成的嘉年華。研究與外部資料類的建置從 API 與檔案庫取材：*The Complaint Atlas* 透過 TypeSafe AI 的 Jev 模型閱讀 CFPB 的學生貸款申訴敘述，*Body of Evidence* 則在九大身體系統中追問「你怎麼知道？」。[[desirable-difficulties|合意困難]]彙整了刻意讓學生慢下來的建置——*Omelas: The Classroom Walk*、*The Focus Classroom*，以及海明威〈大二心河〉的野外版。教師與課程設計工具包括一個作業指引產生器，可輸出能直接用於 Blackboard 的 HTML。[藝廊](https://mwatkins03-netizen.github.io/The-Grove-Lab/gallery.html) 增加了搜尋、「接近我的想法」標籤與建置請求表單，因此這個合集同時也是設計需求的入口。

## 適用對象

想看到一個小應用如何對應單一教學問題的完整範例的教師與[[stakeholders|教學設計師]]，以及正在尋找可交付同事參考的範本之教師發展人員。每個建置都是[[vibe-coding|憑感覺寫程式]]產出的靜態網站，而非平台：讀者可以直接在瀏覽器中開啟，一個系所也能看到當每個專案都小到足以完成時，一個展示架會是什麼樣子。

## 注意事項與限制

這些建置被描述為公開分享，但建置頁與藝廊頁都沒有標示授權，因此重複使用需要作者同意，而不能假定已獲授權。不過原始碼是公開的——該帳號的儲存庫收有這些建置背後的 HTML 與 JavaScript，以及一份在教育現場與編碼代理協作的教學，因此讀者可以檢視一個應用，而不只是執行它。有幾個連結指向 Netlify 的部署預覽位址而非專案網站；那些是為審閱而建置、可能失效，GitHub Pages 上的建置才是穩定的版本。部分建置依賴 TypeSafe AI 的 Jev 模型並顯示其機率，因此底層行為是模型的判斷，而非固定規則。合意困難這條路徑是一個論點——把摩擦當成特色——而本頁呈現它時，並未報告任何關於學生是否學得更多的評估。
