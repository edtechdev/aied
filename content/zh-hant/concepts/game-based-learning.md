---
title: 遊戲式學習
created: "2026-12-09T04:04:59-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/game-based-learning"
source_updated: "2026-12-18T06:33:13-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-09"
    agent: hermes-agent
type: concept
pedagogy: [active-learning, game-based-learning, motivation, student-engagement]
technology: [educational-robotics]
confidence: high
connected_concepts: [educational-robotics, student-engagement, motivation, self-determination-theory, active-learning, simulation, project-based-learning, computational-thinking, cs-education, pedagogy, virtual-and-augmented-reality]
connected_articles: [karampa-students-game-designers-ai-literacy-2026, ai-game-based-learning-systematic-review-2026, game-based-gamified-robotics-education-review-2026, remind-robot-mediated-roleplay-antibullying-2026, motibo-digital-storytelling-robots-motivation-2026, bots-blocks-project-based-robotics-education-2026, white-wu-robotics-ai-education-2026, genai-motivation-engagement-2026, nasa-tlx-workload-gamified-ai-2026, arcs-motivational-ergonomics-gamified-ai-2026, xie-genai-mystery-game-legal-education-2026, hengsawat-ai-game-based-learning-computational-thinking-2026, kumar-picprompt-game-prompt-engineering-k12-2026, flor-unda-machine-learning-serious-games-review-2026, ashley-standards-to-simulation-genai-game-design-2026, du-conversational-ai-spoken-english-2026, yan-design-application-enhanced-serious-game-2026, huang-gamified-movement-assessment-feedback-university-2026, mcgiff-udgames-verifying-grammar-user-llm-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **遊戲式學習（GBL）** —— 以遊戲本身（數位或實體）作為學習的媒介與情境，由遊戲的機制、挑戰與進程承載教育內容。[[learners|學習者]]*透過*玩來學習。相關地，**遊戲化**把遊戲設計元素（點數、徽章、等級、排行榜）套用到非遊戲的學習活動上，而不把它們變成完整的遊戲。在 AI 與[[educational-robotics|機器人]]教育中，兩種取徑都被用來讓技術內容變得有吸引力、有動機。

## 值得思考的問題

- 遊戲式學習以遊戲本身作為學習的媒介——你是*透過*玩來學習。遊戲化只是在非遊戲活動上疊加點數、徽章與等級。你認為這兩者對真實學習的效果，與對短期投入的效果，差別有多大？
- 一項比較性回顧發現，遊戲式學習在非正式情境中更普遍，而遊戲化主導正式課堂並偏好專案式學習。你認為為什麼兩種取徑會各自找到不同的歸屬——而這告訴我們它們各自最適合在哪裡？
- 遊戲化立足於自我決定理論——[[agency|自主]]、勝任、關聯。如果動機在於滿足這些需求，那麼一套點數與徽章系統，為什麼會因為它如何形塑感知的努力與注意力，而成功或失敗？
- 人們常假設遊戲化本身就能提高動機。在你把改善學習歸功於一款遊戲之前，[[research-methods-aied|研究]]需要就感知努力與注意力顯示什麼？你曾在什麼時候看到遊戲或徽章提升了投入，卻沒有真正改善學習——或者反過來？

## 引言

GBL 立足於[[motivation|動機]]、[[student-engagement|學生投入]]與[[active-learning|主動學習]]理論：遊戲提供內在動機、即時[[feedback|回饋]]與真實的問題情境。它與[[simulation|模擬]]、[[project-based-learning|專案式學習]]與[[educational-robotics|教育機器人]]特別重疊。GBL 與[[educational-robotics|教育機器人]]、[[computational-thinking|運算思維]]與[[cs-education|資訊科學教育]]特別相關，因為遊戲能讓抽象的技術概念變得具體而有趣。

## GBL 在研究中的樣貌

- **機器人教育：** [[game-based-gamified-robotics-education-review-2026|一項比較性的系統性回顧]]檢視機器人教育中的遊戲式學習與遊戲化，發現 GBL 在非正式情境中更普遍，而遊戲化主導正式課堂，並偏好[[project-based-learning|專案式學習]]。
- **機器人中介的遊戲：** [[remind-robot-mediated-roleplay-antibullying-2026|REMind]]是一套機器人中介的角色扮演遊戲，用於反霸凌介入；[[motibo-digital-storytelling-robots-motivation-2026|MotiBo]]則用互動式[[storytelling-in-education|數位說故事]]來提升動機。
- **模擬遊戲中的 AI [[conversational-ai|對話代理]]：** Wenzel、Geiger 與 Liening（2026）從橫跨認知、動機、[[affective-computing|情意]]與[[sociocultural-learning|社會文化]]投入的理論驅動後設需求，推導出 CAIS-GBL 架構——四項設計原則與十五項設計特徵，用於數位遊戲式學習中的 AI 對話代理——並採取[[equity-in-ai-education|公平]]先於設計的立場。他們在商業模擬遊戲中實作的代理（Lara）在認知與[[community-of-inquiry|社會臨場感]]、以及[[self-regulated-learning|自我調節學習]]支持上獲得正面回應，補上了模擬遊戲中[[formative-assessment|形成性]]回饋有限與缺乏結構化[[reflection|反思]]這項常見缺口。

- **AI-GBL 的成效：** 一項涵蓋 55 項 AI 支持之遊戲式學習研究的[[meta-analysis-systematic-review|統合分析]]報告知識、內在動機與情意投入上的增益，但只有 4 項研究（7%）達到其高品質門檻，也只有 4 項（7%）是[[rct|隨機對照試驗]]（[[ai-game-based-learning-systematic-review-2026|Kaşarcı 與 Yurt，2026]]）。成效取決於 AI 機制是否與一項明確陳述的[[learning-theories|學習理論]]對齊。
- **學到的模型很少閉環，而乾淨的試驗結果為零。** 一項涵蓋 49 項遊戲中機器學習研究的 PRISMA 回顧發現，多數模型只預測遊玩——31 個中有五個在學習者層級獲得驗證，兩個使用了學到的策略——而其中最大的隨機試驗提高了遊戲進度（5.60 對 4.49 個關卡），卻沒有提高[[learning-gains|學習增益]]（6.60 對 6.87 分，p = 0.67）（[[flor-unda-machine-learning-serious-games-review-2026|Flor-Unda 等，2026]]）。

- **[[generative-ai|生成式 AI]]是遊戲的作者，不是玩家：** [[xie-genai-mystery-game-legal-education-2026|Xie 等（2026）]]讓模型為一款線下懸疑角色扮演遊戲起草七個角色與敘事素材，隨後該遊戲在一項每組 42 人的隨機試驗中勝過同一位[[teacher-role|講師]]的講課（偏 *η*² = 0.566）。學生從未使用 AI，因此效果屬於格式本身。

- **學生成為遊戲設計者而非玩家：** [[karampa-students-game-designers-ai-literacy-2026|Karampa 等（2026）]]讓 22 位 8-12 歲的小學生設計一款關於錯誤資訊的擴增實境逃脫桌遊，把[[project-based-learning|專案式學習]]與[[design-thinking|設計思考]]及 Room2Educ8 逃脫房框架疊在一起。一份 20 題 DigComp 3.0 問卷的[[ai-literacy|AI 素養]]總分在 5 點量表上從 3.684 升至 4.309，t(21) = −21.086，p < .001，五個能力領域全部改善。全班以 AI 提示生成了 11 個提案，並合併成一套可搭建的遊戲。[[self-report-measures|自陳]]、單一班級、無對照組。

- **把 AI 拆成對話教練與難度引擎。** 一套為[[secondary-education|高中]]運算思維設計的 AI 強化 Roblox 環境，把一個上限兩到三句、且被禁止給出答案的 GPT-4 非玩家角色，與一個依解題時間與錯誤率設定難度的規則式引擎配在一起（[[hengsawat-ai-game-based-learning-computational-thinking-2026|Hengsawat、Junruang 與 Kanjug，2026]]）。

- **帶有遊戲內聊天機器人的逃脫房。** 一項為期兩個月的建置產出了一間供 [[k-12|K-12]] 網路安全教學使用的瀏覽器 3D 逃脫房，內嵌一個 GPT-4o 面板作為學生可以提問的機器人；教師加入了第二次迭代，並封住了解謎鏈中的一條捷徑（[[na-yang-escape-room-cybersecurity-2026|Na 與 Yang（2026）]]）。

- **生成單位可以是課標本身，而不是遊戲。** Ashley（2026）提出「標準到模擬」（S2S）框架：Perplexity AI 讀取某州的教師資格考試備考手冊，產出按能力項與知識深度（DOK）層級標註的初稿題目；Gemini Notebook 再把經審核的題組重建為學習筆記、雙聲部播客與影片腳本，並匯出到 Kahoot、Genially 或混合實境情境中（[[ashley-standards-to-simulation-genai-game-design-2026|Ashley（2026）]]）。此主張針對的是生產環節而非遊戲玩法——教師的時間從撰寫題目轉向審核題目，每道題都可追溯至一份資格認證大綱。這是一個概念性框架，沒有樣本，也沒有結果測量，因此並未說明由此生成的遊戲是否比靜態備考手冊更能促進學習。

一輪猜測可以教會那些只寫提示所教不了的事。[[kumar-picprompt-game-prompt-engineering-k12-2026|Kumar、Lim、Sotelo 與 Driscoll（2026）]]建置了 PicPrompt：一位玩家寫下提示、由文字轉圖像模型渲染，同桌其餘人則在投票選出最接近的嘗試之前，先猜原始提示；他們在一處非正式學習場域，與橫跨 2 到 9 年級的 22 位學生一起進行。寫下提示並看到圖像，教的是因果關係；但從圖像猜別人的提示，才是觀看者的解讀被證明並非寫作者意圖的地方，而這正是用詞與具體性之所以重要的原因。自評的提示書寫知識在四點量表上從 2.23 移到 2.73（p = .118，d = 0.35），而從未寫過提示的比例從 22 人中的 8 人降到 1 人。

## 遊戲化

**遊戲化**是把遊戲設計元素（點數、徽章、等級、排行榜、挑戰、進度條）套用到非遊戲情境，以激勵並吸引使用者。與遊戲式學習——學習*透過*遊戲發生——不同，遊戲化把遊戲機制疊加在既有的學習活動上，而不把它變成完整的遊戲。它在教育中用來提升動機、[[student-engagement|學生投入]]與堅持度，並廣泛應用於正式課堂情境。

遊戲化立足於動機理論，特別是[[self-determination-theory|自我決定理論]]（支持自主、勝任與關聯）以及行為改變框架。它在機器人等應用領域中與[[project-based-learning|專案式學習]]顯示出特別的綜效。研究顯示：

- **機器人教育：** 該比較性回顧發現，遊戲化主導機器人教育的正式課堂（p < .001），並強烈偏好[[project-based-learning|專案式學習]]（p = .009），而遊戲式學習在非正式情境中更常見。
- **投入與動機：** 遊戲化被廣泛用於提升 AI、[[cs-education|程式設計]]與[[stem-education|STEM]]學習情境中的學習者投入與動機。[[genai-motivation-engagement-2026|生成式 AI、動機與投入]]研究檢視遊戲式元素如何與 AI 結合以維持學習者興趣。兩項 2026 年的研究進一步比較遊戲化與 AI 支持條件對傳統講述：[[nasa-tlx-workload-gamified-ai-2026|一項 NASA-TLX 研究]]測量傳統、遊戲化與 AI 支持三種學習條件下的感知工作負荷，而[[arcs-motivational-ergonomics-gamified-ai-2026|一項 ARCS 研究]]檢視遊戲化與 AI 支持學習中的動機「人因工程」，並對[[professional-training|職場訓練]]有所意涵。兩者合起來釐清了：遊戲式與 AI 支持設計的動機效益，取決於它們如何形塑[[motivation|感知努力]]、工作負荷與注意力（例如 ARCS 的注意力／相關性向度），而不取決於遊戲化本身。

GBL 與遊戲化合起來，連結到[[educational-robotics|教育機器人]]、[[student-engagement|學生投入]]、[[motivation|動機]]、[[self-determination-theory|自我決定理論]]、[[active-learning|主動學習]]、[[simulation|模擬]]、[[project-based-learning|專案式學習]]與[[computational-thinking|運算思維]]。

## 對實務的意涵

**給教師**

- 問這款遊戲讓學生重複了什麼，而不是問學生喜不喜歡它。重複正確的操作才是機制；愉悅感只是讓重複變得可忍受的東西。
- 把動機成果與知識成果當成各自獨立的主張，不要讓內在動機的上升被報告成學習的證據。
- 在因為一項正向統整而採用某款遊戲之前，用該回顧自己的門檻檢核品質：只有 7% 的研究達到它。

**給開發者**

- 把學習成果與投入、情意分開量測，並兩者都發表。
- 先建構有生產力的練習，再疊上遊戲層；疊在薄弱練習上的遊戲層，只是把從來就不稀少的環節自動化了。

**給研究者**

- 提升這個領域的設計品質，而不是數量；7% 的高品質比率，才是限制我們能得出什麼結論的綁定條件。

- **模擬中的對話式回饋提高關聯負荷，卻未降低外在負荷。** 在一項為期五週、有 **234 位學生**的商業模擬遊戲中，定期使用 GPT-4o 回饋聊天機器人的使用者，相較於有使用權但未參與的使用者（β = −.468，p < .001），以及相較於靜態回饋對照組（β = −.253，p = .028），報告了**顯著更高的關聯[[cognitive-load-theory|認知負荷]]**。**外在負荷在兩種設定下都未見效果**（F(1, 219) = 0.499，p = .481）。兩種負荷**在五週間都下降**（外在負荷 β = −.388，p < .001），這是以認知負荷而非投入測得的新奇效應（[[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel、Geiger 與 Liening，2026]]）。設計上的重點是：回饋承載了[[personalized-learning|個人化]]、訊號化、分段與前饋結構，涵蓋 19 項具體指標——單單聊天機器人的介面本身並不是那個處理。

## 常見誤解

**「AI 支持的遊戲式學習有堅實的證據基礎。」** 支撐這個說法的統整既龐大又單薄。一項**涵蓋 55 項研究的系統性回顧**發現對知識、內在動機與情意投入的正向效果——但只有 **4 項研究（7%）達到其高品質門檻**。從一個 93% 研究都低於回顧自身品質門檻的文獻中抽出的合併正向效果，是一個附帶文獻的假設，而不是可以據以設計的發現。

**「對動機與知識的正向效果會互相強化。」** 它們是被分開測量的，而在更廣的文獻中，也是分開排程的：[[student-engagement|投入與成就]]沿著不同的時間軸移動，因此一款提升內在動機的遊戲，只證明了一項成果。把動機結果當成知識結果的佐證，會把一項兩部分的發現膨脹成比設計所能支持的更強主張。

**「如果遊戲讓學生投入，學習就會從趣味中自然產生。」** 趣味是讓遊戲所引發的重複變得可忍受的遞送機制，而不是學習的機制。一款增加了投入卻沒有增加有生產力練習的遊戲，只是增加了從來就不短缺的那個部分。
