---
title: "RAID 基準排行榜"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/raid-benchmark-leaderboard"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "AI 文字偵測器的公開排行榜，以 RAID 評分；RAID 是一套旨在測試對模型、領域、解碼設定與對抗攻擊之穩健性的基準。"
url: https://raid-bench.xyz/leaderboard
author: "Liam Dugan and the RAID team (University of Pennsylvania)"
resource_type: [research collection, dataset or benchmark]
access: [free]
last_verified: "2026-11-17"
assessment: [ai-detection, academic-integrity]
audience: [researchers, administrators, instructors]
level: [higher ed]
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
connected_concepts: [ai-detection, academic-integrity, benchmark]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

RAID 是大多數關於[[ai-detection|AI 文字偵測]]的嚴肅主張背後的基準，而它的排行榜正是查核一個偵測器已發表的準確率，在更換模型、領域、解碼設定或遭遇刻意攻擊之後是否仍站得住的地方。項目在測試集上評分，任何遵循儲存庫提交流程的人都能提交。

## 你可以用它做什麼

可依領域篩選——摘要、書籍、新聞、詩、食譜、Reddit、評論、wiki——依解碼策略（貪婪或取樣）、依重複懲罰，以及依對抗攻擊，包括空白字元、同形異義字、同義詞替換、改寫、零寬空格與刪除冠詞。然後以各項指標比較偵測器：AUROC、偽陽性率 5% 下的 TPR，以及 1% 下的 TPR。

這組篩選條件正是重點。一個在整體上接近 1.000 的偵測器，可能在文本被改寫或來源模型更換後大幅滑落，而排行榜讓你在機構把[[academic-integrity|不當行為]]案件押在它身上之前，就先看到這個滑落。1% 偽陽性那一欄在教育場域最要緊，因為在機構規模下，1% 的錯誤率就意味著數百名被誤控的學生。

## 適用對象

評估偵測方法的研究者、撰寫可能引用某個偵測器之政策的管理者，以及想在教學大綱裡說「這能被偵測出來嗎」之前，先要一個具體答案的教師。

## 注意事項與限制

這套基準衡量的是機器生成文字的偵測，不是不當行為：用 AI 來規劃、擬大綱或修訂的學生，產出的文字並不是偵測器被設計來抓的；而以[[language-learning|第二語言寫作]]的學生，則是排行榜無法呈現的已知偽陽性風險。RAID 是由學術團隊維護的研究產物；其涵蓋範圍跟著測試集裡的生成模型走，因此在基準更新之前，較新的模型可能代表性不足。排行榜排名的是偵測器，不是其供應商的資料處理實務；高 AUROC 完全不能說明把學生作品送交該服務，在你的司法轄區是否合法或合乎倫理。
