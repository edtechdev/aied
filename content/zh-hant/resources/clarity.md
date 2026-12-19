---
title: "Clarity"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/clarity"
source_updated: "2026-09-24T05:29:55-04:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一套開放原始碼的代理技能與私密的瀏覽器編輯器，把十八條讓文章更清楚的規則，變成草擬、改寫與檢視三種散文模式。"
url: https://clarity.addy.ie/
source_code: https://github.com/addyosmani/clarity
author: "Addy Osmani"
author_url: https://addyosmani.com/
resource_type: [agent skill, application]
access: [free]
license: "MIT"
last_verified: "2026-09-24"
foundations: [ai-literacy, critical-thinking]
technology: [generative-ai, prompt-engineering, open-source]
assessment: [feedback]
discipline: [writing education]
audience: [instructors, learners, researchers, instructional designers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [education-agent-skills, id-toolbox]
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
connected_concepts: [ai-literacy, critical-thinking, generative-ai, prompt-engineering, feedback, assessment, writing-education]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

**Clarity** 把一項代理技能與一個瀏覽器編輯器配成對，兩者都圍繞十八條「贏得讀者」的寫作規則。這項技能以 `npx skills add addyosmani/clarity` 安裝到 Claude Code、Codex 等編碼代理中，然後以三種模式運作：檢視模式會評論草稿，但不動檔案；改寫模式直接就地修改草稿；訪談模式先向寫作者提問，再依答案共同寫作。寫作者得到的[[feedback|回饋]]以內容實質為先，風格其次。這些規則會問這篇文章是寫給誰、他們已經知道什麼，主張以斷言取代空泛的主題、以具體取代抽象，並把冗贅視為「不知道這篇文章要幹嘛」的問題，而不是詞彙量的問題。

瀏覽器編輯器直接在頁面本機執行，不會上傳草稿。它會指出機器撰寫文章的特徵、可讀性，以及內容實質上的缺口，因此適合在文字送到讀者眼前之前，用來檢視[[generative-ai|生成式 AI]]產出的內容。專案明白表示，目標是寫出仍清楚屬於作者本人的文章，而不是為了通過[[ai-detection|AI 偵測]]而精心設計的文字——教師在為 AI 輔助的[[writing-education|寫作]]訂定政策時，會認得這個區別。

## 採用前要知道的事

儲存庫公開了一套評估流程、`samples/` 中的前後對照樣本，以及技能背後的參考檔案，讓審閱者可以檢視這些規則的實際表現，而不必憑信採納某項主張；本頁並不重述任何測量結果。作者是 Addy Osmani，授權為 MIT，這件作品是獨立之作，而非任何機構的產品。它年輕而活躍：2026 年 8 月建立，54 次提交，三次發布，最新版本為該年 9 月的 0.2.1；2026 年 9 月查看時約有 250 顆星。已有三位貢獻者送出變更並被合併。技能指示會載入讀者原本就在執行的代理，因此[[prompt-engineering|提示工程]]的老問題同樣適用：評論的品質取決於交給它的草稿。
