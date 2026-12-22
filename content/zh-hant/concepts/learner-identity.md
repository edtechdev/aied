---
title: 學習者身分
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/learner-identity"
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "此頁面為英文頁面的機器翻譯，尚未經母語者審閱。"
type: concept
foundations: [agency, learner-identity]
discipline: [stem education]
audience: [learners]
confidence: high
connected_faqs: [how-ai-impacts-students]
connected_resources: [learncard]
level: [adult learning]
connected_concepts: [learners, agency, self-efficacy, motivation, self-determination-theory, student-experience, student-engagement, stem-education, situated-learning, critical-pedagogy, authentic-assessment, teacher-role, generative-ai, higher-ed, k-12]
connected_articles: [ting-ai-learning-ownership-purpose-2026, guarded-adoption-genai-higher-education-2026, t2i-competence-paradox-2026, shame-guilt-ai-regulation-computing-education, lodge-adaptive-capabilities-genai-future-2026, elsayed-pedagogical-symbiosis-posthuman-learner, ai-pedagogical-accompaniment-amico, zhan-boud-du-authentic-assessment-scoping-review-2025, paternalistic-filter-llm-history-education, laidlaw-genai-identity-crisis-faculty-2026, teaching-the-teachers-genai-tpk-review-2026, genai-professionalization-metaphors-2026, synthetic-position-self-authorship-2026, vibe-coding-design-diversity-2026, kim-solo-game-development-autoethnography-2026, cheung-science-identity-ai-chatbots-systematic-review-2026, darling-aduana-students-relational-identity-conceptualization-applications-2026, kong-developing-validating-artificial-intelligence-identity-2026]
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
---

*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **學習者身分** —— 學習者對自己是誰（以及自己正在成為誰）持續演變的理解，涵蓋學科、專業、創作與學術身分。在[[ai-education|教育中的 AI]]裡，[[generative-ai|生成式 AI]]同時從兩個方向壓向學習者身分：它既能*支持*身分形塑（[[scaffolding|鷹架]]出學科歸屬感與信心），也能*威脅*它（侵蝕自認的作者身分、能力感與真實的學習）。理解學習者身分，是設計出肯定而非磨蝕[[learners|學習者]]自我感的 AI 的核心。

## 值得思考的問題

- 回想一次你覺得某項技能或某件作品真正「屬於你」的經驗，對照另一種只是「透過你完成」的情況。差別在哪裡——作者身分、認可、能力？一個替你完成工作的工具，會如何重塑那種感覺？
- 一個常見的假設是：身分是學習者要嘛擁有、要嘛欠缺的固定特質。如果你改把學習者身分視為透過參與、認可與作者身分持續建構出來的東西，你的學習設計會有什麼改變？
- 一條「能力悖論」貫穿藝術與設計學生：AI 工具感覺容易又有用，但其使用卻威脅到學生從手工技藝中獲得的創作身分。你自己可曾被一項容易上手的工具挑戰過能力或身分？那份張力是什麼？
- 學生有時會隱藏或對自己的 AI 使用感到羞恥，這使他們的學術身分與誠實投入變得碎裂。要求人顯得是某種學習者的壓力，在什麼時候會逼人隱藏自己實際的學習方式，而什麼會讓揭露變得安全？
- AI 既能鷹架身分形塑，也能威脅它。如果你正在設計一個 AI [[pedagogical-agent|學習夥伴]]，你會加入哪些具體功能來保護學習者的作者身分與擁有感，同時仍提供支持？

## 引言

學習者身分關乎學習者在某個領域中如何理解自己是誰、以及自己正在成為誰——這是一個動機與發展性的構念，不同於[[self-efficacy|自我效能]]這類能力信念，後者回答的是較窄的問題：*我做得到嗎？*身分透過參與、認可與作者身分而形成：看見自己在某個領域中被映照出來，並且這份自我看法得到他人的肯認。AI 重新形塑了這三個條件，因為它改變了誰在做這件事、什麼才算自己的貢獻，以及學習者是否被認可為自己學習的作者（[[agency|能動性]]、[[metacognition|後設認知]]）。

成績既是一種關係，也是一個符號：學生透過成績來看待自己，因此，一場不動成績單的改革，也就原封不動地留下了那段關係（[[nieminen-grading-assessment-reform-2026|Nieminen 等人（2026）]]）。

身分也可能從機構這一側受到威脅，而完全不涉及「是誰寫了這份作業」的問題。在一項於英國某大學進行的十五人訪談研究中，受訪者把[[educational-policy-ai|含糊的 AI 規定]]描述為貶低了學位本身的價值：一張證明高分的紙，說不出持有人在過程中是否真的做了那些工作。作者把這種損失理解為文憑原本要賦予的身分，而不是程序上的委屈。「學位貶值」被編碼 7 次。這種威脅走的是認可而非作者身分：學習者的努力完好無損，但機構為這份主張背書的憑據卻變薄了——這與前述的能力悖論是不同的失敗（[[blommerde-efficiency-erosion-academic-identity-flourishing-2026|Blommerde 等人，2026]]）。

## 為何身分對教育中的 AI 很重要

身分是一個動機與發展性的構念，不同於（但關聯於）相關的能力與信念。[[self-efficacy|自我效能]]問的是*我做得到嗎？*，身分問的則是*我是誰——以及我正在成為誰？*它透過參與、認可與作者身分建構而成——透過看見自己在某個領域中被映照，並讓這份自我看法得到肯認。AI 重新形塑了身分形成的條件，因為它改變了*誰在做這件事*、*什麼算自己的貢獻*，以及*學習者是否覺得自己被認可為自己學習的作者*。這使身分成為第一階的設計考量，而不是邊緣的「軟性」因素。

- **作者身分與能力受到威脅。** 當 AI 產出文字、圖像或程式碼，學習者可能質疑成果是否真的「屬於自己」——這是對身分中作者身分面向的挑戰。**[[t2i-competence-paradox-2026|Liu 等人（2026）]]**記錄了藝術與設計學生使用文字轉圖像生成式 AI 時的*能力悖論*：工具感覺容易又有用，但其使用同時威脅到學生從手工技藝與作者身分中獲得的**創作身分**，在便利與自我價值之間形成真實的張力。

這屬於另一種作者身分處境，而不只是對作者身分的威脅：當自我形塑的對話習慣性地被交給對話模型，作者主張，整合性的作者工作是被*委外*了，而不是尚未發展或不存在——一個聲音濃密卻無人署名的自我，而他們認為既有的構念沒有可以安置它的位置（[[synthetic-position-self-authorship-2026|Du 等人（2026）]]）。
- **羞恥與隱藏的使用。** **[[shame-guilt-ai-regulation-computing-education|Lin 等人]]**指出，資訊工程學生在 AI 使用上會經驗到羞恥與罪惡感，而這些感受扮演社會調節器的角色，驅動*隱藏*與選擇性揭露——這些行為會使學術身分碎裂，並侵蝕對學習的誠實投入。
- **身分是 AI 可以鷹架的東西。** AI 未必只會威脅身分。**[[ai-pedagogical-accompaniment-amico|Benedetti（2026）]]**主張，可問責、以關係為導向的[[pedagogy|教學]]陪伴，能透過提供透明、有界線的支持來支持學習者的 **STEM 身分**發展，並為學習者保留擁有自己軌跡的空間。

## 研究中的身分

- **創作身分：** **[[t2i-competence-paradox-2026|文字轉圖像的能力悖論]]**捕捉了易用性如何侵蝕藝術與設計學生以工藝為基礎的身分。
- **科學身分具領域特定性——而工具本身也能成為認可者。** 一項涵蓋 19 項 AI [[conversational-ai|聊天機器人]]應用於[[science-education|科學教育]]之實證研究的[[meta-analysis-systematic-review|系統性回顧]]發現，多數設計以學生對科學的興趣為目標，而該領域精煉後的科學身分模型另外加入學科的認識論情意、科學實踐中的能力，以及被同儕與聊天機器人認可為「科學人」這一項。沒有任何受回顧的研究訓練聊天機器人以這種方式辨識學生，儘管認可正是使工具成為身分形塑參與者、而不只是內容來源的成分（[[cheung-science-identity-ai-chatbots-systematic-review-2026|Cheung，2026]]）。
- **感受到的作者身分可以與實際原創性脫鉤。** 使用 AI 架設網站的設計學生把自己的作者身分評得很高（67/100，滿意度 6.4/7，自評品質 6.1/7），但這些評分沒有對應到任何可測量的東西：他們的設計比沒有 AI 時更同質，而感受到的作者身分與測得的原創性相關僅 r ≤ +0.13（[[vibe-coding-design-diversity-2026|Boussioux 等人，2026]]）。
- **專業身分：** 多項研究處理 AI 對**專業身分**的影響——例如 **[[lodge-adaptive-capabilities-genai-future-2026|Lodge 等人（2026）]]**主張，畢業生需要*調適能力*（[[ai-literacy|AI 素養]]、[[distributed-cognition|分散式認知]]、[[metacognition|後設認知]]），正是為了在 AI 整合的未來維持可行的專業身分，而不是被自己的工具所定義——或因工具而被排除在外。對生成式 AI 的判斷會依時間脈絡分裂，正如它也會依作者身分分裂：受訪者認為 AI 用於學習並不恰當，用於未來的專業工作卻正當或屬預期——「當學生時我必須學習，當專業人士時我必須產出」（[[sun-governing-genai-policy-cross-national-2026|Sun 等人（2026）]]）。
- **後人類與混合身分：** **[[elsayed-pedagogical-symbiosis-posthuman-learner|Elsayed（2026）]]**理論化**後人類學習者**，其認知確實是混合的，並分散於[[biology-education|生物]]系統與人工系統之間——這是對認知 AI 時代身分形塑本身的重新框定。
- **學生身分與學術身分：** **[[zhan-boud-du-authentic-assessment-scoping-review-2025|真實性評量]]**的[[research-methods-aied|研究]]與身分相關，因為要求真實、個人化表現的[[assessment|評量]]任務，能幫助學生把自己看成有能力的實作者；**[[paternalistic-filter-llm-history-education|歷史教育研究]]**則顯示家長式的 AI 使用如何形塑學生在建構自己作為學科探究者身分時的方式。
- **學生如何框定工具，形塑了他們正在成為的專業者。** 只把生成式 AI 描述為社會情緒夥伴的學生，其對專業學習的[[reflection|反思]]比那些同時把它框定為技術、學習材料或結構的學生更不細緻（[[genai-professionalization-metaphors-2026|Bohmer 等人，2026]]）。

- **審慎採用：把選擇性的 AI 使用當成身分保護。** [[guarded-adoption-genai-higher-education-2026|Zagami（2026）]]調查澳洲某大學的 484 名學生，發現成就較高的學生回報*較低*的主動[[generative-ai|生成式 AI]]投入、對 AI 較低的正面情感、較低的[[self-report-measures|自評學習]]影響，以及較低的 AI 相關疏離，其中關聯最強的是自評學習影響 rho = -0.395、正面情感 rho = -0.359。他們的開放式回答描述的使用是選擇性的（釐清、摘要、工作流程支援）、經過查核的，並且從屬於自己的判斷；題項層級的結果也顯示，他們更同意依賴 AI 會妨礙[[critical-thinking|批判性思考]]與獨立的[[problem-solving|問題解決]]。作者把這讀成身分工作：對那些把自己看成成功學習者的自我理解建立在自身努力與判斷上的學生而言，為 AI 使用劃界，是在保衛身分所依賴的[[agency|認知能動性]]——這也意味著這個模式既不是科技恐懼，也不是低度投入。
- **宣稱的目的不一定能支配一項 AI 決定。** [[ting-ai-learning-ownership-purpose-2026|Ting 等人（2026）]]訪談 14 名[[undergraduate-education|大學生]]，並逐份編碼學生的[[self-determination-theory|目的]]——一種對自身之外有所貢獻、對個人有意義的意向——與其 AI 選擇之間的關係。只有部分人建立了連結：一位拒絕 AI，因為其環境與人力成本與她的目的相衝突；三位讓未來的專業身分形塑選擇（「這對有一天將走上社會的那個心理師的我有所貢獻」）。其他同樣有清楚目的感的人並未建立這種連結，把目的與 AI 描述成「有點是分開的」，因此，擁有一個要保護的身分，並不等於會去動用它。該論文也區分了學生讓作品保留為己有的理由——技能發展、[[evaluative-judgment|擁有感與自豪]]、道德上的反對——這些理由透過不同機制而來，不應被併成單一動機。

- **能力可以先於歸屬感出現。** 一項為期 73 天的自我民族誌顯示，一位生物資訊教育者在陌生領域中打造遊戲時，[[generative-ai|生成式 AI]]提供了能力，卻沒有提供身分：歸屬感來自實踐社群的參與與反覆的意義建構，而取得它以人類的步調進行（[[kim-solo-game-development-autoethnography-2026|Kim，2026]]）。
- 拒絕也是身分工作：在五位有色人種的[[secondary-education|中學]]學徒中，不使用 AI 是為了宣示控制、遵循機構規定，或表達認知價值，而中性的 AI 回應則產生一種「文化扁平」，使他們的經驗不被看見（[[gyekye-selves-apprenticeship-2026|Gyekye，2026]]）。

## 與學習者能動性的關係

學習者能動性與學習者身分是密切相關但不同的構念，兩者很容易被混為一談——而兩者都是 AI 如何影響學習的核心。

- **能動性關乎*做*；身分關乎*是*。** [[agency|學習者能動性]]關乎有意圖地行動、做出選擇，並*在當下*對自己的學習行使控制的能力——一種情境化、互動性且可變的能力。學習者身分關乎學習者*是*誰與*正在成為*誰——一種較持久、敘事性且發展性的自我感。能動性問「我有能力主導這件事嗎？」，身分則問「這就是我嗎／我想成為這樣的人嗎？」
- **兩者在因果上交纏。** 能動性既是身分的*來源*，也是身分的*結果*。實踐能動性——選擇、創作、堅持——正是學習者開始把自己看成能動者的方式（身分有一部分是內化的能動性）。反過來說，穩定的學科或專業身分，提供了在困難中支撐能動性的動機與自我價值。身分是反覆能動行動累積而成的產物；能動性則是持續建構身分的實踐。
- **AI 透過不同機制威脅兩者。** AI 可以透過引誘[[cognitive-offloading|過度依賴]]與被動接受來侵蝕**能動性**——學習者不再主導自己的推理。AI 可以透過侵蝕作者身分與能力來侵蝕**身分**——當 AI 產出作品，學習者可能不再覺得成果「屬於自己」，或覺得自己屬於這個領域。[[t2i-competence-paradox-2026|能力悖論]]是身分威脅；[[jin-emergent-learner-agency-implicit-hai-2026|AI 對認知勞動的隱性重分配]]主要是能動性威脅，儘管它會隨時間疊加成身分問題。
- **同時保住兩者才是設計目標。** 支持能動性意味著保留學習者的控制與選擇（例如有界線的[[desirable-difficulties|摩擦]]、[[human-in-the-loop-ai|人在迴路中]]的監督）。支持身分意味著保護作者身分與認可（例如[[authentic-assessment|真實性評量]]、透明地標示 AI 與人類各自的貢獻）。一個保住能動性卻保不住作者身分的設計，保住了控制卻沒保住自我感——反之亦然。

簡言之：**培養能動性，讓學習者得以行動；維繫身分，讓他們在行動時知道自己是誰。**健康的 AI 支持學習會同時照料兩者。

## 與教師身分的關係

學習者身分是教師身分的**學生端**對應物。教師身分——教育者持續演變的專業自我理解——記錄在[[teacher-role|教師角色]]頁面上，其中[[laidlaw-genai-identity-crisis-faculty-2026|Laidlaw（2026）]]把生成式 AI 框定為教師的*身分危機*，而不只是技能落差，[[teaching-the-teachers-genai-tpk-review-2026|以 TPK 為基礎的教師培訓]]則把身分視為專業準備的一部分。兩者是相互的：經歷身分斷裂的教師，較無力支持學生的身分發展，因此健康的 AI 整合系統必須同時照料兩者。

## 與相關概念的連結

學習者身分連結到[[agency|能動性]]（身分透過能動的作者實踐而體現）、[[self-efficacy|自我效能]]（支撐身分的能力信念）、[[motivation|動機]]與[[self-determination-theory|自我決定論]]（身分形塑滿足了自主與能力的需求）、[[student-experience|學生經驗]]與[[student-engagement|學生投入]]，以及[[stem-education|STEM 教育]]（學科身分在其中既是關鍵成果，也是持續就讀的預測因子）。它也受[[situated-learning|情境學習]]與[[critical-pedagogy|批判教育學]]形塑（身分作為參與，也作為充滿權力關係的協商），並連結到[[authentic-assessment|真實性評量]]（讓學習者得以實際表現、從而主張某種身分的任務）。它在[[higher-ed|高等教育]]與[[k-12]]的相關性，橫跨學校教育與專業準備。有兩個構念與它最接近：[[belonging|歸屬感]]，即學生是否算得上其所提供之身分的那個社群的一員；以及[[mindset|心態]]，即身分所依賴的能力是否被視為可發展的。

## 對實務的意涵

- 教師可以要求學生解釋一件成品背後的選擇，因為使用 AI 的設計學生雖然對自己的作者身分評價很高，產出卻變得更相似。
- 教師可以在每份作業上明確說明 AI 的界線，並點名它保護的是什麼，因為含糊的規定讓學生把學位本身描述為貶值了。
- 教師可以要求學生說出工具在任務中扮演什麼角色，因為把它框定為不只是夥伴的學生，對自己專業學習的反思更深入。
- 教師發展人員可以為教師挪出空間，檢視生成式工具如何改變他們自身的學科作者身分，因為身分未定的教師較無法支持學生的身分。
- 學程主任可以安排在社群面前展示作品的認可活動，因為身分透過參與與被記名的貢獻而形成，程度不下於透過內容表徵。
- 教師可以邀請學生把一項 AI 決定連結到他們所抱持的更大目的，因為許多學生除非被問，會把那兩項承諾分開。

## 常見誤解

**「學習者身分是課程可以遷就的固定特質。」** 更好的處理方式，是把它看成**透過參與、認可與作者身分持續建構**的東西。這個轉向把設計問題從「配合既有的身分」改成「形塑課程所能提供的身分」——而一個替人完成作品的 AI，等於移除了三項成分之一，因為作者身分正是身分主張的起點。

**「身分議題屬於來自弱勢群體的學生。」** 每一位學習者的身分，都取決於其參與是否被認可，這使它成為一般的設計條件，而不是特殊的補救措施。把它框定為針對特定對象的關懷，正是它被一再延後的原因。

**「AI 協助降低了門檻，因此擴大了參與。」** 它可能降低產出作品的門檻，同時卻收窄了主張作者身分的門檻。一位交出流暢成品、卻不是自己寫出來的學生，得到了成果的取用權，卻被剝奪了建構其背後身分的認可。

**「承認學習者的身分，是內容代表性的問題。」** 代表性很重要，但認可是在實踐中體現的：誰的提問被採納、誰的貢獻被記在帳上、誰被當成有能力的人。一份[[curriculum-design|課程]]可以具備代表性，卻仍然扣住身分形塑所需的認可。
