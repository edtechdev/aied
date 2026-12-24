---
title: 理論と枠組み
created: "2026-10-10T22:54:32-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [ai-education, theory-development-aied, philosophy-of-ai-in-education]
pedagogy: [learning-theories]
assessment: [assessment-validity, item-response-theory]
methods: [research-methods-aied]
confidence: high
source_updated: "2026-12-15T07:57:47-05:00"
translation_of: concepts/theories-and-frameworks
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
connected_concepts: [bloom-taxonomy, item-response-theory, learning-sciences, learning-theories, limitations-in-aied-research, philosophy-of-ai-in-education, research-methods-aied, technology-acceptance-model, theory-development-aied, tpack, universal-design-for-learning]
connected_articles: [genai-chatbots-language-learning-affordances-review-2026, ai-game-based-learning-systematic-review-2026, rismanchian-ai-education-four-decades-aixed-2026, educating-minds-generative-ai-2026, activity-theory-teacher-pd-ai-agent-design-2026, activity-theory-teachers-adoption-ai-sem-2026, generativism-learning-theory, learning-with-machines-toward-a-theory-of-epistemic-co-agency, absent-cognitive-baseline-2026, yan-agentivism-learning-theory-ai-2026, ai-literacy-instrument-development-systematic-review-2026, mishra-control-vs-agency-history-2025, wells-genai-research-assistant-sociology-2026, gavrilas-kotsis-ai-frameworks-integrative-review-2026, dawson-owl-assessment-frameworks-tasks-ai-2026, boyd-ai-psychology-human-connection-2026]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **理論と枠組み**——この知識ベースが実際に使用している、説明的・組織的な構造の実用的な目録です。理論は学習がなぜ起こるかを説明し（[[learning-theories|学習理論]]、[[self-determination-theory|自己決定理論]]、[[sociocultural-learning|社会文化的学習]]、[[activity-theory-aied|活動理論]]）、枠組みは設計・教授・受容の意思決定を組織化し（[[tpack|技術的・教授法的・内容に関する知識（TPACK）]]、[[samr-model|SAMR]]、[[technology-acceptance-model|技術受容モデル]]、[[icap-framework|ICAP]]、[[universal-design-for-learning|ユニバーサルデザインによる学習]]）、モデルは学習に関する主張を検証可能で計算可能なものにします（[[item-response-theory|項目応答理論]]、[[assessment-validity|評価の妥当性]]、[[knowledge-tracing|知識追跡]]）。研究が依拠する視点を見つけるため、あるいは自分の仕事に視点を選ぶために、このページを使ってください。

## 検討すべき問い

- 理論は何かが変化したときに何が起こるかを予測し、枠組みは何に注意を向けるべきかを教えてくれます。ある研究が枠組みの旗印のもとで向上を報告しながらも、失敗しうる予測をまったく示していないとしたら、実際に何が学ばれたのでしょうか。
- [[tpack|TPACK]]、[[samr-model|SAMR]]、[[universal-design-for-learning|UDL]]、[[technology-acceptance-model|受容モデル]]、[[icap-framework|ICAP]]は、いずれも[[llm|大規模言語モデル]]に先立ちます。ツールが自ら書き、説明し、適応できるようになったとき、それらのどの部分が今も成り立ち、どうやって確かめられるでしょうか。
- 以下に列挙する理論のいくつかは、ここ数年でAIのために作られました。そのうちの一つが間違っているとすれば、何が必要でしょうか。それを示そうとした人はいるでしょうか。
- 受容はしばしば段階を通じた動きとして報告されます。同僚が今年、自分のコースが「置き換えから再定義へ」進んだと報告したとしたら、それを信じる前にどのような独立した証拠を求めるでしょうか。
- この分野の多くは、借りてきた理論を応用はしても検証はしません。あなたが依拠する知見を一つ選んでください。それを[[self-determination-theory|理論]]の検証として組み替えることはできるでしょうか。それにはどのような測定が必要でしょうか。

## はじめに

すべてのAIチューター、[[feedback|フィードバック]]システム、ダッシュボードには、人々がどのように学ぶかについての想定が埋め込まれています。設計者が明示しているかどうかは問いません。このページは、それらの想定の源である理論、枠組み、モデルを集め、現在の研究文献がどれだけ依拠しているかという程度で緩やかに順序づけ、それぞれが何に役立つかを簡潔に述べます。三つのラベル間の区別は実在しますが軽微であり、主題として扱われるのではなく終わり近くで要約されます。実践的に重要なのは、主張がどの視点に依拠しているか、そしてその視点が主張を支えられるかどうかです。

## 文献が応用する学習理論

これらはメカニズムを説明します。働きを担う部分を名指し、それらの部分が変わったときに何が起こるかを予測します。AIに関する文献では、多くは心理学や[[learning-sciences|学習科学]]から借りられ、新しいツールをめぐる解釈の枠として用いられています。

- **[[learning-theories|学習理論（包括的）]]** — 全体の理論群で、[[behaviorism|行動主義]]と[[constructivist|構成主義]]という古典的な両極や、AIの実装に反復して現れる「名は構成主義、実践は行動主義」という隔たりを含みます。コネクティビズムと[[cognitive-load-theory|認知負荷理論]]もここで扱います。
- **[[constructivist|構成主義]]** — 学習を能動的な知識構成と見なします。[[project-based-learning|プロジェクト型学習]]、対話に基づく[[intelligent-tutoring|AIチューター]]を支え、ドリルとフィードバックのシステムが自らの標榜する教授法に違反しているという批判の根拠となります。
- **[[sociocultural-learning|社会文化理論]]** — 学習を道具と社会的相互作用によって媒介されるものと見なし、AIが単なる補助ではなく媒介的アーティファクトとして理論化される理由となります。
- **[[mindset|マインドセット]]と[[belonging|所属感]]** — 自分自身についての二つの信念で、粘り強さを説明します。能力が伸ばせるものと見なされるかどうか、そして学生が、その知識が提供されている集団の成員として数えられるかどうかです。どちらもツールの属性ではないため、どの技術を使っていても両方とも当てはまります。
- **[[activity-theory-aied|活動理論]]** — 分析の単位として、矛盾を含む活動システム全体を捉えます。教師向けAI研究でよく見られ、興味深い知見は通常、道具・規則・共同体の間の緊張にあります。
- **[[situated-learning|状況的学習]]**と**[[embodied-learning|身体性のある学習]]** — 学習を文脈と身体に結びつけるもので、AIを純粋に言語的な媒体として扱うことへの対極となります。
- **[[distributed-cognition|分散認知]]** — 人々とアーティファクトに広がる思考であり、AIによる支援を認知労働の代替ではなく再配分として枠づけます。
- **[[community-of-inquiry|探究共同体]]** — オンライン体験を成立させる社会的・認知的・教授的なプレゼンス。経験の理論であり、同時に設計の枠組みです。
- **[[self-determination-theory|自己決定理論]]** — 動機づけの前提条件としての自律性、有能感、関係性。AI使用が学習を高めずに関与を高めるときに、しばしば提示される説明です。
- **[[cognitive-psychology|認知主義]]** — 情報処理、ワーキングメモリ、学習したという感覚と実際の学習との乖離。
- **社会的知覚理論（温かさと有能さ）** は、社会的認知とサービスロボット研究から導入された理論で、利用者が[[agentic-ai|AIエージェント]]の信頼性をどう判断するかを枠づけます。知覚された有能さはChatGPTのフィードバックの信頼性を直接予測しましたが、温かさは人間らしい[[empathy|共感]]を通してのみ働きました（SEM、学生230人。[[chatgpt-feedback-credibility-perceived-learning|Pérez-López et al. (2026)]]）。
- **4つ目のアフォーダンスのカテゴリは、検証ではなく提案されました。** 24研究を3部構成のアフォーダンスの枠組みに対して符号化したところ、関与、安全、自己効力感が技術的、[[pedagogy|教授的]]、社会的のいずれのカテゴリにも当てはまらず、レビュアーはBanduraの相互決定論に根ざした感情的アフォーダンスを提案しました([[genai-chatbots-language-learning-affordances-review-2026|Lopez & Arabadzhy(2026)]])。

## 学習者と学習過程のモデル

- **[[self-regulated-learning|自己調整学習]]** — 自分の学習を計画し、監視し、評価すること。AI支援が重要な段階に届いているのか、それとも実行だけに届いているのかを問うための主力構成概念です。
- **[[metacognition|メタ認知]]** — 自分の思考について考えることであり、AIが学生のために考えていると非難されるときに最もよく名指される構成概念です。
- **[[motivation|動機づけ]]** — [[learners|学習者]]がなぜ関与するか、そしてAI研究において関与と学習を切り分ける構成概念です。
- **[[self-efficacy|自己効力感]]** — 自分の能力への信念で、有能さとは異なり、AI使用と成果の間の頻繁な媒介変数です。
- **[[agency|エージェンシー]]** — 誰が仕事を方向づけるか。この分野の統制対自律の緊張の背後にある構成概念であり、最新の理論における委任されたエージェンシー・メカニズムの背後にあるものです。
- **[[desirable-difficulties|望ましい困難]]**、**[[retrieval-spacing-interleaving|検索練習、間隔空け、交互学習]]**、**[[refutation-text|反論テキスト]]** — 摩擦を教授法的に価値あるものにする知見であり、AIがどれだけの仕事をすべきかという決定に応用されます。
- **[[transfer-of-learning|学習の転移]]** — 支援が取り除かれた後も能力が持続するかどうか。最近の理論は、これを複数の成果の一つではなく、学習と支援を分かつ基準として扱います。

## 教授、統合、受容の枠組み

- **[[tpack|TPACK]]** — テクノロジー、教授法、内容を融合させる教師の知識であり、教師向けAI研究における標準的な枠組み。
- **[[bloom-taxonomy|ブルームのタキソノミー]]** — 課題の認知的要求のための共有された語彙であり、項目を符号化することと、それらを順序づけることの両方に用いられます。教育におけるAIでは、それは設計上の問題であると同時に、測定上の問題でもあります。
- **[[technology-acceptance-model|導入モデル]]** — 意図を、知覚された有用性と使いやすさの関数として捉える。この分野が行動ではなく意図に依拠していることが常に批判の対象となるほど、広く用いられている。 [[theory-of-planned-behavior|計画的行動理論]]はその家族のもう半分です。導入モデルが捨てる社会的期待を保持し、知覚された有用性だけでは説明できない意図と行動の乖離を説明します。
- **期待確認モデル（ECM）** — 満足度を事前の期待の確認として捉え、初期の導入ではなく継続利用を結果とする。[[undergraduate-education|学部生]]24人を対象とした1学期間の社会学研究方法のパイロットでは、87%がCopilotを良いまたは優れていると評価し、91%が他者に勧めるとしたが、使い続ける意向を示したのは57%にとどまった（[[wells-genai-research-assistant-sociology-2026|Wells, 2026]]）。この差こそがモデルの要点である。満足したユーザーでも再び使わないという選択はありうるため、満足度と継続利用は別々に測定する必要がある。
- **[[icap-framework|ICAP]]** — 関与を受動的、能動的、構成的、相互作用的の順に序列化する。[[student-ai-interaction|AIとのインタラクション]]が実際にどの様式を可能にしているかを問う際に有用である。
- **[[samr-model|SAMR]]** — 代替から再定義まで。成熟度の物語としては人気があるが、測定器具としては弱い。
- **[[universal-design-for-learning|学習のためのユニバーサルデザイン]]**、**[[inclusive-learning|インクルーシブ学習]]**、**[[accessibility|アクセシビリティ]]** — 誰が支援の対象となるかを定める設計の枠組みであり、障害や[[equity-in-ai-education|公平性]]に関する研究で最も頻繁に持ち出されるものである。
- **[[learning-design|学習設計]]**、**[[curriculum-design|カリキュラム設計]]**、**[[design-thinking|デザイン思考]]** — ツールが選ばれる前に、課題、順序、プログラムをどのように構造化するか。
- **[[change-management|チェンジマネジメント]]** — システムがそもそも採用されるかどうかであり、通常は教授法の問題ではなく組織の問題である。

## 測定と計算モデル

- **[[item-response-theory|項目応答理論]]** — 項目と能力の推定、そして検査の数値を解釈可能にするモデル。
- **[[educational-measurement|教育測定]]** — 測定ツールの全体像。[[ai-literacy|AIリテラシー]]のために特別に作られた尺度を含みます。
- **[[assessment-validity|妥当性]]** — 測定ツールが主張する構成概念を測っているかどうか。報告された成果がそれに付された理論的主張を支えるかを決めるものです。
- **[[self-report-measures|自己報告尺度]]** — この文献において支配的であり最も脆弱な証拠の源。上記のいくつかの構成概念は、自己報告と実績の間で大きく乖離することが知られています。
- **[[knowledge-tracing|知識追跡]]**と**[[student-modeling|学習者モデリング]]** — 相互作用データから学習者の状態を時系列で推定すること。
- **[[cognitive-diagnosis|認知的診断]]** — 成績を特定のスキル構成要素に帰属させること。診断的教授のモデリング版です。
- **[[benchmark|ベンチマーク]]**、**[[ai-ed-evaluation|AI教育評価]]**、**[[psychometrically-aware-ai|AI設計における心理測定的自覚]]** — システムや介入がどう採点・比較・監査されるか。
- **[[design-based-research|デザインに基づく研究]]** — 理論を事前に検証するのではなく、設計された介入から理論を生み出す方法です。

## AI時代のために作られた理論

知識ベースにある4つの提案は、理論を借りるのではなく構築します。これらは概念ノードではなく記事ページです。それぞれが単一の論証だからです。

- **[[generativism-learning-theory|ジェネラティビズム]]** — [[generative-ai|生成AI]]が普及するにつれ、古典的な4つが重要な概念的限界を呈することを論じる新しい学習理論。
- **[[learning-with-machines-toward-a-theory-of-epistemic-co-agency|認識的共働性]]** — 学習者とAIシステムがどのように共に知識と理解を生み出すかのモデル。
- **[[absent-cognitive-baseline-2026|欠落した認知的基線]]** — AIが成績を膨らませるとき、AIネイティブの学生が自分の学習を過大評価する理由を理論化します。
- **[[yan-agentivism-learning-theory-ai-2026|エージェンティビズム]]** — 4つのメカニズム（委任されたエージェンシー、認識的監視と検証、再構築的内面化、支援縮小下での転移）を名指し、6つの検証可能な命題を述べる中範囲の理論。

## 三つのラベルを見分けること

これらの言葉は文献で緩やかに使われており、その違いはページ全体ではなく一段落分の価値があります。

- **理論はメカニズムを説明し**、その部分が変わったときに何が起こるかを予測します。それは失敗しうるので、理論を検証する研究は効果量を報告できます。
- **枠組みは組織化・規定します。** 注意を向ける構成要素を名指ししますが、通常は大きさを予測せず、反証されえません。
- **モデルは形式的な表現**であり、最も多いのは測定や学習者の状態のものです。それは適合させ、比較させ、枠組みにはできない仕方で誤りであると示すことができます。
- **ラベルは重複します。** [[community-of-inquiry|探究共同体]]は同時に理論であり設計の枠組みであり、[[activity-theory-aied|活動理論]]は説明的かつ分析的です。ラベルは資料が何を主張しているかについての手がかりとして扱い、分類のカテゴリーとしてではありません。

## 関連する層

隣接する2つのページは、意図的に別のことを扱っています。[[philosophy-of-ai-in-education|教育におけるAIの哲学]]は規範的・概念的な問い——教育は何の*ため*のものか、機械が教えることはできるか——を立て、効果量を予測しません。研究は哲学的に素朴で理論的に健全であることも、その逆もありえます。[[theory-development-aied|理論発展]]は、理論を構築し、借り、改訂するメタ活動であり、[[ai-education|AIEd]]研究の多くが既存の理論を応用はしても検証しないという定常的な批判を含みます。このページは目録であり、理論発展は目録を生み出し改訂することについてです。[[learning-environments-as-systems|学習環境をシステムとして捉えること]]は第三の隣人です。これは学習の理論ではなく、効果量も予測しませんが、分析単位に関する立場です。学習環境は部分が相互作用する多水準のシステムであるため、研究が測定する水準は便宜的な標本化ではなく理論的な決定なのです。

## 実践への含意

- **教育者**は問題から出発して逆にたどれます。学習者が関与していないなら、[[icap-framework|ICAP]]と[[self-determination-theory|SDT]]は異なる原因を名指し、異なる対処を提案します。ツールをそもそも採用すべきかという問いなら、[[technology-acceptance-model|受容モデル]]と[[samr-model|SAMR]]はそれについて異なることを問います。
- **学習設計者**は設計の枠組み——[[universal-design-for-learning|UDL]]、[[learning-design|学習デザイン]]、[[scaffolding|足場かけ]]——を、スキャフォールディングが取り除かれたときに何が起こるかを予測する理論と組み合わせることで最大の利益を得ます。
- **研究者**は、研究がどのノードを主張しているか、そしてその設計が実際にそれを検証できるかを述べるべきです。測定モデル（[[item-response-theory|IRT]]、[[assessment-validity|評価の妥当性]]、[[self-report-measures|自己報告尺度]]）が、報告された成果がその主張を支えるかどうかを決めます。
- **管理者**は、これらの枠組みを受容と変革の問いとして接します。そこでは段階モデルが測定ツールではなく成熟の物語として使われることが多いのです。

## 枠組みにできないこと

枠組みは証拠ではありません。それらは通常、LLM以前の文脈から借りられ、応用する人によってローカライズされ、ブランディングとして機能することがあり、段階モデルは学習の報告ではなく水準を通じた動きの報告につながるチェックボックス式の受容を招きます。枠組みに依拠する主張は、[[limitations-in-aied-research|この分野の横断的な限界]]、成果を測定したものの[[assessment-validity|妥当性]]、[[self-report-measures|自己報告]]の既知の限界と並べて読まれるべきです。

**枠組みはそれ自体では課題に翻訳されません。** [[dawson-owl-assessment-frameworks-tasks-ai-2026|Dawson et al. (2026)]]は、33の[[higher-ed|大学]]の[[assessment|評価]]設計をオーストラリアの国のAI評価の枠組みに照らしてコード化し、要求が馴染みのある課題の手順と一致するところでは整合が集約され、移植可能な用語が地域ごとの解釈やプログラムの権限を必要とするところではほぼ消え去ることを見出しました。彼らはより厳密な定義ではなく、作成された翻訳を求めています。

それでもメカニズムと理論の整合は決定的になりえます。55のAI支援[[game-based-learning|ゲーム型学習]]研究の主題的総合では、効果がアルゴリズムの洗練さではなく、AIメカニズムが奉仕すべき教授法を実現したかどうかによって決まっていたことがわかりました（[[ai-game-based-learning-systematic-review-2026|Kaşarcı and Yurt（2026）]]）。

批判的な統合的レビューは、教育の枠組みが AI をどう吸収するかを五つの様式に分類しています——適用、文脈的特定、構成概念の拡張、関係的な再構成、そして AI に固有の統合です（[[gavrilas-kotsis-ai-frameworks-integrative-review-2026|Gavrilas and Kotsis]]）。主張が大きくなるにつれて、裏づけは薄くなります。最初の二つは実演と再定義に、拡張は尺度の開発と専門家の合意に、そして最後の二つは論証だけに依拠しています。

## よくある誤解

**「借りた理論をAIの道具に適用することが、理論を使うことである。」** この分野の多くは理論を検証するのではなく応用しており、違いはその枠組みが失敗しえた予測を立てたかどうかにあります。枠組みの旗印の下で伸びを報告しながら、反証可能な予測に何もコミットしない研究では、その枠組みについて何も学ばれていません。目録のどの理論とも整合する成果は、そのいずれの証拠でもないのです。

**「枠組みの価値は、すでに作ったシステムをどれだけよく記述するかである。」** それは後付けのラベリングです。どの設計も収容する分類法には識別力がなく、だからこそ記述的な枠組みは何を排除するかで判断されるべきです。評価の問いは「私のシステムはこれに当てはまるか」ではなく、「この枠組みが誤りだと言うのはどのようなシステムか」です。

**「学習理論、学習者のモデル、採用の枠組みは交換可能なレンズである。」** それらは異なる問いに答えます。学習がどう起こるか、学習者の状態は何か、なぜ実践が広がるかであり、証拠の型もそれに応じて異なります。層を選び間違えると、正しい変数を誤った予測に対して測る研究が生まれ、それは範疇の誤りであるのに帰無結果として読まれます。

**「枠組みが多いほど成熟した分野である。」** AI時代のために作られた枠組みは、検証されるよりも速く蓄積します。反証を伴わない蓄積は進歩ではなく症状です。成熟は語彙の増加ではなく、競合する予測が決着することに現れます。
