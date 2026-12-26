---
title: 數位落差
created: "2026-12-09T04:58:19-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/digital-divide"
source_updated: "2026-12-17T20:22:47-05:00"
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
connected_faqs: [equity-ethics-pedagogical-safety-research, ai-guidance-children-under-13]
connected_resources: [public-ai-libraries]
type: concept
foundations: [ai-education, ai-literacy]
ethics: [accessibility, equity-in-ai-education]
confidence: high
connected_concepts: [differential-effects-across-learner-groups, remote-proctoring, equity-in-ai-education, ai-literacy, ethics, bias-mitigation, ai-education, higher-ed, student-experience, parents-and-families, rural-education]
connected_articles: [aaai2026-prompting-literacy-k12, adeniranye-ai-integration-nigerian-higher-education-2026, ai-divide-ses-personality-primary-education-2026, ai-science-chemistry-education-systematic-review-2025, amol-ai-egovernance-digital-inclusion-2026, arc-hubs-k12-ai-robotics-rural-2026, beyond-the-algorithm-academic-developers-digital-mediators-2026, bilingual-llm-lecture-companion-srl-2026, caee-digital-twins-stem-education-systematic-review-2026, llmersion-local-first-language-learning-2026, lodge-loble-cognitive-offloading-2026, mechanical-compliance-human-flourishing-ai-literacy-2026, multilingual-adaptive-learning-nigeria-2026, oecd-digital-education-outlook-2026, prompt-privilege-equitable-ai-access-2026, raut-ai-rural-education-india-2026, rodrigues-aied-unplugged-numeracy-2026, school-ai-education-readiness-gaps-agency-2026, sec-ai-literacy-narrative-review-2026, structural-silence-underrepresented-language-ai-2026, the-scaffolded-ai-literacy-sail-framework-results-of-a-delphi-study-for-equitabl, unesco-ai-guidelines-chemical-education-2026, watanabe-genai-education-gap-europe-2026, ma-ai-medical-education-lmic-2026, kreutz-media-repertoires-2026, offline-llm-math-tutors-low-resource-2026, campos-singleton-ai-diffusion-gaps-k12-2026, achuthan-access-conversion-gap-genai-2026, jozsa-school-level-demographic-differences-use-2026, wang-older-adults-generative-ai-barriers-2026]
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **數位落差** —— 個人、社群與國家之間，在數位（乃至日益是 AI）[[ai-technologies|技術]]的取用、技能與受益上的不均等分布。在教育中的 AI 領域，數位落差是核心的公平關切：[[generative-ai|生成式 AI]] 正在迅速重塑學習，而能有效且批判地使用它的人與不能的人之間的差距，恐將加深既有的教育不平等。

## 值得思考的問題

- 數位落差常被描述為三個層次：取用、技能，以及誰真正從中受益。你認為多數人在說「縮小數位落差」時，心裡想的是哪一個層次——而為什麼那可能並不完整？
- 給每位學生一台裝置與網路連線，並不自動意味著他們能有效或批判地使用 AI。是什麼把「擁有取用」與「能夠受益」區分開來？
- AI 為不平等增添了新的層次：演算法偏誤可能不成比例地傷害邊緣化的[[learners|學習者]]，而 AI 素養本身就決定了這項技術是擴大還是縮小差距。這與更早幾代技術造成的落差有何不同？
- 落差也延伸到「哪些」社群、語言與視角被呈現在 AI 系統之中、並被其服務。呈現本身如何成為一種取用——或一種排除？
- 如果縮小落差是「一個關於正義與參與的問題」，那麼責任由誰承擔：平台、學校、政府，還是全部——而 AI 效益的公平分配實際上會是什麼樣子？

## 引言

數位落差通常被理解為運作於**三個層次**（van Deursen & van Dijk, 2014）。*第一層*落差涉及技術與基礎設施的取用（連線、裝置、支持性環境）；*第二層*落差涉及技能與能力（有效且有意義地使用工具的能力不均）；*第三層*落差涉及結果與效益（誰真正從技術使用中受益，而 AI 可能加劇社會、文化與經濟的差距）。透過這個視角[[framing-ai-use-for-students|為 AI 定框]]來理解素養，便清楚顯示公平所需的遠不止於弭平裝置與基礎設施的缺口——它需要培養有效且批判地使用 AI 的技能，使效益被公平分配，而不是強化既有的不平等。

邊緣推論的轉向，為第一層落差增添了硬體向度。當課業輔導在瀏覽器而非雲端執行——透過 WebLLM 的[[browser-sized-agents-slm-webllm-tutor-2026|瀏覽器端小型語言模型家教]]——訂閱成本的障礙消失了，但取而代之的是能力障礙。在一台消費級筆電上，同一套系統每次嘗試約需 180 秒，而遠端 API 只需 10–58 秒，且 Chromebook 等級的裝置根本無法執行 8B 模型。擁有現代硬體的學生獲得快速、順暢的生成，而使用較舊裝置的學生則面臨延遲或記憶體耗盡，因此「本地且便宜」並不自動等同於「公平」。

## 數位落差在研究中的樣貌

- **AI 素養作為公平的機制：** [[the-scaffolded-ai-literacy-sail-framework-results-of-a-delphi-study-for-equitabl|SAIL 架構]]明確是為處理第二層與第三層落差而設計，提供一條有鷹架、不受年齡限制的途徑，讓各教育階段都能實現公平的 AI 素養，其立論基礎是 AI 素養與公平、參與不可分割。

- **政策與基礎設施：** [[oecd-digital-education-outlook-2026|OECD《2026 年數位教育展望》]]把數位落差置於國家[[educational-policy-ai|教育政策]]之中，檢視數位與 AI 技術的取用如何不均，以及教育系統能做些什麼來弭平缺口。

- **負責任使用與[[prompt-engineering|提示]]素養：** [[aaai2026-prompting-literacy-k12|K-12 提示素養研究]]透過[[teacher-role|教]]學生負責任地使用 AI [[conversational-ai|聊天機器人]]的技能來處理第二層落差，並體認到單有取用並不賦予[[ai-literacy|妥善使用 AI]]的能力。
- **措辭技能本身就是一種第二層落差。** 在 MedQA 上，準確率隨提示的精緻度上升（低素養措辭為 82.4%，專家措辭為 83.4%），而一個「提示公平轉換器」（Prompt Equity Transformer）把請求改寫為等義且更清楚的措辭，彌平了這道差距——把有效提示的負擔從學習者轉移到系統（[[prompt-privilege-equitable-ai-access-2026|Jin 等人（2026）]]）。

- **呈現與結構性沉默：** [[structural-silence-underrepresented-language-ai-2026|關於代表性不足語言的研究]]凸顯數位落差如何延伸到*哪些*社群、語言與視角被呈現在 AI 系統中並被其服務——這是平等問題的文化與知識論向度。

- **語碼轉換本身就是一種排除。** 大多數[[llm|LLM]]講課工具假設單一語言的英語音訊與可靠網路，因而排除了英語與家庭語言混用的教室；印度的 UDISE+ 資料顯示學校網路取用率接近 54%，城鄉差距達 24 個百分點，而一套雙語伴學工具以裝置端轉錄與本地優先儲存來回應（[[bilingual-llm-lecture-companion-srl-2026|Malhotra，2026]]）。
- **公共數位服務複製了落差。** 肯亞的 eCitizen 電子政府平台以英語為主、史瓦希里語有限，且介面純為文字，排除了低識字、視覺障礙與鄉村青年；訪談加上橫跨四個生計平台（Ajira Digital、KRA iTax、HELB、YEDF）的十一人圓桌討論，指向語言技術與依 WCAG 2.1 設計的介面是可及性的槓桿（[[amol-ai-egovernance-digital-inclusion-2026|Amol 與 Wanzare（2026）]]）。

- **要拆解的是使用，而不只是取用。** [[raut-ai-rural-education-india-2026|Raut 的整合性回顧]]報告，印度鄉村 14–16 歲青少年中，85.5% 的男孩與 79.4% 的女孩表示自己能使用智慧型手機，因此家戶是否擁有裝置，低估了實際使用上的性別差距。

- **資源水準決定哪一種 AI 能進入教室。** 一項關於[[medical-education|醫學教育]]中 AI 的範疇回顧發現，低所得環境回報的是易取得的對話式工具，例如用 Snapchat AI 完成作業與準備考試，而資源較高的環境則部署了產前篩檢工具、虛擬病例教學平台與臨床支援系統等專門系統（[[ma-ai-medical-education-lmic-2026|Ma 等人（2026）]]）。所回報的障礙——包括基礎設施可得性、網路取用、[[privacy|資料隱私]]與語言調適——落在落差的第一與第二層，而非僅在模型能力，這使此議題既屬技術問題，也同樣是[[equity-in-ai-education|公平]]問題。

## AI 加深（也能彌平）落差

AI 為技術的公平意涵增添了新的層次。演算法偏誤可能不成比例地影響來自邊緣化社群的學習者，而[[ai-literacy|AI 素養]]——理解、批判評估並緩解 AI 偏誤與風險的能力——本身就是決定 AI 擴大或縮小差距的關鍵因素。[[research-methods-aied|研究]]顯示，AI 素養較高的教育工作者更能辨識並緩解偏誤的結果。因此，AI 時代的數位落差不僅是技術供給問題，而是關於正義與參與的問題：誰能取用 AI、誰能批判地使用它、以及誰從中受益。

文獻中有一條長期的脈絡，追溯這個概念本身如何從「取用」轉向**數位公平**，如今以四個向度界定——數位素養、可負擔性、對群體敏感的內容，以及基礎設施的可得性——並把消費級 AI 讀作落差的新一波，其有利於原本就有能力審查機器產出的使用者（[[mechanical-compliance-human-flourishing-ai-literacy-2026|Rose（2026）]]）。

**形塑 AI 時代落差的是人格，而不只是社經地位。** [[ai-divide-ses-personality-primary-education-2026|Wang 等人（2026）]]分析了荷蘭 **4,497 位 6 年級學生**的調查與國家登記資料，分離出兩條中介路徑——AI 使用與數位素養——把學生的背景與人格連結到[[learning-gains|學業表現]]。他們的關鍵發現重新框定了經典落差：**中介人格與表現之間關聯的是數位素養，而非 AI 使用強度**，並浮現一種新的數位技能落差，其驅動力更多來自**人格特質，而非社經地位**。社經地位對表現的優勢，獨立於 AI [[student-engagement|投入]]而運作。這使數位落差的「取用與社經地位」定框變得複雜，指向技能形成與性情支持，作為與裝置和工具取用並列的公平相關槓桿。

**落差還有一層[[metacognition|後設認知]]層。** 由於要生產性地運用 AI 需要[[prior-knowledge|先備知識]]與[[self-regulated-learning|自我調節]]，原本就具備這些能力的學生獲益最多，而最需要練習的學生反而把學習本身外包出去——這是一種「後設認知公平差距」，即使在取用相等的情況下也可能擴大成就落差（[[lodge-loble-cognitive-offloading-2026|Lodge 與 Loble（2026）]]）。

結構化的[[k-12|學校]] AI 教學是心理催化劑，卻不是認知平等化器：在 752 位香港[[secondary-education|初中]]學生中，為期一年的[[curriculum-design|課程]]縮小了信心與[[motivation|動機]]的差距，卻讓[[agency|高能動性]]與低能動性學習者之間客觀的 AI 素養差異維持不變（[[school-ai-education-readiness-gaps-agency-2026|Liang 等人（2026）]]）。
**落差也在機構層次運作。** [[adeniranye-ai-integration-nigerian-higher-education-2026|Adeniranye 等人（2026）]]顯示，在奈及利亞的高等教育體系中，AI 整合能力集中於歷史較久、位於西南地區的機構，並透過相互強化的網絡連結（國際合作 × 產業夥伴關係，r = 0.74）而累積——這意味機構層級的「弱勢者」（通常是較新的州立大學）在進入那些本可幫它們追上的網絡時，面臨結構性障礙。因此，數位不平等不僅在個別學習者之間被再生產，也在形塑誰能參與 AI 轉型知識經濟的[[governance|機構]]結構之間被再生產。

**落差已部分從取用轉移到機構能力。** [[campos-singleton-ai-diffusion-gaps-k12-2026|Campos 與 Singleton（2026）]]調查 1,254 位美國校長，發現到 2025 年教師的 AI 使用已近乎普及，達 90%，但支持卻落後：58% 表示沒有書面的 AI 政策，76% 表示沒有 AI 家教的授權。學校劣勢每增加一個標準差，整合分數就低 0.07–0.11 個標準差；在特許學校與私立學校則低 0.23–0.44。

**落差也有地理向度，而導師指導是其機制。** [[arc-hubs-k12-ai-robotics-rural-2026|Jacobson 等人（2026）]]記錄印第安納州 FIRST LEGO League 參與的復原不對稱：2020 年遠距賽季中，城市與鄉村參與都下降，但只有城市參與復原，鄉村參與在 2025–2026 年間仍維持在 2020 年後的水準附近。他們指名的機制是取得技術導師指導——具備足夠[[cs-education|程式設計]]與機器人知識、能創立並維持一支隊伍的人——而鄉村學校即使學生與教師有興趣，也可能缺乏這樣的人，這使它成為機器人與 AI 途徑的前提條件，而非其特色之一。他們的回應是把這種導師指導的擴散工程化。大學主樞紐培訓[[undergraduate-education|大學生]]並舉辦工作坊，成熟的學校方案成為次級樞紐、指導鄰近學校，而一項針對印第安納州 1,925 所公立學校的空間馬可夫模擬，在中等假設下預測 40 年後將有 992 個方案，相較於沒有 ARC 的 161 個，其中包含 341 個鄉村方案，對比 60 個。與上述機構網絡的結果並讀，模式是：落差透過*「誰能在哪裡提供專業知能」的結構*而持續，而刻意供給這類知能——而不是假設鄰近一所大學——才是政策槓桿。

**取用與知識論階層是兩個不同的問題。** [[beyond-the-algorithm-academic-developers-digital-mediators-2026|Sithole（2026）]]透過對南非兩所歷史上處於弱勢之機構的[[educational-development|教學專業發展人員]]所做的訪談，把兩者的區別刻劃得很清楚。數位不平等是分配性的——裝置、連線、預算、數位素養——原則上可透過重分配來回應，而**演算法殖民主義**是知識論性的，即使在全然取用的條件下仍然存在，因為它內在於系統所編碼的內容，以及它所中心的知識。研究參與者同時經歷兩者，被形容為「被要求在類比的地基上建造數位未來」：地基指涉落差的物質層面，而進口的未來則預先載入了設計它的那些脈絡的知識論假設。對公平工作而言，實務意涵是：弭平取用差距本身並不會鬆動這個階層——這兩種現象在不同層面運作，需要不同的回應。

**設計可以繞過裝置落差，而不必等它縮小。** [[rodrigues-aied-unplugged-numeracy-2026|Rodrigues 等人（2026）]]測試從不碰電腦的學生是否仍能獲得[[intelligent-tutoring|智慧型家教]]式的支持，採用一種他們稱為「AIED unplugged」的範式，由教師作為學習者與系統之間的中介。學生持續以紙筆作答，教師用手機拍下他們的解法，系統回傳個人化練習清單、[[automated-assessment|自動評分]]與針對錯誤的[[feedback|回饋]]。他們在巴西 19 個公立學校班級進行的群集準實驗，依其所述，是此類系統在真實教室（而非原型）中的首次準實驗評估，而應用程式在教師自己的手機上執行，處於那些學校典型的間歇性連線環境。因此，這個設計與上述策略不同：它不是先弭平裝置與頻寬的第一層落差、讓 AI 家教得以觸及任何人，也不是把提升第二層技能當作入場券，而是觸及 AI 從未直接互動的學生。然而同一項研究也顯示，這條路徑並未擺脫它所繞過的落差。相對於慣常做法的學習優勢可追溯至[[teacher-education|教師培訓]]，而非技術——培訓組與完整系統組的增益並無差異——而系統對學習的正向間接效果是透過*降低教師投入*而運作，工作量較重與增益較低相關。因此，繞過取用差距並未消解公平問題；它把關鍵限制重新定位到教師的能力與時間。
- **硬體限制可能正在消解，但取用差距並未縮小。** [[llmersion-local-first-language-learning-2026|Guo 等人（2026）]]主張，[[equity-in-ai-education|公平]]的[[language-learning|語言學習]]如今真正的關鍵限制是軟體而非硬體。完整的合成—辨識—翻譯堆疊可容於 4 GB 以內，社群測量顯示 3B 模型在 \$80 的單板電腦上每秒可達 4–9 個 token，而五年的每日練習約需 \$18 的電力，相較於雲端訂閱的 \$1,200 與每週家教輔導的 \$2,600。

- **模型壓縮是通往受限硬體的另一條路。** 一套以 416,343 筆資料微調的奈及利亞洋涇英語適性家教，在 8 位元下維持了語意結構與連貫性，而 4 位元與 5 位元版本則在教學品質僅有極小退化的情況下降低了推論延遲，並由母語者檢查文化可接受性，而非只靠指標（[[multilingual-adaptive-learning-nigeria-2026|Nwogo 等人，2026]]）。

- **虛擬供給不會自動免去設備帳單。** 一項針對 STEM 高等教育 11 項數位孿生研究的[[meta-analysis-systematic-review|系統性回顧]]發現，四項研究中的硬體成本為每個可運作工作站節點 \$2000-\$15,000，五項研究中的實體實物把取用上限壓在 1-3 位同時使用的學生，且納入的研究沒有一項做出投資報酬分析（[[caee-digital-twins-stem-education-systematic-review-2026|Pelayo-Gonzalez 等人（2026）]]）。該回顧把此入門成本[[benchmark|設為基準]]，對照成本從 \$30,000 到超過 \$150,000 的實體特性量測機台。

- **這道落差可能比網際網路當年的落差更淺。** 把各國 2025 年的生成式 AI 使用情形，對應到整體使用率相當的網路發展年份，在 35 個國家中可對應的 16 國裡，有 13 國的教育落差較小（[[watanabe-genai-education-gap-europe-2026|Watanabe（2026）]]）。
- **取用之中還有一層能力等級。** 自行支付每月 \$20 訂閱的講師，回報的錯誤比使用機構付費帳號的同事更多、功能也更受限，這是一種關於工具「能做什麼」而非「是否可及」的落差（[[negash-genai-lecturers-somaliland-2026|Negash（2026）]]）。
- 付費等級買到的是更好的答案，而不是不同的判決，而一個課程聊天伺服器可以共享這個差異。在某門哲學課程的多選題題組中，全程免費的 ChatGPT-3.5 得分為 C- 至 C+，而 ChatGPT-4 在三個學季中得分為 A- 至 A，在差距最小的學季也有 16.25 分的落差。由於一份公開的答案能服務所有選課學生，而只需一份訂閱，付費取用的落差限制的是學生獨力能產出什麼，而不是一個班級能提交什麼（[[summative-assessment|總結性評量]]）（[[wood-genai-online-summative-assessment-discord-2025|Wood，2025]]）。

[[kreutz-media-repertoires-2026|Kreutz（2026）]]把第三層重新框定為媒體組態結構的屬性：AI 落差是在與學習相關的媒體組態中，把生成式 AI 與教科書、專門來源及查證的社會支持結合起來的機會不均，而不只是取用或能力。


## 與相關概念的連結

數位落差是[[equity-in-ai-education|公平]]研究的核心關切，與[[ai-literacy|AI 素養]]（被定位為處理結構性障礙的核心機制）密切相關，也與[[ethics|倫理]]和[[bias-mitigation|偏誤緩解]]相關（因為演算法偏誤不成比例地影響邊緣化群體）。它連結到[[ai-education|教育中的 AI]]與[[higher-ed|高等教育]]，因為那是取用與能力差距顯現的場域，並與[[student-experience|學生經驗]]相關，因為它形塑誰能有意義地參與 AI 形塑的學習。鄉村與偏遠學校是這些差距疊加的一種場域；見[[rural-education|鄉村教育]]。

**離線模型現在是一項技術選項，而不只是政策願景。** [[offline-llm-math-tutors-low-resource-2026|Cervera（2026）]]在 MathDial-Bridge 上評估八個[[open-source|開放模型]]（11 億至 70 億參數、壓縮至 4 位元精度）作為離線數學家教，並以已解範例的檢索作為增強。這些量化模型能在沒有網路連線的情況下運行，而檢索層改變了它們的教學行為，不過評估對象是模擬的教學對話，而不是學生。這項區別對公平性主張很重要：硬體障礙顯然可以被克服，而對沒有連線的學生而言，學習效益仍未被測量。

## 對實務的意涵

**給講師**

- 把提示當作一種素養來教，而不是可有可無的技巧。低素養措辭與專家措辭之間 1 分的準確率差異本身很小，但同樣的機制會在學生嘗試的每一項任務上累積。
- 在指派任何工具之前，先檢查它的語言與連線假設。單一語言的英語音訊，無論裝置取用為何，都會排除雙語教室。
- 分辨你實際處理的是哪一條路徑。提高 AI 使用與提高數位素養是不同的介入，帶來不同的結果。

**給行政人員與開發者**

- 不要把裝置發放當成弭平落差。可測量的差距在於措辭技能、介面語言與連線，而這些都不是硬體能修好的。
- 公開工具所假設的基礎設施。把需求講清楚，能讓資源不足的場域在投入之前判斷是否合適。
- 把完整部署的成本算進去，而不是只算軟體授權。數位孿生的證據顯示，硬體帳單可以在虛擬化之後依然存在。

## 常見誤解

- **「取用工具就是那道落差。」** 取用是第一層，而文獻早已越過它。**措辭技能本身就是一種第二層落差**：在 MedQA 上，準確率隨提示精緻度從**低素養措辭的 82.4% 升至專家措辭的 83.4%**，這意味著兩個取用條件相同的學生，會因為其中一人懂得如何提問，而從同一個模型得到不同品質的結果。一個提示改寫層縮小了差距——落差存在於介面與使用者的流暢度，而不只在訂閱。
- **「只要能跑在瀏覽器裡，就是可用的。」** 大多數 LLM 講課工具假設**單一語言的英語音訊與可靠網路**，恰好排除了英語與家庭語言混用的教室。印度的 UDISE+ 資料顯示，學校網路取用率遠低於這項假設所要求的程度。建立在假定基礎設施上的工具，會無聲地排除需求最強的場域。
- **「數位素養與 AI 使用是同一個中介變項。」** 一項針對荷蘭 **4,497 位 6 年級學生**的研究，分離出**兩條不同的中介路徑**——AI 使用與數位素養——把背景與人格連結到學習增益。兩者不可互換，提升其中之一的介入不會自動提升另一項。
- **「[[simulation|模擬]]能消除成本障礙。」** 一項針對 STEM 高等教育 **11 項數位孿生研究**的系統性回顧發現，每套設備的硬體成本為 **\$2,000-\$15,000**。模擬實驗室可能重現它原本想避開的設備帳單，因此虛擬供給的成本論證必須被檢查，而不是被假設。
