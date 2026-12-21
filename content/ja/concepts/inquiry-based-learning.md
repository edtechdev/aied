---
title: 探究学習
created: "2026-10-10T22:38:10-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [critical-thinking]
pedagogy: [active-learning, inquiry-based-learning, metacognition, problem-based-learning, scaffolding, self-regulated-learning]
technology: [generative-ai]
discipline: [stem education]
confidence: high
translation_of: concepts/inquiry-based-learning
source_updated: "2026-12-16T03:20:22-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
connected_concepts: [problem-based-learning, project-based-learning, active-learning, critical-thinking, metacognition, self-regulated-learning, scaffolding, cognitive-offloading, generative-ai, llm, stem-education, collaborative-learning, higher-ed, k-12, productive-failure]
connected_articles: [jiang-chatgpt-inquiry-steam-review-2026, dai-chatbots-problem-posing-primary-2026, luo-ibl-patterns-llm-bloom-2026, mujib-ai-ibl-creative-math-2026, zhao-genai-higher-order-thinking-meta-2026, niri-steam-ai-literacy-review-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, lukesova-clue-before-correction-2026, ai-supported-inquiry-photosynthesis-respiration-2026, ai-information-extraction-undergraduate-thesis-2026, ai-assisted-inquiry-ssi-climate, geoscience-field-learning-genai-2026, facilitator-vs-ai-mediated-pbl-pharmacology-2026, yahya-generative-ai-inquiry-based-learning-review-2026, chang-harnessing-generative-facilitate-epistemic-understanding-2026]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **探究学習(IBL)**とは、学生が問いを立て、自立的に探究し、探究・省察・修正のサイクルを通じて知識を構築することで理解を深める、学習者中心の[[pedagogy|教授法と教授戦略]]です。そこで教える者は講義するのではなく[[scaffolding|足場かけ]]をします。AIの時代に、IBLの問い駆動で探究中心の構造は焦点となっています。[[generative-ai|生成AI]]や[[llm|大規模言語モデル（LLM）]]ツールは、問いかけと調査を支える双方向的な「共に探究する者」として働きうるからです——ただし、探究の認知的作業を保つのではなく迂回させないよう設計される場合に限ります。

## 検討すべき問い

- 探究学習は学生駆動の問いと探究の過程そのものを中心に据えます。自分自身の問いによって導かれる学びは、誰か他の人の問いによって導かれる学びとどう違うのでしょうか。
- 本ページは、AIがあなたの探究を支える「共に探究する者」なのか、認知的作業を迂回する代替物なのかと問います。AIを使って問いを探るとき、探究しているのは誰でしょうか。
- AIに支えられた探究に関する証拠は入り混じっています。ある研究では創造的な成果と態度は改善したが批判的な[[problem-solving|問題解決]]は改善せず、別の研究では概念的な理解は深まったが[[ai-literacy|AIリテラシー]]は向上しませんでした。AIだけが発達させられるものとそうでないものについて、それは何を示唆しているでしょうか。
- AIの出力を権威あるものとして扱うことが過度の依存と表面的な結論のリスクを伴むなら、探究のサイクルの一部として、AIが生成した答えを学生にどう評価するよう教えるでしょうか。
- 本ページは探究を生産的な失敗——[[learners|学習者]]が指導の前に探究し、苦闘それ自体が学びの準備になること——につなげます。答えを差し控え、複数回の試みを促すAIは、どうすればその苦闘を取り除くのではなく支えられるでしょうか。
- AIが問いを立てる摩擦を下げるとき、促進者の役割は何でしょうか。学生が即座に答えを得られるなら、教える者は今、以前には必要なかった何を足場かけする必要があるでしょうか。

## はじめに

探究学習は、学生駆動の問いと探究の過程そのものを中心に据え、典型的には段階(方向づけ→概念化→調査→討議→結論)を通じて進みます。それは、[[problem-based-learning|問題基盤学習]]と[[project-based-learning|プロジェクト基盤学習]]がその中に位置づけられることの多い、より広い家族です。IBLは*問いかけと発見の過程*を重視し、PBLは非構造的な*問題*を、そしてプロジェクト基盤学習は有形の*成果物*を重視します。

## 探究学習がナレッジベースにどう現れるか

**共に探究する者としてのAI。** STEAMにおける探究学習のためのChatGPTに関する[[meta-analysis-systematic-review|システマティックレビュー]]([[jiang-chatgpt-inquiry-steam-review-2026|Jiang, 2026]]、24研究)は、ChatGPTが主に概念化・調査・討議の段階で——学習ツール、チューター、学ぶ仲間、領域の専門家、そして[[teacher-role|教育]]のアシスタントとして——使われ、成果、[[critical-thinking|批判的思考]]、[[student-engagement|関与]]、[[motivation|動機づけ]]を改善させる一方、出力が権威あるものとして扱されるときに過度の依存、[[hallucination-risk|幻覚]]、表面的な結論のリスクを生むことを見出しました。

**出発点としての問題の作成。** 97名の小学3年生を対象とした準実験([[dai-chatbots-problem-posing-primary-2026|Dai, 2026]])では、生成AIの[[conversational-ai|チャットボット]]が理科の問題作成において検索エンジンを有意に上回り、問いの質を改善し、[[cognitive-load-theory|認知的負荷]]を下げながら、より統合された認識論的な[[network-analysis|ネットワーク]]を生み出しました。

**LLM駆動のIBLにおける認知的レベル段階の様相。** 117件の面接記録と相互作用記録の探索的研究([[luo-ibl-patterns-llm-bloom-2026|Luoら]])は、ブルームの認知的レベル段階にわたる14の相互作用パターンを同定し、学生の既存知識がLLMの利用をどう形づくるかを示すとともに、高次の思考段階を狙い過度の依存を和らげる足場かけの必要性を浮き彫りにしました。

**成果に関する証拠は入り混じっている。** [[math-education|数学]]におけるAIに支えられたIBLの実験([[mujib-ai-ibl-creative-math-2026|Mujibら]])は、創造的な数学的な成果と態度は改善したが批判的な問題解決の技能は改善せず——これはAI-IBLが主に[[creativity|創造性]]と[[affective-computing|感情的]]な発達を支えることを示唆しています。29の実験のメタ分析([[zhao-genai-higher-order-thinking-meta-2026|Zhaoら]])は、生成AIが高次の思考に中程度の正の効果を持ち、問題解決で最も強く、8〜16週間の介入と、より高い[[self-regulated-learning|自己調整学習]]を持つ学習者が最も利益を得ることを見出しました。トルコの48名の理科の予備教員を対象とした準実験([[ai-supported-inquiry-photosynthesis-respiration-2026|Aydın]])は、8週間のAIに支えられたガイド付き探究プログラム(問題基盤学習とデザイン基盤学習を統合)を用いて、光合成と細胞呼吸の概念的理解において、群と時間の交互作用に基づく有意な伸びを見出しましたが、AIリテラシーや自己知覚された[[computational-thinking|計算論的思考]]には*有意な*効果は見られませんでした。これはAI-IBLが領域の理解を深めうる一方で、AI/CTの力量の発達にはより明示的で狙いを定めた設計が必要であるという証拠です。

[[ai-assisted-inquiry-ssi-climate|Gousopoulos (2026)]]は、三群による気候変動の研究で、AIの寄与を探究それ自体から切り離しました。AIに支えられた探究は、意志決定において探究のみの仲間を上回り(d = 0.69)、モニタリングと適応的な管理で最大の伸びを示し(d = 1.37)、一方で基本的なデータ収集はすべての条件で同等に改善しました。

**[[equity-in-ai-education|公平性]]と文脈。** 概念的な枠組みは、生成AIの共同設計と[[open-education|オープンな教育的実践]]を結びつけ、資源の乏しい文脈で探究主導のSTEAM教育を支えます。AIが生成した、[[multilingual-learning|多言語]]の、文脈的に即した[[simulation|シミュレーション]]を用います。

**AIによる足場かけを施された証拠の比較。** [[ai-information-extraction-undergraduate-thesis-2026|Anら(2026)]]は、AIを活用した情報抽出システムが、[[undergraduate-education|学部生]]の文献レビューを要約から**証拠の組織化と比較**へと移行させるしかたを示しています——学生が孤立した読解から、研究に基づく学習と論文の完成を支える、研究横断的な比較と証拠に基づく正当化へと動くのです。これは[[generative-ai|AI]]が[[stem-education|STEM]]の学部生の研究において探究の過程をどう足場かけできるかを具体化しています。

## なぜ探究学習がAIの統合にとって重要なのか

IBLの問い駆動で過程に焦点を当てた構造は、生産的なAI利用の自然な居場所です。学生はAIを代替物として*それから*学ぶのではなく、伴走者として*それとともに*学びます。ナレッジベースの証拠は一つの核心的な緊張に収斂します——AIは情報の検索と問いの定式化の摩擦を下げ([[cognitive-load-theory|認知的負荷]]を減らし、より深い[[reflection|省察]]を可能にし)うるが、設計上の足場かけがなければ、過度の依存と高次の認知の迂回を招くリスクがあります。促進者の役割、足場かけの設計、評価の技能の明示的な教育が、AIが探究を深めるのか奪うのかを決めるてこなのです。

ある研究は、促進者の隣に道具を加えるのではなく、促進者そのものを置き換えます。4週間の薬理学の科目では、2年次の医学生136人が促進者主導の問題基盤型学習とAI主導の問題基盤型学習に分かれました。両群とも事前・事後の多肢選択テストで有意に伸び、群間差は有意ではありませんでした（p = 0.474）。しかし促進者主導の群は、批判的思考（14.75 対 13.09、p < 0.001）と[[group-work|グループ評価]]の[[rubrics|ルーブリック]]（26.51 対 24.74、p = 0.035）で高い得点でした（[[facilitator-vs-ai-mediated-pbl-pharmacology-2026|Shetty and Rao, 2026]]）。探究の成果は種類によって分かれました。内容の知識は置き換えに耐え、推論の過程は耐えなかったのです。促進者がてこであるとは、そういうことです。

### 生産的な失敗と探究

[[productive-failure|生産的な失敗(PF)]]は探究学習の最も構造化された親戚です。学習者は直接的な指導の*前に*問題を探究し解決策を生成し、その後で統合します。両者は、学習者によって生成された試み(失敗したものも含む)が[[prior-knowledge|既存知識を活性化]]し、指導から学ぶ準備を整えるという前提を共有します。AI時代のPFの[[research-methods-aied|研究]]は、AIが探究を短絡させるのではなくどう足場かけるべきかを鋭くしています。[[kim-ai-productive-failure-adult-2026|Kimら(2026)]]は、問題の探究と解決策の生成を通じて苦闘を保つAIの設計原則を導き出しました。[[puech-pedagogical-steering-llm-productive-failure-2025|Puechら(2025)]]は、[[intelligent-tutoring|LLMチューター]]が答えを差し控え複数回の試みを促すよう操舵できることを示しました。[[lukesova-clue-before-correction-2026|clue-before-correction]]の課題は、学習者に推論を続けさせる、手がかりに基づく(直接的なものではない)足場かけの例です。これらは探究とPFを、AIが永続的な学びが形づくられる[[desirable-difficulties|生産的な苦闘]]を取り除いてはならないという、より広い要請につなげます。

この小論は、[[productive-failure|生産的な失敗]]の順序が開いたままにしている区別を引きます。地図を差し控えることと、指導を差し控えることの間の区別です。Bauschardは初心者についてKirschner、Sweller、Clarkに譲ります——機械の化学の答えを判断する学生は、まず[[chemistry-education|化学]]を教えられていなければならない——ので、探究が先送りするのは確立された知識ではありません。大人が差し控えるのは、受け継がれた前提という枠であり、その仕事がどれほどの価値を持つかについての予測を含みます。一方、問いを試みるのに必要な知識は、そのまま教えられます。地図を差し控えることは、教える量を減らす決定ではなく、どの枠を取り除くかについての決定になるのです（[[bauschard-education-agi-world-pedagogy-standing-2026|Bauschard（2026年）]]）。

屋外の野外の場面では、同じ要請が空間的になります。生成AIは、学習者が証拠に出会う*前に*、彼らが気づくことを先に構造化しうるので、生成された説明を観察と最初の解釈が記録されるまで差し控える「野外優先」の順序が探究を守ります([[geoscience-field-learning-genai-2026|Choi, 2026]]))。

**66研究の地図は、生成AIを探究の調査の隣に置き、方向づけの段階には最も少なく置いています。** [[yahya-generative-ai-inquiry-based-learning-review-2026|Yahya et al. (2026)]]は、生成AIの利用を探究の5つの段階に符号化し、支援の報告が最も多かったのは調査（45研究、68.2%）、次いで結論（29、43.9%）、議論（28、42.4%）、概念化（27、40.9%）で、方向づけが最後（20、30.3%）でした。11研究が5段階すべてを覆い、19研究が1段階、9研究はどの段階も名指していませんでした。探究の技能を測定したのは8研究（12.1%）だけで、そのうち4研究に比較条件がありました。したがってこれは、道具がどこに置かれたかの地図であり、探究が何を得たかではありません。

## 実践への含意

- 教員は、学生がチャットボットを開く前に、自らの問いと暫定的な方法を書き留めるよう求められます。そうすれば、ツールが起点を供給することはできません。
- 教員は、学生が観察と最初の解釈を記録するまで生成された説明を差し控えられます。あらかじめ構造化された気づきは、探究が出会うはずだった証拠を取り除くからです。
- 教員は、セッションの推論の部分に人間のファシリテーターを保てます。その役割をAIファシリテーターに置き換えると、内容の利得は保たれたものの、批判的思考とグループワークのスコアが下がったからです。
- カリキュラムの設計者は、単元に探究技能の成果を名指しできます。マッピングされた研究のほとんどは道具がどこに置かれたかを報告し、探究が何を得たかを測ったものはほとんどないからです。
- インストラクショナルデザイナーは、チューターを、直接の答えを断り別の試みを求める、修正前の手がかりを与えるプロンプトへと導けます。それが推論を学生の側に保ちます。
- 教員教育者は、探究が最小限の指導で走ることを期待する前に、学生が機械の答えを判断するために必要な領域知識を教えられます。

## よくある誤解

**「AIは探究とどちらも探索的だから、探究学習に自然に適合する。」** 適合は設計次第です。[[generative-ai|生成AI]]と[[llm|LLM]]の道具は、**学生が問いの所有を保つように設計されたときにのみ**、問いと調査を支える対話的な共探究者として機能します。そうでなければ、探索している学生は探究を行っているのではなく答えを追っており、外から見ると両者は似ています。

**「探究の単元にAIを加えれば改善する。」** AIの寄与は探究そのものから切り離されねばなりません。[[ai-assisted-inquiry-ssi-climate|Gousopoulos(2026)]]は気候変動の研究で三群の設計によりこれを行い、AI支援の探究は探究のみの仲間を**意思決定で上回りました(d = 0.69)**。証拠は、アプローチの一般的な優位性ではなく、特定の成果に位置づけられています。

**「探究は定義上、構造を持たない。」** 教育者が足場かけを行い、構造は内容の伝達ではなく問いの設計と省察のサイクルにあります。足場を外すことは探究をより真正にするのではなく、足場かけのないものにします。

**「学生が関心を持てば、学生主導の問いはよく形づくられる。」** 実行可能な問いを生み出すことが、育成される技能そのものです。だからこそ、良い問いを供給するシステムは、その活動が教えるために存在する探究の技能を代わりに遂行してしまっています。
