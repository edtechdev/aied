---
title: AI 使用的社會規範
created: "2026-12-09T04:28:17-05:00"
updated: "2026-12-19T13:30:44-05:00"
translation_of: "concepts/social-norms-ai-use"
source_updated: "2026-12-15T20:30:00-05:00"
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
connected_faqs: [course-ai-policy, reduce-ai-cheating, should-we-use-ai-detectors]
type: concept
foundations: [framing-ai-use-for-students, learner-identity]
pedagogy: [collaborative-learning, motivation, help-seeking]
technology: [generative-ai]
assessment: [peer-assessment, group-work, ai-detection, remote-proctoring, assessment, academic-integrity]
ethics: [ai-use-disclosure, trust, equity-in-ai-education, privacy, ai-misuse-learning-harm]
audience: [instructors, administrators]
level: [higher ed]
confidence: medium
connected_concepts: [academic-integrity, ai-use-disclosure, framing-ai-use-for-students, reducing-ai-misuse, learner-identity, ai-detection, remote-proctoring, trust, equity-in-ai-education, help-seeking, group-work, student-experience, anxiety-and-stress, governance, ethics]
connected_articles: [agarwal-ethical-values-norms-aied-2026, chen-zou-genai-group-assessment-agency-2026, chirikov-regulate-ai-syllabi-2026, harerimana-remote-proctoring-nursing-scoping-2026, mohamed-temimi-assessment-imperfect-information-disclosure-2026, qu-wang-disclose-or-not-genai-2026, reddit-genai-education-discourse-analysis-2026, shame-guilt-ai-regulation-computing-education, shehata-exploring-social-sciences-humanities-student-2026, sobo-cheating-competing-ai-marketing-literacy-2025, student-perception-ai-use-collaboration, teichmann-detecting-undetectable-misconduct-2026, vassallo-ai-guilt-complex-faculty-2026, wang-hou-genai-dependency-sociotechnical-2026]
---
*此頁面為英文頁面的機器翻譯，尚未經母語者審閱。*

> **AI 使用的社會規範** —— 決定[[learners|學習者]]與[[teacher-role|講師]]何時可以使用生成式 AI、能以多開放的程度承認使用，以及在實務上（而非政策文本上）什麼算作 [[academic-integrity|作弊]] 的非正式、在地執行的規則。研究在「規範」這個主題上著墨甚少，在產生規範的機制上卻著墨甚多。學習者無法可靠地推斷彼此的 AI 使用：在兩波調查中，觀察者的估計與對方 [[self-report-measures|自陳]] 的使用型態之間的中位相關皆為 r = .73，而對 AI 使用*類型*的等級準確度在第二波為 r = .34。[[shame-guilt-ai-regulation-computing-education|羞恥與愧疚調節的是可見性，而不是使用]]，產生的是隱藏與選擇性揭露，而非行為改變。學科規範差異極大：在 31,000 門課程中，AI 整合式作業出現在 27% 的商業課程大綱與 5% 的人文課程大綱。而正式的 [[ethics|倫理]] 文獻傳達到終端使用者手上的規範最少、也最不可行，這意味著受課堂規範約束的人，大多缺席於討論這些規範的文件。

## 值得思考的問題

- 如果學生無法分辨誰在使用 AI，這些非正式規則實際上依據的是什麼？
- 當機構沒有政策，或政策與講師在課堂上所說的話相互矛盾時，AI 規範從何而來？
- 為什麼一位從未使用過 AI 的學生，對 AI 的愧疚感會高於一位每週使用的學生？
- 羞恥達成了哪些政策無法達成的事，而代價又是什麼——特別是對[[help-seeking|尋求協助]]而言？
- 監控改變的是行為，還是只改變行為的可見程度？
- 在小組作業中，誰的規範占上風，又是誰承擔了小組共同 AI 習慣的成本？
- 學生是否應該參與撰寫那些約束他們的規範？

## 引言

對[[ai-education|教育中的 AI]] 的正式[[regulation|法規]]以[[educational-policy-ai|政策]]的形式到來：可接受使用聲明、課程大綱條款、[[ai-detection|偵測]]程序、[[remote-proctoring|監考]]系統、榮譽守則。然而，學生實際經驗到的一切，都位於這一層之下。一位從不提自己使用 ChatGPT 的同學、一位說著「我不在乎你怎麼寫」卻隨即在課程大綱中禁用它的講師、一個已悄悄就「什麼算公平」達成共識的讀書小組、一個所有人都假定評分曲線早已位移的系所。這些都是規範：關於可接受行為的共享期待，透過贊同、不贊同與被看見的風險來執行。

證據基礎對這一層有許多話可說。值得仔細區分，因為「隱藏[[curriculum-design|課程]]」常被寬鬆地用來指任何非官方的事物。這裡的主題更窄：關於 AI 使用的實際運作規則、它們如何形成、如何被執行，以及它們與成文規則之間的連結有多薄弱。幾乎沒有研究直接測量規範，這本身就是一項發現。研究擁有的是關於機制的反覆證據：推斷、揭露、情緒，以及形塑任何在地規範可能樣貌的學科差異。

## 學生對彼此的認知

規範需要關於他人行為的資訊，而那種資訊比多數講師所假定的更差。[[student-perception-ai-use-collaboration|一項以學生配對為對象的研究]]追蹤學習者在配對程式設計課程中判斷夥伴 AI 使用的準確度。對照每位夥伴自陳的使用型態，兩波調查的中位相關皆為 r = .73，高到足以讓人感覺像是知識，也低到使許多個別估計出錯。對 AI 使用類型的等級準確度在第二波為 r = .34，且有 25% 的團隊隨著時間推移，對隊友的判斷變得更差。

有兩個細節對規範很重要。第一，錯位並未隨著反覆的面對面合作而縮小。熟悉並未帶來準確，這削弱了「規範會隨著團體彼此熟悉而穩定」的假定。第二，作者提出的解方是結構性的，而非態度性的：共享的提示歷程、AI 使用註記，或同儕可見的 AI 輔助作品紀錄。讓 AI 使用可見，與讓學生對它更誠實或更敏銳，是不同的計畫，而只有前者有證據支持。

## 可見性、羞恥與選擇性揭露

如果同儕無法準確看見 AI 使用，那麼圍繞它發展出的規則，便主要透過社會風險來執行。[[shame-guilt-ai-regulation-computing-education|一項與 19 位資訊科系學生的訪談研究]]檢視羞恥與愧疚作為社會調節機制，發現它們調節的是揭露，而非使用。學生描述了隱藏行為與選擇性揭露，並表示他們會羞辱自己、同儕與師長。重要的負面結果是：這些情緒與持續的 AI 使用並存，產生的是[[agency|能動性]]降低與道德張力的循環，而不是促使任何人停止[[prompt-engineering|提示]]。

那個模式把規範從「用或不用」重新定位到「承認或不承認」。一間教室可以在紙面上有強烈的反 AI 規範、在實務上有廣泛的使用，而兩者之間存在著沉默的均衡，且沒有人對規則內容感到困惑。它也預示了成本落在何處：落在最沒有能力管理社會風險的學習者身上，以及落在[[equity-in-ai-education|其可見使用會帶來不同後果的學習者]]身上。

答案不需要揭露，而圍繞張貼答案形成的規範，也不是關於承認使用。當一個班級在聊天伺服器中匿名聚集、邊做邊貼出答案時，Wood 主張一兩位參與者就足以決定一個班級的上限，因為轉移的是成品，而不是習慣。與同時修課的學生分享答案是 Costley（2019）受訪者作弊「最常見的方式」，且「沒想太多」就做了，而 Malik 等人（2023）報告，他們訪談的學生中有 63.1% 「大多數時候」與朋友分享考試答案（[[wood-genai-online-summative-assessment-discord-2025|Wood，2025]]）。

同一種情緒在講師這一側可以被測量。[[vassallo-ai-guilt-complex-faculty-2026|一項針對教師的調查]]使用四題的 AI 愧疚指數（Cronbach's alpha = 0.88），發現預期性愧疚超過實際經歷的懊悔：指數平均分為 2.39（SD = 1.01），其中 22.9% 的參與者高於中點。非 AI 使用者報告的愧疚*更高*（M = 3.25，SD = 1.04，n = 8），高於使用者（n = 101，M = 2.32，SD = 0.97），t(8.39) = 2.00，p = .078，而懊悔題項更明顯地區隔了兩組，t(7.79) = 2.44，p = .041。叢集分析產生四種剖面：自在採用者（26.6%）、愧疚的非使用者（29.4%）、謹慎使用者（28.4%）與道德困擾的迴避者（15.6%），其差異在愧疚上獲得確認，F(3, 105) = 22.13，p < .001，eta-squared = 0.39。

一種讓未曾行動的人也感到愧疚的規範，是透過預期在發揮作用。那是真實的調節機制，而任何只看教師與學生做了什麼的政策稽核，都看不見它。

一項針對 409 位[[undergraduate-education|大學部學生]]的調查，把同樣的機制放進迴歸模型：感知到的同儕揭露與對講師的自在程度，是學生自身揭露最強的預測因子，領先道德脫離（[[qu-wang-disclose-or-not-genai-2026|Qu 與 Wang（2026）]]）。學生視為規範的東西，就是他們相信同儕會做的事，而前述知覺研究顯示，這種印象在系統性上是粗略的。依此證據，揭露是對一個被相信的規範的回應，而不是對成文規則或個人倫理標準的回應。

## 在地規則手冊：學科與課堂

規範是局部的，而關於「多局部」的證據異常具體。[[chirikov-regulate-ai-syllabi-2026|一項對 31,000 份課程大綱的分析]]發現，AI 整合式作業的比率從商業的 27% 到人文的 5%。這個範圍不是政策遵循的落差；它反映的是關於這份作業是什麼、什麼實務值得投入，以及一個學位應該認證哪些技能的不同學科判斷。作者的建議由此而來：在[[governance|學科規範]]之內賦予講師自主權，而不是發布一體適用的命令，因為那樣的命令必須為一個不存在的平均值而寫。

課堂層次也可能在同一門課中與文件層次矛盾。[[sobo-cheating-competing-ai-marketing-literacy-2025|與行銷系學生的訪談]]發現，同儕規範與「跟上」推動了採用，口碑被描述為 AI 最大的宣傳，並由落後的恐懼所支撐。同一研究記錄了一個講師會認出的矛盾：有些課要求使用 AI，課程大綱卻禁止；而講師在課堂上的鼓勵，並不總是延續到成文政策中。當兩者不一致，學生會把口頭規範當作實際運作的規則，並把課程大綱當作必須管理的責任風險。

[[group-work|小組作業]]是非正式規範發揮最大作用的地方，因為被評分的單位是集體的。[[chen-zou-genai-group-assessment-agency-2026|一項針對 52 位師培生的研究]]橫跨 15 個焦點團體，辨識出不同的模式，而不是一條從熱情到迴避的直線，各組在缺乏共享規則的情況下，協商什麼算合法的協助。任何看過一個小組悄悄就某位成員的 AI 使用達成共識的學生，都見證了一項規範在當下被寫成，沒有政策流程，通常也沒有紀錄。

## 正式倫理，生活化的規範

關於 AI 倫理的專業文獻，與它理應觸及的課堂規範正在漂離，而這個落差已有文獻記錄。[[agarwal-ethical-values-norms-aied-2026|一項關於倫理價值與規範的系統性回顧]]從 15 篇文章中擷取規範，並將其對應到 Smuha（2022）的四組[[stakeholders|利害關係人]]。開發者獲得的規範最多，其次是教育機構與監管者。終端使用者獲得的規範最少、也最不可行，沒有任何規範直接就非歧視、資料治理或教育適切性對學生說話，而學生的聲音在這些材料中基本缺席。

結果是一個為建置與採購 AI 的人指定義務，卻讓在課堂中與 AI 共存的人自行摸索規則的文獻。這是一個合理的解釋，說明為什麼學生所描述的規範（正如羞恥與愧疚研究所示）經常是關於可見性與名聲，而不是關於倫理文件所命名的價值。這兩個系統調節的是不同的事物。

## 為什麼監控無法確立規範

當機構試圖以正式監控取代非正式規範時，證據一致且不光彩。一項橫跨 105 門課程、1,760 位學生的四波研究發現，線上監考顯著提高了[[anxiety-and-stress|考試焦慮]]，卻對作弊的誘惑沒有影響。它也沒有改變感知到的難度或考試表現。焦慮成本集中在原本就處於弱勢的學生身上，包括家庭環境較弱與技術較不可靠者。

另外兩項研究解釋了為什麼監控是設定規範的拙劣工具。[[harerimana-remote-proctoring-nursing-scoping-2026|一項關於遠距監考的範疇回顧]]發現，監控被廣泛認為能嚇阻不端行為，然而南非的講師報告在積極監控下仍持續出現不誠實，Khalil 等人（2022）稱此為「地下倫理」，而頻繁的輕微警示產生了偽陽性與教師的審查工作。監控透過對被偵測的恐懼換取順從，而不是透過對共享標準的承諾。[[mohamed-temimi-assessment-imperfect-information-disclosure-2026|一個在資訊不完美下的評量模型]]把機制說得更清楚：嚇阻取決於偵測器區辨隱藏使用與正當作業的能力，而不是其捕獲率，而當偽陽性上升得比真陽性快時，學生會脫離這個系統，而不是順從它。其進一步的結果才直接關係到規範：監控降低了隱藏使用的吸引力，卻沒有提高[[ai-use-disclosure|揭露]]。學生只有在回報比隱匿更安全或更有價值時，才會走向開放，而一項禁令可能使隱匿比順從更具吸引力。

[[teichmann-detecting-undetectable-misconduct-2026|程序正義的論證]]得出結論：由於熟練或輕度編輯的 AI 使用在一般情況下無法被偵測，建立在偵測之上的不端程序會產生不公平卻沒有效果，而答案是更好的[[assessment|評量]]，不是更好的監控。

這種替代的代價，顯現在教師與學生實際交談的地方。在來自 26 個教育 subreddit 的 253,222 筆 AI 相關紀錄中，所有教師—學生討論串有三分之一是偵測或執行爭議，其中 68.4% 由學生開啟，而負面情緒預測了互動（ρ = −0.72）——對抗性衝突，而非審議，是關於[[generative-ai|GenAI]] 的跨角色接觸中數量最大的形式（[[reddit-genai-education-discourse-analysis-2026|Yüce 等人（2026）]]）。

## 對實務的意涵
- **讓使用可見，而不是推斷它。** 學生無法準確判斷彼此，而反覆[[collaborative-learning|合作]]也無法修正這點。輕量的 AI 輔助作品共享紀錄、註記或提示歷程，能給一個小組可供推理的事實。
- **預期口頭規範會勝過成文規範。** 如果課堂上所說的與課程大綱矛盾，學生會遵循課堂。兩者對齊比更嚴格的條款更有價值。
- **把揭露當成設計問題，而不是德行問題。** 當回報比隱匿更安全或更有價值時，揭露才可能發生。這意味著讓已揭露的使用在評量本身中可辨讀，而不是把誠實當成人格特質來要求。
- **尊重學科差異。** 系所之間 27% 到 5% 的差距不是該被抹平的標準不一致，而是關於學位認證什麼的不同判斷。全校性的命令往往是為一個不存在的學科而寫。
- **不要動用監控來設定規範。** 在現有最強的研究中，監考提高了焦慮卻未改變作弊的誘惑，並把這項成本集中在最弱勢的學生身上。
- **追問誰被遺漏在規範之外。** 倫理文獻幾乎不賦予學生義務，也甚少考慮他們的判斷，而課堂賦予他們大量義務，並以社會方式執行。縮小這個落差是課程問題，不是遵循問題。

## 常見誤解

**「學生知道自己同儕使用多少 AI。」** 他們高估了自己對此的知識。觀察者的估計與對方自陳使用型態之間的中位相關為 **兩波皆為 r = .73**，而對 AI 使用*類型*的等級準確度只有 **r = .34**。學生能大致判斷多少，卻無法判斷是哪一種——這意味著規範圍繞著一個系統性粗略的印象形成。

**「發布政策就建立了規範。」** 在地規則手冊是在實務中寫成的，不是在政策文本中，而領域差異極大：AI 整合式作業出現在 **31,000 門課程**中的 **27% 商業課程大綱與 5% [[humanities-education|人文]]課程大綱**。學生實際運作的規範是自己學科的規範，全校性文件無法推翻它。

**「羞恥與愧疚會抑制 AI 使用。」** 它們調節的是可見性，而非使用：[[shame-guilt-ai-regulation-computing-education|羞恥與愧疚調節可見性]]，產生隱藏與選擇性揭露，而非行為改變。羞辱性規範可觀察到的效果是更不誠實的回報，而不是更少的使用。

**「監控會透過讓使用可見來確立規範。」** 讓行為可見並不能解決規範應該是什麼；它改變的是人們願意揭露什麼。已測得的模式本就是選擇性揭露，因此套用於其上的監控體制，測量的是隱匿，而不是行為。

**「規範是非正式的，所以機構無法觸及。」** 它們是局部執行、局部可改變的，這使它們比政策更容易處理：課程團隊的明確實務正是一項槓桿，因為那正是實際運作規則被設定的地方。
