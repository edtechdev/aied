---
title: "GradeBench"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "resources/gradebench"
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: resource
summary: "一個公開排行榜，檢驗前沿模型能否依教師實際勾選的評分項，為真實的大學 STEM 手寫答案評分。"
url: https://gradebench.com/
author: "Yoonseok Yang, Hayoung Lim, Minjune Kim (Pensive)"
resource_type: [research collection, dataset or benchmark]
access: [free]
last_verified: "2026-11-17"
assessment: [automated-assessment]
technology: [generative-ai]
audience: [instructors, assessment professionals, researchers]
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
connected_concepts: [automated-assessment, assessment-validity, benchmark]
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

GradeBench 就[[automated-assessment|自動化評量]]提出一個範圍狹窄卻有用的問題：給定學生的手寫答案、教師的[[rubrics|評分規準]]、一份參考解答，以及教師實際勾選的評分項，前沿模型會不會選出同樣的項目？黃金標準標籤是考試與小考中真實的教師與助教評分項選擇，而不是重新評分後的模型輸出。

## 你可以用它做什麼

在看任何評分廠商的準確率宣稱之前，先讀這個排行榜；而在相信這個排行榜之前，先讀它的任務建構方式。這個[[benchmark|基準]]收了 464 個任務，取自十餘所院校、45 門[[higher-ed|大學]]課程中的 125 道題，只納入由教授或助教逐行審閱過的自由作答型考試與小考題目，並且偏向部分給分——滿分任務與零分任務各被限制在 5% 以內，因為模型覺得那些太容易。

目前排行榜的頂端遠低於人類彼此之間的一致度：最好的模型達到 57.3% 的評分項完全吻合，而網站把準確率與每 1,000 份答案的成本畫在一起，落後 0.8 個百分點的模型，成本約為其七分之一。那條成本軸才是實際有用的部分，因為評分是一項講求量體的作業。

若想要第二件獨立建置的工具，可看 Learning Design Alliance 的 [AI Grading Benchmark](https://github.com/Learning-Design-Alliance/ai-grading-benchmark)，它包裝成開放儲存庫而不是代管式排行榜，[[porcaro-ai-grading-benchmark-2026|Porcaro 的研究]]中有概述。

## 適用對象

正在決定是否讓某個評分工具不經複核就送出成績的教師、撰寫採購要求的評量專業人員，以及需要評分項層次目標、而不是作文評分相關性的研究者。

## 說明與注意事項

GradeBench 由 Pensive 發布，這是一家商業 AI 評分平台，因此基準和產品屬於同一個所有者；任務建構有文件記錄且站得住腳，但要把它的框架當成廠商觀點來看。它涵蓋評分規準至少四項的 STEM 考試，因而排除了論文、簡答與討論區貼文——也就是多數[[humanities-education|人文學科]]評分真正發生的那些題型。評分項完全吻合是嚴格的指標：兩位評分者可能對某一項判斷不同，卻都可能在學生身上做出正確判斷。這些分數描述的是 2026 年 11 月可用的模型版本，而且會變動。
