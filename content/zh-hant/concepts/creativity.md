---
title: 創造力
created: "2026-12-09T04:51:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/creativity"
source_updated: "2026-12-17T09:30:00-05:00"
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
foundations: [critical-thinking, design-thinking]
pedagogy: [constructivist, problem-solving]
technology: [generative-ai]
audience: [learners]
confidence: high
discipline: [cs education, math education, writing education]
connected_concepts: [critical-thinking, constructivist, writing-education, student-experience, generative-ai, reducing-ai-misuse, authentic-assessment, collaborative-learning, design-thinking, problem-solving, inquiry-based-learning, cognitive-offloading, scaffolding, arts-and-media-education]
connected_articles: [kong-genai-collaborative-music-composition-2026, malkani-paul-ai-steam-visual-storytelling-2026, wei-genai-configurations-creative-phases-2026, caeai-genai-architectural-design-creative-self-efficacy-2026, bicer-genai-pd-math-creativity-2026, incipit-axiom-grounded-scaffolding-literary-creation-2026, jin-emergent-learner-agency-implicit-hai-2026, chatgpt-critical-creative-thinking-review, enhancing-creative-writing-with-robot-llm-integration-the-interplay-of-embodimen, t2i-competence-paradox-2026, mujib-ai-ibl-creative-math-2026, flowcode-ai-creative-coding, trikonet-trivalence-co-creativity-2026, genai-creativity-k12-scoping-review-2026, multi-agent-llm-social-learning, genai-dependence-research-creativity-2026, horowitz-kraus-children-chatgpt-cognitive-control-2026, ai-dependence-creativity-motivation-literacy-2026, ai-exemplar-attribution-creativity-education-2026, zhang-teachers-judge-creativity-genai-2026, koirala-llm-creativity-knowledge-scoping-2026, ochoa-guevara-didactic-orchestration-creative-thinking-2026, genai-songwriting-ownership-emotional-disclosure-2026, wei-genai-collaborative-problem-solving-story-creation-2025, tan-llm-homogenization-teaching-2026, shyu-project-modelling-effects-creativity-thinking-2026, braccini-unraveling-creativity-variability-comparison-llms-2026, chisale-protecting-creativity-age-generative-productive-2026, tsakalerou-assisted-design-synthesis-human-creativity-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **創造力** —— 產生新穎且有價值的想法、解法或人造物的能力。在 AI 時代，創造力是教育的核心關切：[[generative-ai|生成式 AI]] 既能放大創造性工作（作為擴散性思考的夥伴），也可能侵蝕它（藉由同質化產出、取代生成歷程）。

## 值得思考的問題

- 創造力常被描述為擴散性思考——產生許多可能性——相對於收斂到單一正解的收斂性思考。你自己的作品或學習落在這條光譜的哪一端，而 AI 最容易幫上哪一種？
- 生成式 AI 是一具統計引擎：它能提出許多選項，卻傾向於平均值。如果許多學生依賴同一個模型，整個班級的想法多樣性會發生什麼事？
- 一項「先想、後用 ChatGPT」的研究發現，在使用 AI 之前先自行產生想法的學生並沒有立即的增益——卻在後來一項無 AI 協助的創造力任務上勝過所有人。為什麼保護獨立思考的階段，能產生自由使用 AI 所沒有的學習？
- 如果 AI 能瞬間產出精緻的作品，學習者的創造性工作究竟還值多少——你又會如何設計作業，讓生成歷程留在學生身上？
- 在 AI 協助下產生的想法算是「你的」嗎？你的答案可能決定你把 AI 當成擴散性思考的夥伴，還是當成取代你創造歷程的東西。

## 引言

創造力位於認知光譜的擴散性思考一端——產生多重可能性——相對於抵達單一正解的收斂性思考。AI 系統與創造力格外相關，因為它們是統計生成器：它們能提出許多選項（支持構想生成），卻也傾向平均值，當許多學生依賴同一個模型時，就會產生已被記錄下來的想法層次同質化。

## 創造力與生成式 AI

- **放大：** AI 可以扮演擴散性思考的夥伴——腦力激盪替代方案、產生反駁論點，並提供學習者可能沒想到的視角。角色專門化的[[agentic-ai|多代理]]組態可以恢復構想的多樣性。
- **以問題提出作為創造力任務。** 在智利、墨西哥與秘魯的 154 位學生與教師中，只有 4.0% 到 10.1% 的自擬問題達到六項必要線索的上限，而 LLM 評分者與人類的一致性達到二次加權 kappa 高於 0.30（[[araya-chain-of-thought-critical-thinking-problem-posing-2026|Araya et al. (2026)]]）。
- **工作流程決定所有權。** 在一項 380 位參與者的隨機歌曲創作實驗中，保留情緒與歌詞決策的參與者回報更強的心理所有權與表達真實性，他們自己對歌曲的書面說明也更深（[[genai-songwriting-ownership-emotional-disclosure-2026|Zhang, 2026]]）。
- **模態要對應創造階段。** 在一項 120 位藝術與設計學生的 2 × 2 實驗中，擴散階段使用文字型 AI 在擴散性創意表現上優於圖像生成 AI（平均差異 0.823，Holm 校正後 p < 0.001）（[[wei-genai-configurations-creative-phases-2026|Wei & Li (2026)]]）。圖像生成的收斂優勢未通過 Holm 校正（校正後 p = 0.052），且沒有任何序列——包括 Text-to-Image——在最終創意表現上勝過其他方案。階段層次的增益並沒有加總成更優異的成品。
- **同質化風險：** 單一模型的協助可能降低學生之間的想法多樣性，使同一個模型產出趨同的結果。這對[[writing-education|寫作教育]]與[[design-education|設計教育]]中的創造力是直接威脅。
- **同質化是部署方式的屬性，而不是 AI 協助本身的屬性。** 在一項 247 位參與者的寫作實驗中，單模型與雙模型協助都提升了文章品質（Δ = 0.332 與 0.234，相對於控制組），但只有雙模型條件把跨參與者的想法多樣性恢復到基線（[[multi-agent-llm-social-learning|Kumar et al. (2026)]]）。這裡趨同的產出，是因為所有人用的是*同一個*模型，因此設計槓桿在於助理的數量與差異性，而不在於有沒有 AI。

- **變化更多不等於儲備更廣。** 上述的部署修正提高了產出的多樣性，卻不會自行拓寬學習者被要求去做的工作範圍。[[tan-llm-homogenization-teaching-2026|Tan 等人（2026）]]比較六個模型與人寫的數學題及文章回饋，發現兩種多樣性提示方法把前沿模型的詞彙相似度降低 33.6%、嵌入相似度降低 28.0%，但產出仍比人類素材同質 66.2%，而遮蔽表面特徵會使這項增益流失 25–51%。在數學中，計算題從生成題目的 81% 降到 64%，而人類為 49%；分析、連結與創造題型則仍低於原本的占比。第二位助理能恢復措辭的多樣性，卻恢復不了學生被邀請去嘗試的內容的多樣性，因此創造力稽核必須閱讀任務本身，而不只看相似度分數。
- **保護創造性能動性：** 讓學習者的生成歷程留在迴路中——先自行草擬的例行程序、要求原創綜合、用 AI 挑戰而非取代——才能保住產生持久學習的創造性工作。
- **摩擦不等於創造增益。** 唱反調的 AI 人格在 38.2% 的組別中帶動了挑戰與反思的對話，卻沒有產生可測量的創意表現改善，因此更豐富的互動型態並不構成創造力的證據（[[jin-emergent-learner-agency-implicit-hai-2026|Jin et al. (2026)]]）。
- **K–12 領域地圖：生成式 AI 多數在*增強*創造力，卻很少*測量*它。** 一份遵循 PRISMA 的[[meta-analysis-systematic-review|範疇回顧]]涵蓋 45 項研究（2017–2025），把 K–12 文獻分成四類用途：創造力[[assessment|評量]]（4 項）、人機共創（3 項）、[[stakeholders|利害關係人]]的知覺（14 項）與創造力增強（34 項）。它也顯示這個領域仍舊多麼狹窄：以語言為基礎的說故事與寫作擠壓了幾乎所有其他主題，[[music-education|音樂]]、[[embodied-learning|具身]]與空間性的工作，以及聚焦[[equity-in-ai-education|公平]]的研究幾乎缺席。保留作者身分的專用[[scaffolding|鷹架]]（語音輸入、故事板、擴散式的「多個選項」提示）優於現成平台，而 [[llm|LLM]] 模型在擴散性思考的評分上接近人類評分者。然而作者自己關注的，正是這批文獻所追蹤的同一種同質化：語言多樣性萎縮、風格趨同、受 AI 汙染的訓練資料，以及共寫中的[[metacognition|後設認知]]怠惰。他們借用 Runco 的「人工創造力」一詞來概括：看起來有創造力、卻沒有背後人類經驗的產出。過度依賴在知覺、共創與[[curriculum-design|課程]]研究中都反覆以風險的形式出現（[[genai-creativity-k12-scoping-review-2026|Rahimi et al., 2026]]）。
- **共創是網絡效應，而不是個人特質：** [[trikonet-trivalence-co-creativity-2026|Ruhland (2026)]] 援引行動者網絡理論，把創造力建模為社會技術網絡的湧現屬性——人類與非人行動者之間穩定化、去穩定化與再穩定化的三元交互作用，並把[[generative-ai|生成式 AI]] 代理視為平等的、構成性的網絡參與者。在一項於創造性網絡中共創[[pedagogy|教學]]性[[ai-avatars-and-synthetic-instructors|虛擬化身]]的研究中，化身設計不是個人的創造行動，而是透過學生、[[research-methods-aied|研究者]]與設計工具之間的轉譯過程湧現。TriKoNet 勾勒了現成 AI 化身把創造[[agency|能動性]]推向機器誘發之便利（「便利陷阱」）的風險，並主張與[[learners|學習者]]共同構成 AI 的行動結構，才能保住共創。
- **先想後協作能維持獨立創造力：** Wong 與 Qiu（2026）發現，在使用 ChatGPT *之前*先自行產生想法的學生（「先想、後用 ChatGPT」程序）在受協助的任務上沒有立即增益，卻在後來一項無協助的創造力任務上勝過自由使用 AI 組與純人類組。自由使用 ChatGPT 只帶來短暫的表現，一旦移除協助便崩落——這是[[cognitive-offloading|過度依賴]]而非學習——而以改善*自己*想法為目標的[[human-ai-collaboration|共創]]，則帶來獨立創造力的持久增益。這提供了直接的實驗證據：保護創造性能動性不只是值得嚮往，而正是把 AI 協助的工作轉化為學習的關鍵。
- **影響團體構想的是[[rubrics|範例]]的知覺來源，而不是內容。** 在一項 113 組雙人的 fNIRS 超掃描研究中，同一批由 ChatGPT 生成的範例被標示為人類或 AI 產製，改變了團體創造力：標示為人類提升了刺激期間的想法獨特性，以及前運動區與輔助運動區的腦間同步；標示為 AI 只增加了構想路徑之間的切換；而一旦撤除範例，兩種效果都不再持續（[[ai-exemplar-attribution-creativity-education-2026|Xiaoyong et al. (2026)]]）。
- **區分兒童 AI 協助創造力的是發展上的實現方式，而不是能力。** 在首項針對兒童與成人分別與 ChatGPT 共創所做的神經影像比較中，6–7 歲兒童與成人在 MRI 掃描儀內進行同樣五分鐘的口語對話。掃描儀外測得的創造力在兩組之間沒有差異。然而成人在額頂控制、顯著性與背側注意網絡中顯示顯著更強的網絡內連結，且創造力較高能預測成人（而非兒童）更強的額頂—顯著性耦合。作者將此解讀為 AI 對話期間創造性認知在*實現方式*上的差異，而非基準能力的差異。它也提出了一個鷹架建議過去不必回答的問題：AI 協助的創造性工作所徵召的控制機制，究竟何時才成熟？（[[horowitz-kraus-children-chatgpt-cognitive-control-2026|Horowitz-Kraus et al. (2026)]]）
- **文獻混為一談的四個構念。** 一份涵蓋 99 項 LLM 創造力與知識生成研究的 PRISMA-ScR [[meta-analysis-systematic-review|範疇回顧]]，點出這個領域核心的方法學危害。一般 AI 準備度、自陳創新性、受協助的寫作品質與模型原始表現是四個不同的構念，而它們沒有一個測量了 LLM 使用對學習者創造力的效果（[[koirala-llm-creativity-knowledge-scoping-2026|Koirala et al. (2026)]]）。研究設計的組成說明了為何需要這項警告：38 篇回顧、20 份調查、18 篇概念性論文、16 項實驗研究與 7 篇理論論文，因此 99 筆紀錄中有 63 筆屬於非實驗研究。
- **構想、評估與驗證是分開的步驟。** 同一份回顧把提出候選想法與判斷它分開來。模型可以提出候選假設，但新穎性仍須對照既有研究來判斷、有用性須對照研究問題、有效性則須透過檢驗（[[koirala-llm-creativity-knowledge-scoping-2026|Koirala et al. (2026)]]）。更快的工作流程與另類視角是對歷程的描述，而不是對新穎性或有效性已測得的增益——這正是創造力文獻不斷回到的測量紀律。
- **主題計數描述的是發表量，而不是證據強度。** 該回顧的五個主題分別是科學創造力與研究支持（39）、教育中的創造力（23）、教學與技術創新（23）、倫理與認識論挑戰（12）以及人機協作（2）。研究中未進行批判性評讀，因此這些次數無法依方法學品質加權（[[koirala-llm-creativity-knowledge-scoping-2026|Koirala et al. (2026)]]）。
- **個人增益可能與集體多樣性相互抵換。** 在該回顧討論的唯一實證例子中，由 LLM 提供的想法提升了評分者對個人短篇小說作品的評分，對基準較低的參與者尤其如此。與此同時，參與者之間的產出變得更為相似（[[koirala-llm-creativity-knowledge-scoping-2026|Koirala et al. (2026)]]）。個人表現上升與集體多樣性下降同時發生，這使部署層次的同質化成為一項設計考量，而不是一個定論。
- **創造增益受到教學中介；失敗則是不對稱的。** 鷹架式的探究任務同時帶來創造與批判的增益，而最常見的失敗型態是創造流暢度上升、批判參與卻下降（[[chatgpt-critical-creative-thinking-review|Li et al. (2026)]]）。

來自研究生研究的一個對照：在 1,157 位中國研究生中，[[generative-ai|生成式 AI]] 依賴與[[self-report-measures|自陳]]研究創造力呈正相關，在功能性的、任務導向的依賴（β = 0.457）上遠強於存在性依賴（β = 0.147），而[[critical-thinking|批判性思考]]承載了功能性路徑約 85.0%（[[genai-dependence-research-creativity-2026|Yin et al. (2026)]]）。

一項全國調查使這個模式更加複雜：在 5,764 位中國[[higher-ed|大學生]]中，AI 依賴與自陳創造力呈負相關（r = −0.17），其中逃避與社交動機帶有負向間接路徑，工具性與娛樂動機則為正向（[[ai-dependence-creativity-motivation-literacy-2026|Hou et al. (2026)]]）。

- **具身的效益並不平均。** 搭配高創造力模型的實體機器人，在獨創性上顯著高於人—人協作與文字型協作，而人類與文字型條件則在意象與語聲上保持優勢——這是一種具身悖論：機器人放大了 AI 的產出，卻沒有改善風格（[[enhancing-creative-writing-with-robot-llm-integration-the-interplay-of-embodimen|Liu & Song (2026)]]）。
- **在 AI 時代重新肯定人類創造力。** 生成式 AI 的崛起促使教育領域重新肯定人類創造力的價值。一個為藝術與設計教育設計的[[project-based-learning|專題導向]]數位[[storytelling-in-education|說故事]]框架，明確以培養 AI 所欠缺的情感、文化與敘事能力為目標，讓學生以在地文化遺產創作[[multimodal|多模態]]敘事——把創造力定位為 AI 整合學習中屬於人類的獨特貢獻。

**教師可能依情境以不同方式解讀創造力。** 在一項兩國研究中，[[zhang-teachers-judge-creativity-genai-2026|Zhang et al. (2026)]] 請中國與美國的 654 位高等教育教師評判生成式 AI 協助之學生作品的創造力。新穎性、解決度、美感與情感構成了共通的評價核心，但兩個樣本對線索的加權不同——中國教師更重視多樣性與可遷移性，美國教師更重視靈感與情感——作者將此差異解讀為與情境相關，而非單純的文化效果。實務重點是：評判作品的創造力，不等於把創造力歸因於學生，而當作品是與 AI 共同製作時，兩者會分道揚鑣。

被回報的創造行為可以在沒有人評判產品的情況下上升。在[[ochoa-guevara-didactic-orchestration-creative-thinking-2026|一項為期六週、551 位學生]]的研究中，AI 工具被嵌入一套分階段的規劃序列，自陳創造性思考在五點量表上從 3.45 移動到 3.69，三個向度皆然，其中以產生想法的增幅最大，同時也蒐集了訪談與課堂觀察。研究沒有對照組，也沒有對學生作品進行獨立評分，因此這個設計能顯示學生相信自己更有創造力，卻不能顯示他們的作品確實如此。

**被評判的產品可以在永續性持平的情況下獲得新穎性。** 在一門為期 20 週的數位說故事課程中，60 位教育相關科系學生分成五人小組，一半使用一串生成式工具，一半使用傳統設計軟體，三位專家評分者給 AI 組的完成專案在全部四項規準向度上都打了更高的分數（[[wei-genai-collaborative-problem-solving-story-creation-2025|Wei 等人（2025）]]）。差距最大的是使用者經驗，最小的是永續性，這符合一種讓視覺反覆調整變得便宜、卻不改變故事能否跨格式站得住腳的工作流程。這與上述同質化結果的對照很有啟發，因為這些評分者比較的是同一門課內的兩組，所以這項發現關乎某種工作流程的優勢，而不是整個領域的多樣性。該表格中印出的效果量本身內部不一致，不應引用。

## 跨領域的創造力

創造力不是單一而鐵板一塊的心智能力——它在寫作、視覺藝術、[[math-education|數學]]與運算中各有不同的實現方式，而生成式 AI 與各領域創造歷程互動的方式也各不相同。理解這些差異，對於設計能保護、而非繞過各領域核心創造行動的 AI 協助學習至關重要。

- **音樂——技術打磨可能與文化參與形成取捨。** 在一項為期八週、62 位音樂大學部學生的研究中，專家評審給 AI 支持班級的作品在工藝與美感吸引力上更高分，但在整合福建音樂傳統上更低，而總體品質沒有差異（[[kong-genai-collaborative-music-composition-2026|Kong（2026）]]）。該班學生回報更大的構思增益，而群組聊天分析把文化規準與提示及產出評估分開。
- **視覺藝術與設計——能力悖論。** 文字生圖（T2I）工具壓縮了從想法到作品的距離，但便利並不單純地解放創造力。在一項藝術與設計學生研究（417 人受調查）中，創造能力強烈預測了使用 T2I 工具的*意圖*——卻也預測了更*克制、選擇性的實際使用*，因為學生要在效率之外權衡作者身分、原創性與技能保存（[[t2i-competence-paradox-2026|Liu et al., 2026]]）。便利與隨手可得促成的是快速產出，而不是持續的[[student-engagement|投入]]，因此這類工具可能悄悄變成捷徑，侵蝕它原本要加速的反覆工作室流程。
- **數學——有創造力卻沒有遷移。** 一項 AI 支持的[[inquiry-based-learning|探究式學習]]介入，在[[secondary-education|中學]]數學中實施（學生平均 12.79 歲），顯著提升了*創造性數學表現*與對數學的態度——但**沒有**顯著改善批判性[[problem-solving|問題解決]]（[[mujib-ai-ibl-creative-math-2026|Mujib et al., 2026]]）。創造力與收斂性問題解決是可分開的結果；AI 協助的探究可以讓創造性產出成長，而可遷移的分析技能卻落後，這強化了更廣泛的[[cognitive-offloading|表現—學習落差]]。
- **數學——教師創造力隨內容知識與教學知識移動。** 在一項涵蓋八位來自鄉村與資源不足學區在職教師的嵌入式個案研究中，一套由生成式 AI 引導、以 Rhodes 4P 架構為基礎的十個互動模組課程，讓教師把數學創造力（MC）、內容知識（CK）與學科教學知識（PCK）當作相互連結的推理形式，而非彼此分離的領域（[[bicer-genai-pd-math-creativity-2026|Bicer et al., 2026]]）。測量討論所需的一項貢獻，是作者的主張：MC 不會獨立於教師的數學知識、以及他們對「如何讓想法變得可理解」的知識而發展——而正是 AI 不評判、不評價的語氣，讓有益的掙扎變得安全到足以嘗試。
- **創造性運算——保護反覆迭代的摩擦。** 初學創造性程式設計者透過理解並延伸「範例」來學習，而 AI 可以幫忙架鷹架，也可以誘人地繞過它。Flowcode 是一個 AI 驅動的創造性運算環境，它把程式結構的[[visualization|流程圖]]與以學習為導向的對話搭配，並刻意設計摩擦——兩項研究顯示，這能把 AI 使用導向理解與延伸程式碼，而不是繞著它[[vibe-coding|憑感覺寫程式]]（[[flowcode-ai-creative-coding|Tseng et al., 2026]]）。此處的有益困難是一項特徵，用來保住學習者的生成迴路。
- **文學創作——主題與文本之間的那一層。** [[incipit-axiom-grounded-scaffolding-literary-creation-2026|Incipit]] 主張作品是由*明述前提*而非主題所組織。它建立了一個中介層次——1,455 筆公理紀錄、跨越 149 部作品，以 472 條具型別的關係連結——在此層次上，修訂組態的寫作者可以改變一項組織性的承諾、讀者可以為某種重建提供理由、批評者可以比較兩部作品。它自己的稽核也凸顯了上述測量要點：這份成品記錄的是一次單一策展，1,455 筆公理中有 1,448 筆只對應到一部作品，而所提出的驗證（五位評分者評 35 筆樣本）尚未執行，因此這個框架是一項研究計畫，而不是關於創造性學習的證據。
- **把模型的失敗安排成素材。** 一項大三（Year 3）的[[arts-and-media-education|數位媒體藝術]]工作坊以單一否定命題「西瓜不在這裡」生成圖像，並要求學生把創造性的趣味定位在缺席與否定所產生的雜訊上，而不是在文字到圖像的乾淨轉譯裡。字面思維於是成為批判的對象，而不是通往精緻作品的障礙，這讓圖像生成成為一項以詮釋為主題的工作室練習：模型無法描繪什麼，而學生選擇保留什麼（[[leng-digital-art-education-computational-art-module-2026|Leng, 2026]]）。
- **生成式 AI 設計流程可能降低創造自信，而表現維持不變。** 在一項 36 位學生的建築設計比較中，生成式 AI 圖像生成在設計表現、[[cognitive-load-theory|認知負荷]]與任務特定創造自我效能上與先例搜尋相當，但*一般*創造自我效能下降（DiD = −0.543，95% CI [−1.068, −0.017]）——任務支持與對自身創造力的信心可能朝相反方向移動（[[caeai-genai-architectural-design-creative-self-efficacy-2026|Xiao et al. (2026)]]）。
- **視覺說故事作為從模仿通往設計的橋樑。** 在一門生物啟發設計課程中，20 位學生使用 AI 圖像工具把生物素材轉化為視覺故事；對五件作品的分析發現，承載生物概念的是敘事而非圖像的精緻度，而學生是為了意義而選擇視覺風格（[[malkani-paul-ai-steam-visual-storytelling-2026|Malkani et al., 2026]]）。

## 實務意涵

這些發現反覆指向的設計原則是：**讓學習者自己的生成行動留在迴路中**——無論那個行動是產生一個想法、反覆迭代一件作品，還是延伸一個範例——並把 AI 當成挑戰與擴展它、而非取代它的擴散性思考夥伴。

- **給[[teacher-role|教師]]：** 安排作業順序，讓學生在諮詢 AI *之前*先產生自己的初步想法（「先想、後用 ChatGPT」程序），再用 AI 去詰問、延伸這些想法，或對它們扮演魔鬼代言人。除了精緻度，也評分歷程與原創綜合，讓迴避努力的捷徑（一鍵生成的 T2I 產出、憑感覺寫出的解法）一無所獲。在藝術與設計中，把作者身分與技能發展當成被評量的對象，而不只是作品。
- **給開發者與設計者：** 打造能揭露並獎勵迭代迴路的工具——顯示結構（如同 Flowcode 的流程圖）、在「送出第一版產出」的時刻加入[[desirable-difficulties|有益摩擦]]，並提供替代方案與批評，而不是單一精緻答案。當工具讓下一個最佳版本變得毫不費力時，學習者的創造決策仍應是關鍵所在。
- **給研究者：** 把創造力視為[[discipline-specific-aied|領域特定]]且結果特定的能力——測量增益是否[[transfer-of-learning|遷移]]到收斂性或無協助的任務，而不只是受協助的產出看起來是否更有創造力。[[educational-measurement|測量落差]]是這個領域最尖銳的問題：在 45 項 K–12 研究中，只有四項評量研究使用了正式的創造力測量，多數研究從未界定這個構念，而創造*歷程*——準備、醞釀、豁朗、驗證——基本上未被測量。因此該回顧的處方是測量優先：透過證據中心設計與隱形[[assessment|評量]]，在開放式任務中以不干擾的方式評分創造力，並把創造性[[self-efficacy|自我效能]]當成結果的一部分，而不是隱含的副作用（[[genai-creativity-k12-scoping-review-2026|Rahimi et al., 2026]]）。

## 連結

創造力與[[critical-thinking|批判性思考]]及[[constructivist|建構主義]]學習相連。它受到與保護學習相同的[[reducing-ai-misuse|減少 AI 誤用]][[scaffolding|鷹架]]所保護，也受到獎勵原創推理而非精緻成品的[[authentic-assessment|真實性評量]]設計所保護。

## 常見誤解

- **「干擾學生就能帶來創造增益。」** **摩擦不等於創造增益。** 唱反調的 AI 人格在**38.2% 的組別**中帶動了挑戰與反思的對話，卻**沒有可測量的創意表現改善**。對話變了，測得的結果沒有。
- **「K-12 文獻已確立生成式 AI 能提升創造力。」** 一份遵循 PRISMA 的範疇回顧涵蓋 **45 項研究（2017-2025）**，顯示生成式 AI 多數在**增強**創造力，卻**很少測量**它。這個領域最主要的發現是從知覺到的增強所做的推論，而不是結果測量。
- **「越依賴生成式 AI，創造性產出就越多。」** 在 **1,157 位中國研究生**中，生成式 AI 依賴與**自陳研究創造力呈正相關**——而這個關聯是與**自陳**，也就是現有最弱的構念測量。
