---
title: "OCR 與手寫文字辨識"
created: "2026-12-19T17:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
confidence: medium
technology: [multimodal, intelligent-tutoring, cognitive-diagnosis]
assessment: [automated-assessment, assessment-validity, academic-integrity, feedback]
ethics: [accessibility, assistive-technology, privacy]
methods: [benchmark]
connected_concepts: [multimodal, automated-assessment, assessment-validity, cognitive-diagnosis, intelligent-tutoring, math-education, accessibility, academic-integrity, privacy]
connected_articles: [seong-vlm-overcorrection-handwritten-math-ocr-2026, hans-handwritten-answer-sheet-parsing-2026, gao-homework-in-the-wild-mllm-perception-2026, chowdhury-rubric-grading-handwritten-programming-2026, sun-edu-circuit-hw-handwritten-solutions-2026, llm-cognitive-diagnosis-handwritten-math, visual-access-proactive-ai-tutoring-handwritten-math-2026, penquiry-pen-based-llm-qa-2026, wright-transcription-not-generation-2026, genai-cybersecurity-ocr-multimodal-instruction-2025]
connected_faqs: [choosing-and-testing-educational-ai-models, ai-grading-fairness-reliability, ai-diagnosing-student-misconceptions, developing-ai-tutor, when-should-an-ai-tutor-help, ai-disabled-neurodivergent-learners, ai-monitoring-student-data]
translation_of: "concepts/ocr-handwriting-recognition"
source_updated: "2026-12-18T11:04:00-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **光學字元辨識（OCR）**把一張文字圖片轉成可搜尋、可編輯或可朗讀的文字。**手寫辨識**讓學生在紙上或數位白板上作答，不必把自己寫的內容打出來就能取得[[feedback|回饋]]。如果軟體漏掉一個負號，[[intelligent-tutoring|AI 家教]]接下來可能花十分鐘解釋一個學生根本沒犯的錯。它也可能在[[seong-vlm-overcorrection-handwritten-math-ocr-2026|抄寫時把錯誤改正過來]]，因而錯過協助的機會。**在依據某則評語或分數採取行動之前，先確認軟體實際讀到了什麼。**

## 值得思考的問題

- 學生寫下 **3(x + 2) = 3x + 2**。你拍下照片，請 AI 工具一字不差地抄寫。你預測等式右邊會出現哪個式子？試試看。
- 你和 AI 對一道十分題給了學生相同的分數。什麼會讓你去相信，你們認可的是同一份作品？
- 學生劃掉一個答案，並在上方寫下另一個答案。如果你是評分者，你會希望看到哪些部分？如果你是要了解學生怎麼學會解這道題目，又會希望看到什麼？
- 學生可以用螢幕閱讀器聽一個掃描的章節。你會怎麼檢查軟體是否以正確的順序讀取兩個欄位？

## 引言

假設你請同事把手寫的學生答案打出來，好讓你在看不到任何人筆跡的情況下評分。進行到一半，你發現同事一直在改正其中一些答案。你會多花多少時間去琢磨你的[[rubrics|評分規準]]？

再看一次 **3(x + 2) = 3x + 2**。如果軟體把右邊改成 **3x + 6**，它把代數算對了，卻把學生的答案改錯了。如果家教收到的作品顯示學生正確地運用了分配律，它為什麼還要請學生重新檢查分配律？

[[seong-vlm-overcorrection-handwritten-math-ocr-2026|Seong 與同事]]發現了這個問題：他們請 15 個[[multimodal|視覺語言模型]]抄寫手寫的[[math-education|數學]]。即使明確指示不要更動錯誤，也幾乎無法解決。一份抄寫可能幾乎每個字元都對得上，卻偏偏漏掉你需要看到的那一個。

## 軟體必須讀出什麼？

你可能會看到**手寫文字辨識（HTR）**這個詞，指的是把手寫內容轉成文字。即使字跡完全清晰可辨，讀取一份答案卷至少涉及三個決定。

- **辨認符號。** 那是一條負號、一條分數線，還是學生劃掉答案的一條線？
- **判斷哪些部分屬於哪些部分。** 分數線是否延伸到整個式子下方？寫在頁邊的計算是回答哪一題？箭頭指向哪裡？
- **決定保留什麼。** 學生是取代了原本的答案，還是多加了一個步驟？鉛筆寫的評語是學生自己的、同學的，還是教師的？

這些決定有一部分取決於你打算怎麼使用結果。[[hans-handwritten-answer-sheet-parsing-2026|Wu 與同事]]標記了超過 5,000 張八年級學生數學答案影像中擦除、劃掉與覆寫的位置。移除一個被劃掉的答案，可以讓最後的答案更容易閱讀。但如果你要求學生找出並改正自己的錯誤，你剛剛正好移除了一些你原本要求的證據。

有些應用程式擷取文字後交給另一個程式。有些則把圖片直接送進[[multimodal|多模態模型]]。透過**數位墨水**，應用程式可以在你書寫時記錄每一筆畫。一張完成後的解答照片，可能讓你只能猜測兩行之中哪一行先寫。錄下筆畫則能顯示先後順序。回答學生的問題，真的需要那麼多資訊嗎？

## 辨識什麼時候有幫助？

**讓閱讀材料可供取用。** 如果你還保留著無障礙的原始文件，就分享那份。如果你只有一份掃描檔，而且無法在其中選取任何文字，試試 OCR。然後聽一聽結果。螢幕閱讀器是否會在一句話讀到一半時，從第一欄跳到第二欄？標題、表格與方程式也要檢查。[W3C 檢查掃描 PDF 的指南](https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF7)提供了幾種測試閱讀順序的方法。光是可搜尋，幾乎無法告訴你這份文件其餘部分的[[accessibility|無障礙]]程度。

**問一個難以打字的問題。** 試著描述一張圖上四條曲線中某一條的特定彎折。那要花多久？在 [[penquiry-pen-based-llm-qa-2026|Penquiry]] 中，學生可以用筆指向材料中有疑問的部分。在一個網路安全實驗室中，[[genai-cybersecurity-ocr-multimodal-instruction-2025|Patel 與同事]]發現，擷取投影片的文字對於文字密集的指示效果很好。而能同時看到投影片的模型，在處理視覺上複雜的材料時表現更好。

**在紙上作答時取得協助。** [[visual-access-proactive-ai-tutoring-handwritten-math-2026|Kotalwar 與同事]]讓一個[[intelligent-tutoring|AI 家教]]透過攝影機看到手寫的微積分計算。家教查看學生作業的次數增加了。在這項有 117 位成人參與的實驗中，研究者發現，有無攝影機視野的兩組在後續測驗分數上沒有統計上顯著的差異。能看見作業會改變家教的行為；學生是否學得更多，是另一個問題。

## 學生是留白，還是軟體沒讀到？

在一項涵蓋 48 份手寫程式設計考卷的預印本中，[[chowdhury-rubric-grading-handwritten-programming-2026|Chowdhury 與同事]]發現，有一個系統在把考卷轉成文字時，漏掉或錯置了**13% 的答案**。有些答案被歸到錯誤的題目底下。想想看，如果軟體對空白答案直接給零分，只標記那些它不確定該給幾分的情況，會發生什麼事。

如果[[automated-assessment|自動化評分]]和你的分數一致呢？[[sun-edu-circuit-hw-handwritten-solutions-2026|Sun 與同事]]比較了超過 1,300 份電路問題手寫解答的抄寫結果與分數。如果評分規則沒有把分數配給某個步驟，模型可能誤讀了那個步驟，卻仍拿到正確的分數。現在假設你用同一個系統針對如何解題提供[[feedback|回饋]]。那個步驟可能正是你最需要討論的地方。

這就是[[assessment-validity|評量效度]]的問題。當一份關於學生推理的證據，可能在送到評分者手上的途中就已經改變了，你對據此得出的結論應該有多少信心？

## 在自己的 AI 工具上試試

就同一道題目設計三個版本。寫下一個正確的解答。在第二個版本中，犯一個看似合理的錯誤。在第三個版本中，把那個錯誤劃掉並加以改正。每個版本都保留一份副本。使用一個與學生設定相同的測試帳號。

1. 把每個版本以照片提交。將工具顯示的內容與原始版本比較。如果你看不到評分者實際使用的是什麼，在報告結果時要說明這一點。當你另外請聊天機器人抄寫時，它可能產出不同的抄寫結果。
2. 把相同的內容以文字輸入，錯誤也照樣輸入。如果回應改變了，就把兩種試驗都重做一次。即使你提交完全相同的內容，也要檢查回應改變的頻率有多高。
3. 試試斜角拍攝的照片、淡淡的鉛筆痕跡，以及延續到背面的答案。一次只改一個因素。哪一項改變會讓學生被扣分？

一張照片能造成多大的差別？在 [[gao-homework-in-the-wild-mllm-perception-2026|Homework in the Wild]] 這篇預印本中，當研究者把乾淨的數位題目換成學生自己拍下的相同題目照片時，15 個模型的準確率平均下降 **34 個百分點**。那是同一個[[benchmark|基準測試]]上解題準確率的差異，其中包含把印刷題目與學生註記分開這類困難。

假設學生寫下 **−(x + 2) = −x + 2**。你會先從哪裡尋找問題？以下前四個問題談的是這次家教會談。要回答最後一個問題，得再給學生一次獨立作答的機會。

| 要檢查什麼 | 你可以問什麼 |
| --- | --- |
| 辨識 | 系統是否保留了兩個負號，以及右邊的加號？ |
| 解讀 | 系統是否把第一個負號理解為套用到括號內的所有項目？ |
| 診斷 | 什麼證據能區分抄寫失誤與對負數的誤解？ |
| 回應 | 這個提示是否讓學生有機會自己發現並修正錯誤？ |
| 學習 | 學生明天能在沒有提示的情況下化簡 −(y − 3) 嗎？ |

即使抄寫完美，仍可能導向糟糕的[[cognitive-diagnosis|診斷]]。在 [[llm-cognitive-diagnosis-handwritten-math|MathCog]] 中，模型有時只憑很少的證據就對學生的能力下結論，甚至引用根本不存在的步驟。不妨問學生：「你是怎麼從這一行走到下一行的？」

## 對實務的意涵

- **講師。** 在因為缺交作品而給零分之前，先檢查原件。告訴學生如何標記被誤讀的答案，以及由誰審閱。如果系統漏掉了一位學生的答案，就檢查其他考卷上的同一題。不要讓每位學生各自發現問題、各自申訴。

- **學生。** 如果家教開始解釋一個你從未採取的步驟，找出它的抄寫第一次與你的內容不同的那一行，並指出差異。如果涉及成績，請講師把提交的作品與評分者使用的那份抄寫相比對。

- **教學設計者與教師發展人員。** 給同事一份掃描檔與擷取出來的文字。讓一半的人先對每個版本回應，再互相比較筆記。哪些評語是你得收回的？再用一個實驗表格，或一段被軟體漏掉 *not* 這個字的段落試一次。

- **教育軟體開發者。** 讓學生在提交前檢查辨識出的內容。讓鍵盤與[[assistive-technology|輔助科技]]都能進行更正。把原件與抄寫並列顯示給審閱者。為「無法辨識」與「留白」設定不同的代碼。在評分之前，把無法辨識的作品轉給真人處理。把建議的更正與提交的答案分開保存。

- **管理者。** 請供應商以你學生使用的裝置、語言、文字系統與作業類型，示範整個流程。弄清楚誰必須重新掃描或重新輸入作品，以及這要花多少時間。提供另一條提交途徑與申訴方式。

- **講師與開發者。** 為了保護[[privacy|學生隱私]]，讓學生只分享他們需要協助的那道題目。說明會保存什麼、誰能重播，以及何時刪除。為了請教一行而求助，很少需要錄下整段學習過程。

## 常見誤解

**「如果學生的答案在螢幕上是錯的，那它在紙上一定也是錯的。」** 先看看提交的作品。一個淡淡的負號可能在照片中消失。模型也可能自己加上一個。如果你無法判斷是哪一種情況，先請學生說明那個步驟，再決定是否安排更多練習。

**「更好的評分規準就能解決這個問題。」** [[rubrics|評分規準]]可以規定一段解釋能得幾分，卻無法找回寫在紙張背面的那段解釋。試著用同一套評分規則，先評閱一份已核實的回應副本，再評閱軟體的抄寫版本。如果分數有差異，你就有了理由在修訂評分標準之前先檢查抄寫。

**「要求手寫就能把 AI 排除在這份作業之外。」** 試著把你自己的作業拍下來，請 AI 工具提供解答。手寫提交只是告訴你答案是如何記錄下來的。請學生解釋他們做出的一項選擇，或在你改變一個條件時調整他們的解法。

**「課程大綱說不能用 AI，所以學生不能用 OCR。」** [[wright-transcription-not-generation-2026|Wright 主張]]，[[academic-integrity|學術誠信]]政策應該區分「把學生自己的作品轉成另一種格式」與「提供想法或解答」。把這項差異針對具體任務說清楚。例如：「你可以把手寫的解釋轉成文字，並改正任何抄寫錯誤。證據的選擇與解釋的撰寫仍須由你自己完成。」並確認學生可以關閉建議與改寫功能，而不會失去轉寫功能。
