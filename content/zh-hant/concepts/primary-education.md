---
title: 小學教育
created: "2026-12-09T04:35:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/primary-education"
source_updated: "2026-12-15T17:05:00-05:00"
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
pedagogy: [scaffolding, game-based-learning, self-regulated-learning, social-emotional-learning]
technology: [adaptive-learning, intelligent-tutoring, conversational-ai, generative-ai]
level: [primary education, k 12]
confidence: medium
connected_concepts: [developmental-psychology, math-education, reading-education, writing-education, digital-divide, equity-in-ai-education, teacher-role, curriculum-design, privacy, assessment]
connected_articles: [guo-ai-literacy-developmental-paces-2026, yu-k12-ai-education-ai-literacy-meta-analysis-2026, yim-ai-literacy-primary-schools-review-2025, barokah-ai-elementary-science-review-2026, karampa-students-game-designers-ai-literacy-2026, llm-comparative-judgment-writing-screening-2026, melo-llm-classroom-observation-teach-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, tutor-case-bench-challenging-behaviors-2026, llm-simulating-student-scientific-thinking-2026, ai-elementary-language-education-review-2026, age-tiered-ai-literacy-guidebooks-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **小學教育** —— 最初的學校階段，通常涵蓋五到十一歲，孩子在此建立早期的讀寫與算術能力。它關切課堂教學與 AI 工具如何支持鍵盤能力有限、自我調節尚在發展的年輕學習者。

> **綜合摘要：** 小學教育中的 AI，主要用於在早期讀寫與算術上做差異化練習、為教師草擬教材，以及給孩子一個可以提問的對象。控制最嚴謹的研究顯示出小幅增益，且取決於[[teacher-role|教師]]的編排而非模型本身；而一項為分離[[adaptive-learning|適性化]]效果而設計的試驗，並未發現它有任何優勢。證據支持家教、閱讀、寫作與[[ai-literacy|AI 素養]]，而班級層次的部署改變了五到十一歲之間「好的實務」意味著什麼。

## 值得思考的問題

- 一套家教系統提高了被教導詞彙的分數，卻沒有提高標準化詞彙測驗的成績。學校該為什麼成果買單？
- 在一項二年級試驗中，適性家教並不比固定順序表現得更好。如果適性化不是有效成分，那什麼才是，你又會如何檢驗它？
- 在一項研究中，兒童對聊天機器人的[[trust|信任]]程度，大約與對教師或朋友相當。如果你假設有那樣程度的信任，你的教室會有什麼改變？
- 大多數小學部署都是班級層次的：一個共享螢幕、一位教師打提示、孩子們觀看。這讓什麼成為可能，而人人一機反而做不到？

## 引言

小學教育涵蓋大約五到十一歲，孩子在這個階段學會解讀文字、用數字推理，並在一個有一位成人的房間裡工作。AI 透過會依孩子答案調整的練習軟體、為教師草擬計畫與[[feedback|回饋]]的教師端工具，以及孩子直接對話的[[conversational-ai|對話式代理]]，觸及這個年齡帶。第三種的證據最弱，直接暴露也最多。

兒童的鍵盤能力有限，[[metacognition|後設認知]]仍在發展，且強烈傾向把流暢的系統當成有知識的人。教室裡的裝置比孩子少，因此現實的單位是一個站點、一個共享螢幕，或一套由教師中介的工作流程，而不是每位學生一位家教。成人也承擔著法律與發展上的責任，那是任何廠商合約都無法轉移的。

## 證據基礎能支持什麼

- [[ai-elementary-language-education-review-2026|Hamasha、Boulhrir 與 Tiernan]]回顧了 31 項小學[[language-learning|語言教育]]研究。[[speaking-and-presentation|口說]]、讀寫與詞彙獲得最多關注。少數研究處理文法、聽力理解或手語，而多數採用[[qualitative-research|質性]]或[[mixed-methods-research|混合方法]]，且未指明年級。一所為一年級選擇聽力活動的學校，應該尋找針對該項技能與該年齡層的證據。

- **最強的小學語言試驗也很有限。** 一項涵蓋 119 份關於 AI 中介工具在小學英語中應用報告的[[meta-analysis-systematic-review|範疇回顧]]，只包含一項叢集[[rct|隨機試驗]]，對象是 217 名二年級[[multilingual-learning|英語學習者]]。它在被教導的詞彙上發現 .38 的效果量，對標準化詞彙與[[reading-education|閱讀理解]]則無顯著效果（[[li-zhou-ai-tools-primary-english-scoping-review-2026|Li 與 Zhou，2026]]）。

- **一套個人化的分數學習平台沒有勝過一般教學。** 在五天期間，照常教學組在分數概念理解上的增益顯著大於 Mathbot 組。最終樣本在樣本流失與離群值移除後為 22 名學生，且對照組比實驗組低一個年級（[[ai-powered-personalized-learning-elementary-fractions-2026|Holman，2024]]）。

- **彙整後的家教效果小而脆弱。** 一項涵蓋美國 K-12 學校 18 項實驗與 11 套[[intelligent-tutoring|智慧家教系統]]的統合分析發現 g = 0.271。效果在小學維持於 g = 0.266，在納入[[rural-education|鄉村學校]]的研究中降至 g = 0.146，超過六個月後則掉到不顯著的 g = 0.110（[[leite-its-k12-meta-analysis-2025|Leite 等人，2025]]）。

平均效果是正向的、小的，且對情境、持續時間與所選成果敏感。

## 家教與適性練習

- **單靠適性化什麼也沒換到。** 一項田野實驗讓 132 名二年級學生，在內容、介面、回饋與提示完全相同、只有任務選擇不同的兩版同一套[[math-education|數學]]家教中，各使用 30 分鐘。後測分數沒有差異，F(1, 124) = 0.32, p = .574，回報的努力或愉悅感也沒有差異（[[adaptive-intelligent-tutoring-primary-mathematics-2026|Sibley、Berner 與 Schmalfeldt，2026]]）。

- **帶來增益的是培訓，不是系統。** 在 19 個巴西公立學校班級中，由受訓教師授課的學生在培訓條件（15.15 分）與培訓加系統條件（12.31）下都優於對照組。加上系統並沒有帶來進一步增益，−4.33，95% CI [−17.29, 7.23]，而教師表示拍攝作業與修正辨識錯誤增加了時間（[[rodrigues-aied-unplugged-numeracy-2026|Rodrigues 等人，2026]]）。

- **使用量與閱讀成長同步，而使用量是教師的決定。** 在一所特許學校，一、二年級學生依登入時間被分為高、低與無使用量三組。高使用量組比低使用量組多出 g = 0.56；高使用量對無使用量達到 g = 0.65，但 p = .026，落在校正後的 .025 閾值之外。低於第 25 百分位的學生顯示 g = 0.89（[[burns-ai-tutor-reading-growth-2026|Burns 與 Morton，2026]]）。

系統從來不是全部的處置。教師決定誰使用、用多久，以及當它失敗時怎麼辦。

## 閱讀、寫作與回饋

- **當教師討論回饋時，回饋改善了寫作。** eRevise 針對論證[[writing-education|寫作]]中的證據運用，向五、六年級學生提供[[ai-feedback-quality|自動化回饋]]。在路易斯安那州八個教區的 34 位教師與 609 名學生中，僅靠回饋就提升了特徵分數，而教師實質回應的班級進步更多。對證據運用的概念性說明從 18.1% 上升到 41.9%（[[correnti-erevise-validity-argument-formative-assessment-2026|Correnti 等人，2026]]）。

- **適性回饋勝過製作精良的通用指引。** 在一項預先註冊的受試者內實驗中，155 名德國五、六年級學生修改六份簡短計畫，三份使用針對自己文本的 LLM 回饋，三份使用在結構、語氣與長度上配對的專家撰寫指引。計畫品質的中位數在通用指引下從 2 升到 3，在適性回饋下從 2 升到 5（[[ai-feedback-adaptivity-children-plans-2026|Sukjaitham 等人，2026]]）。

- **一項九週的[[generative-ai|GenAI]] 寫作課程改變了情意，而不是深度。** 在中國東部 301 名五、六年級學生依班級分派的實驗中，課程提升了理想的第二語言寫作自我與學業復原力，並改善了語言使用。它沒有改變[[mindset|成長心態]]、認知或後設認知投入，也沒有改變組織結構，且效果很小：[[motivation|動機]]的偏 η² 為 .030，語言使用為 .014（[[genai-writing-program-primary-l2-motivation-engagement|Lu 等人，2026]]）。

- **以模型比較篩選寫作，在大規模上勝過評分規準評分。** 七個 LLM 以成對比較而非絕對規準分數，評判三到六年級的說明文寫作；分數與研究者評分收斂（r = .59–.73），三波分數平均後以 AUC = .82–.86 分類英語語言藝術能力，而更昂貴的模型增添的[[assessment-validity|效度]]有限（[[llm-comparative-judgment-writing-screening-2026|Mercer 與 Reed，2026]]）。

針對孩子自身嘗試的條件式回饋，能做到通用指引做不到的事，而當成人接手回饋所提出的問題時，增益會更大。

## AI 素養與兒童自己使用聊天機器人

- **兒童很快就信任表現良好的聊天機器人。** 63 名 6 到 14 歲兒童在美國一所公立學校使用一個限定主題的聊天機器人。52% 大致信任它的回應，35% 像信任教師或朋友一樣信任它，約三分之一會向它傾訴。兒童用自己已知答案的問題來測試可信度（[[vahedian-children-attitudes-ai-chatbot-2026|Vahedian Movahed 與 Martin，2025]]）。

- **AI 知識隨年齡成長；安全判斷不會。** 在 71 名 10 到 16 歲兒童中，基礎 AI 知識隨年齡提升，β = 0.17。對 AI 安全重要性的評分（M = 2.51）與對 AI 目前安全程度的評分（M = 2.77）都聚集在四點量尺的中點附近，沒有年齡效果。一名 12 歲兒童推理道：「如果他們是好朋友，他就不會偷看那麼多」（[[children-ai-safety-misconceptions-2026|Leisten 等人，2026]]）。

- **教 AI 本身會產生很大的測量增益。** 一項涵蓋 16 項教授 AI 本身研究的統合分析，彙整 3,837 名 K-12 學生的 57 個效果量，得 g = 0.892，異質性 I² = 94.68%。它的每一個效果都是正向的，而針對缺失的虛無結果所做的校正之後，彙整估計仍顯著（[[yu-k12-ai-education-ai-literacy-meta-analysis-2026|Yu 等人，2026]]）。

- **高年級小學已有經驗證的自我報告量表。** 15 題的 AI 素養[[self-assessment|自我評估]]問卷涵蓋四到六年級的「認識 AI」、「AI 如何運作」與「與 AI 共處的生活」，CFI = .994、alpha = .934。作者聲明它測量的是知覺能力，而非展現出來的能力（[[ai-literacy-self-assessment-questionnaire-primary-2025|Thianwan 與 Srikoon，2025]]）。

這裡的 AI 素養不是把同一份[[curriculum-design|課程]]變簡單。給九歲兒童的架構與給十七歲青少年的架構，差異在於種類：年幼學習者需要故事、[[metaphors-and-analogies|類比]]與動手製作，年長者則能批判一套系統，並為一個決定提出說明。

小學階段是所有年齡帶中證據最少的：118 項回顧研究中只有五項涵蓋幼兒到小學低年級，相對於高年級的二十七項，而九項經驗證的工具中，沒有任何一項記錄與 AI 合作的過程（[[guo-ai-literacy-developmental-paces-2026|Guo 等人，2026]]）。

年齡會改變孩子從同一場對話中得到什麼：十五名六、七歲兒童執行與十六名成人相同的五分鐘 ChatGPT 任務，產生的[[creativity|創造性發散]]較少，其控制網路與顯著性網路的投入也較弱（[[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus 等人，2026]]）。

## AI 素養包含什麼，而研究測量了什麼

一項 2025 年涵蓋 25 項小學實證研究的回顧，補上了這項主張的內容：它所描繪的構念有四條主軸，而它們被教導的比例極不平均。[[yim-ai-literacy-primary-schools-review-2025|Yim 與 Su（2025）]]發現，與 AI 互動的數位素養出現在 25 項研究中的 19 項，[[computational-thinking|運算思維]] 10 項，[[ethics|AI 倫理]] 10 項，批判性資料素養則只有 5 項。

因此，一個程式設計單元只觸及四條主軸中的一條。能讓九歲兒童看見訓練資料如何形塑分類器所說內容的那條主軸，正是文獻大多跳過的。Yim 與 Su 把這個型態解讀為技術框架主導，使社會意涵退居輔助角色。

一次觸及多條主軸的設計是可能的。八到十二歲的兒童建構一款關於錯誤資訊的逃脫遊戲，用 AI 草擬提案，並在遊戲中放入一個不可靠的聊天機器人，AI 素養平均在五點量尺上升約 0.6 分，五個 DigComp 領域全部改善（[[karampa-students-game-designers-ai-literacy-2026|Karampa 等人，2026]]）。

教學遵循[[constructivist|建構主義]]邏輯，但用的是代理而非紙張。代理出現在 25 項研究中的 15 項，軟體導向的裝置 8 項，不插電活動 3 項；Teachable Machine、Jibo、Cozmo 與 Alexa 讓兒童不必寫程式就能訓練模型。在 16 項指明架構的研究中，8 項使用建構主義或建構論，6 項使用 ARCS 模型。回顧者質疑「先教規則導向程式設計、再教資料驅動學習」這個常見順序，因為[[machine-learning|機器學習]]要求兒童策展範例，而不是撰寫規則。

什麼算證據，比教了什麼更薄。調查出現在 25 項研究中的 19 項，往往只是關於準備度或意圖的單一題項，而只有 15 項回報任何學習成果。訪談（11 項）與成品[[rubrics|評分規準]]（8 項）才是概念理解顯現的地方。這就是上述經驗證[[self-assessment|自我評估]]量表所立足的基礎：一個測量知覺能力的健全工具，座落在一份很少檢驗展現能力的文獻裡。

接受度與學習也需要不同的問題。在台灣，[[age-tiered-ai-literacy-guidebooks-2026|Wang、Chuang 與 Wu]]發現，9 至 12 歲的學生在使用約 30 分鐘後，對小學 AI 指南的評價高於較年長學生對另一個版本的評價。年齡、版本與教師引導會一起變動。學校可以用這些評價來選擇要試辦的活動，再檢核兒童能獨立完成什麼。

一份小學科學研究的系統性圖譜，從另一個語料抵達同一個問題。在 2023 到 2026 年初 103 篇 Scopus 收錄的出版品中，[[barokah-ai-elementary-science-review-2026|Barokah、Hermita 與 Putra（2026）]]發現，成果往情意與[[regulation|調節]]領域擴展，知識論成果卻依然單薄。少數研究追問兒童是否能區分觀察與推論，或判斷 AI 生成主張的限度。他們的[[assessment|評量]]警告對這個年齡帶特別具體：小學高年級的實作任務產出的是局部解釋、圖畫與手勢，而一個把發展上具生產力的答案判為錯誤的評分者，會移除[[formative-assessment|形成性]]價值。兩個文獻的研究者都集中在中國、美國與香港，而小學回顧還補充了一個性別落差，男生回報較高的自信與準備度（Dai 等人，2020，轉引自 Yim 與 Su）。

## 在這個階段重要的設計決定

[[simulating-students|模擬的學生]]意見是一種規劃輔助，帶有已知的偏誤：在 49 堂科學課中，LLM 生成的意見在小學與國中課程裡，超出目標年級知識範圍與閱讀程度的情況更常發生，而明確的年級提示修復了大多數模型（[[llm-simulating-student-scientific-thinking-2026|Nguyen 與 Cao，2026]]）。

- **在班級層次部署，而不是裝置層次。** 由教師打提示的共享螢幕，讓產出留在成人審閱之內，而教師中介的工作流程能觸及從未碰觸工具的學生。巴西的不插電設計是最清楚的案例：孩子用紙筆，教師用相機與伺服器。

- **把驗證勞動算進去。** 算術試驗中的教師重視現成的練習清單，卻指出拍攝、等待與修正辨識錯誤是成本。工作量與增益呈負相關，最明顯的是心智需求，−2.569。

- **把行為關鍵時刻留給成人。** 在取自[[special-education|特殊教育]]文獻的 923 段案例導向對話中，11 套家教中最強的一套，在長期計畫中只有 43.3% 符合有紀錄的介入做法，並在案例要求先驗證作業時，預設為給予安撫（[[tutor-case-bench-challenging-behaviors-2026|Park 等人，2026]]）。

- **先培訓，再擴大規模。** 受調查的 302 位土耳其小學教師中，只有 19.2% 受過任何 AI 培訓，而培訓與使用頻率是最一致地與正面觀感相關的變項。意願（M = 3.98）遠高於經驗（M = 3.00）（[[cigerci-primary-teachers-perceptions-ai-mathematics-2026|Ciğerci 與 Uygun，2026]]）。

- **AI 觀察者是專業判斷的輸入，不是評價。** 在 12 段依 TEACH Primary 架構評分的小學課堂影片中，八個 LLM 端點與認證專家的完全一致率低於 55%，重複執行差異很大，而可靠的模型往往最不準確——因為它們看重明確的口語線索，甚於持續的學生[[self-regulated-learning|自我調節]]（[[melo-llm-classroom-observation-teach-2026|Melo 等人，2026]]）。

- **保護個人知識與共享知識之間的界線。** 生成的教案可能看起來像集體驗證過的實務，卻不帶任何社群背書。風險最重地落在新手身上，他們的[[pedagogy|教學]]內容知識仍在形成（[[webb-pck-genai-2026|Webb 等人，2026]]）。

- **在選擇模型之前，先決定資料存放在哪裡。** 一套由學校自架、1B 到 13B 參數的小型[[llm|語言模型]]，只能在學校網路內存取、禁止對外流量，以推理深度換取架構性的[[privacy|隱私]]。測試標準是領導者能否解釋並控制兒童資料發生了什麼事（[[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar 與 Iqbal，2026]]）。

- **把技能而非取用當成[[equity-in-ai-education|公平]]槓桿。** 在荷蘭 4,497 名六年級學生中，調節背景與[[learning-gains|成就]]之間連結的是數位素養，而不是 AI 使用強度（[[ai-divide-ses-personality-primary-education-2026|Wang 等人，2026]]）。
- 韓國八位電腦科學背景薄弱的小學教師，六個月間每兩週聚會一次，從挑選工具進展到自行建構測驗產生器、資料蒐集應用程式與對話夥伴（[[noh-curators-creators-vibe-coding-cop-2026|Noh，2026]]）。他們形容一次性的科技培訓是之後不會再回去使用的東西，並把改變歸功於小的成功經驗，以及一個可以持續帶未完成工作前來的固定場所。

**提示是第一個顯現的素養落差。** 七到十二歲兒童在為期五天的線上工作坊中，於 Teachable Machine 訓練模型、用生成式工具製作媒體並討論 AI 的社會意涵，反覆出現的困難是規格化：他們無法把自己想要的說得夠精確，讓工具能據以行動（[[famaye-children-ai-literacy-online-workshop-2026|Famaye、Abimbade 與 Adisa，2026]]）。作者把這番掙扎讀成這個年齡 AI 素養的實質內容，而不是可用性問題。他們的偏誤課程沒有產生任何偏誤發現，這一點在引用該工作坊支持某項主張之前值得知道。

## 連結

小學教育位在[[k-12]]之內，繼承其[[educational-policy-ai|政策]]與教師量能的問題，但發展限制是它自己的。鄰近的[[early-childhood-elementary-ai-education|幼兒教育]]文獻涵蓋學前與最初幾年，那裡由遊戲與成人[[scaffolding|鷹架]]主導。[[secondary-education|中等教育]]大約從十一歲接續，那裡由科目部門與[[summative-assessment|考試]]取代單一教師的教室。

## 實務意涵

**給教師**

- 先設定語言或數學目標，再選擇工具功能。AI 支持在進入一項任務、而非取代一項任務時才有效。
- 把適性練習當成簡短、有紀錄的站點來運作，並按孩子檢查分鐘數，而不是按班級檢查採用率。
- 在讓兒童使用聊天機器人之前，先問他們聊天機器人是什麼、誰能看到他們打的字。

**給學校領導者**

- 為任何在地架設決定的第二、第三年編列成本：修補、備份，以及負責它的技術人員。
- 每一份流通的 AI 草擬計畫或評語集，都指派一位具名審閱者，並把審閱時間排進日程。
- 同時用標準化與近端測量來評判一套閱讀或數學工具。

**給研究者**

- 在效果量之外，報告使用量、年級帶與實施支持；大多數小學研究都漏掉三者之一。
- 在設計中把工具與成人工作流程分開；在同時檢驗兩者的試驗裡，培訓效果與系統效果無法區分。
- 測量過程，而不只是後測分數。提問紀錄、修改紀錄與對話評分規準，能捕捉[[self-report-measures|自我報告]]量表捕捉不到的東西。

## 常見誤解

- **「適性就代表更好。」** 適性化命名的是一套機制，不是一個成果：那套會調整任務難度的二年級家教，後測分數與固定順序在統計上無法區分，F(1, 124) = 0.32, p = .574。

- **「在課程教過的題項上有增益，就證明學習發生了。」** 在小學英語試驗中，優勢出現在介入涵蓋的詞彙上，卻在標準化詞彙與閱讀理解上消失。

- **「兒童以健康的懷疑態度面對聊天機器人。」** 在上述研究中，信任形成得很快：多數接受系統的答案，超過三分之一把它當成教師或朋友。

- **「年幼兒童拿到的是同一份 AI 素養課綱的簡單版。」** 跨年齡帶改變的是任務的種類，不是它的難度：早期是故事與製作，之後是批判與課責。
