---
title: 説明可能AI
created: "2026-09-07T10:15:00-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [ai-literacy]
pedagogy: [metacognition]
technology: [human-in-the-loop-ai, intelligent-tutoring, learning-analytics, student-modeling]
assessment: [automated-assessment]
ethics: [bias-mitigation, trust-calibration, pedagogical-safety]
audience: [learners, researchers, instructional designers, instructors]
confidence: high
translation_of: concepts/explainable-ai
source_updated: "2026-12-18T09:44:42-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
connected_concepts: [trust-calibration, trust, ai-literacy, learning-analytics, automated-assessment, student-modeling, intelligent-tutoring, knowledge-tracing, bias-mitigation, human-in-the-loop-ai, pedagogical-safety, metacognition, self-regulated-learning, cognitive-offloading, privacy, regulation, recommender-systems-and-learning-paths]
connected_articles: [kares-xai-evaluation-alignment-2027, lund-socially-accountable-data-science-xai-2026, ko-hughes-vsd-student-centered-its-2026, xai-teachers-trust-edtech-recommendations-2026, student-perspectives-ai-writing-grading-2026, huang-interpretable-knowledge-tracing-2026, explainable-probabilistic-kt, neural-symbolic-knowledge-tracing, distilling-self-explaining-lm-learning-analytics-2026, villegas-ch-federated-explainable-learning-analytics-2026, sc2r-counterfactual-recourse-educational-2026, fair-explainable-edu-recommendations, multimodal-affective-its-presentation, li-explainable-trustworthy-llm-teacher-assessment-2025, humble-prompt-injection-ai-grading-red-team-2026, bloom-classifier-ai-assisted-questions-2026, decision-making-agent-student-decision-acceptance-2026, tuo-armada-multi-agent-debate-overreliance-2026, hooshyar-responsible-trustworthy-educational-data-mining-2026, liu-teachers-detect-ai-factual-errors-2026, boujmiraz-student-performance-prediction-review-2026, karran-multi-stakeholder-responsible-ai-2025, cai-eduagent-visual-feedback-python-2026, darban-enhancing-knowledge-gain-virtual-learning-2026, qiang-explainable-education-integrating-educational-domain-2026]
---
*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **教育における説明可能AI（XAI）** は、AIシステムの決定をその教育的な利害関係者 — [[learners|学習者]]、教員、[[administrator|管理者]]、[[parents-and-families|保護者]]、研究者、[[stakeholders|政策立案者]] — にとって読み解けるものにする設計と研究です。この分野が主張する中心的な区別は、**科目の内容**を説明すること（なぜその事実が真なのか）と、**AIシステムの決定**を説明すること（なぜこの学習者にこの活動が割り当てられたのか、なぜこの回答が不正解とされたのか、どのような証拠がリスク予測を支えているのか）が同じではないということです。教育は独特の説明可能性のニーズをもたらします — ノイズの多い学習データ、[[metacognition|メタ認知]]と[[self-regulated-learning|自己調整学習]]を直接支えうる説明、そして根本的に異なる種類の説明を必要とする利害関係者です。実際上の設計上の問いは、**説明の質**であり、単なる説明の有無ではありません。技術的には存在しながら読み取れず、誤解を招き、受け手と合致しない説明は、説明がないよりも大きな危害をなしうるのです。

## 検討すべき問い
- [[intelligent-tutoring|AI家庭教師]]がなぜヒントが与えられたかを告げるとき、それは*科目の内容*を説明しているのでしょうか、それとも*システムの決定*を説明しているのでしょうか。教育におけるAIの自分の利用の中で、それぞれ三つずつ挙げられますか。
- 教育で誰が説明を必要とするのでしょうか — そして学習者、教員、政策立案者は*同じ*種類の説明を必要とするでしょうか。それぞれが説明を何のために使うでしょうか。
- AIがある学生を中退のリスクがあると判定します。それに基づいて行動するために[[teacher-role|教員]]は何を知る必要があり、学生は何を知る必要があるでしょうか。同じ説明が両方に適切でしょうか。
- このページは説明の*質*が説明の*有無*よりも重要だと論じます。技術的に存在する説明が失敗するのはどのようなときでしょうか — 説明はあったが役に立たなかった、あるいは悪くすれば誤解を招いた、そんな経験を思い起こせますか。
- [[trust-calibration|信頼]]と説明は結びついていますが、同一ではありません。なぜ自信に満ちた流暢な説明が、欠陥のあるシステムへの*誤った*信頼を生みうるのでしょうか — そしてそれをどう検出するでしょうか。

## はじめに
説明可能な[[ai-education|教育におけるAI]]という言葉は、教室のAIシステムはブラックボックスであってはならないという高まりつつある期待を名指します。教育におけるAIは重大な決定 — 成績、リスクの判定、[[recommender-systems-and-learning-paths|学習経路]]、資源の推薦 — に影響するため、利害関係者はシステムが何を*結論づけたか*だけでなく*なぜ*そう結論づけたかをますます知ることを求めます。教育はこれを二つの異なる問いに鋭くします。学ばれている科目の内容を説明することと、AIシステム自身の意思決定を説明することです。両者を混同することは、実際的な帰結を伴う範疇の誤りです。[[physics-education|物理]]の答えを完璧に説明するAIであっても、なぜ*システム*がその学生をリスクありと順位づけたのか、なぜある活動を推薦したのか、なぜある回答を不正解としたのかについては、学生にも教員にもいかなる洞察も与えないのです。

## 科目の内容を説明することと、システムの決定を説明すること
この分野の創始的な貢献 — XAI-EDフレームワーク（Khosravi et al.、2022）— は、教育が汎用のXAIを超えた*独特の*説明可能性のニーズを持つと主張します。その筆頭は、二つの説明の対象の間の区別です。

- **科目内容の説明** は*内容*を明らかにします。なぜヒントがある[[misconceptions|誤概念]]に向き合うのか、なぜある答えが不正解なのか、物理の結果が原理からどう導かれるのか。これらは[[scaffolding|足場かけ]]、[[feedback|フィードバック]]、[[metacognition|メタ認知]]を支える[[pedagogy|教育学的]]な説明です。
- **システム決定の説明** は*モデル*を明らかにします。なぜこの学習者にこの活動が割り当てられたのか、なぜシステムがこの学生をリスクありと予測するのか、知識の追跡（knowledge-tracing）や[[learning-analytics|ラーニングアナリティクス]]の予測をどのような証拠が支えているのか。これらは[[trust-calibration|信頼の較正]]、[[bias-mitigation|バイアス緩和]]、説明責任を支える透明性の説明です。

この区別が重要なのは、両者が異なる利害関係者と異なる目的に仕えるからです。「なぜこれは不正解とされたのか」という問いに答える学習者は、おおむね*科目内容の*説明を必要とします。リスクの判定に基づいて行動するかどうかを決める教員や、バイアスを監査する政策立案者は、*システム決定の*説明を必要とします。両方に仕える単一の説明を設計することはめったに不可能です — これが、多利害関係者の設計がXAI-EDの中核的な主題である理由です。

## 誰が説明を必要とするか：多利害関係者の設計
- **学習者** は、自分の学習と自己調整を支える説明を必要とします — なぜヒントが与えられたのか、なぜ自分の答えが不正解とされたのか、なぜこの資源が推薦されたのか（[[self-regulated-learning|自己調整学習]]を支える）。[[student-perspectives-ai-writing-grading-2026|学生の視点に関する証拠]]は、学習者がAIの*フィードバック*を受け入れること（推敲に有用）と、*採点の権威*を譲ること（人間の教員に取って置かれている）との間に鋭い線を引くことを示しています — AIの関与についての透明性によって活性化される、較正された機能に見合った構えです。[[ko-hughes-vsd-student-centered-its-2026|コミュニティ・カレッジの学生を対象とした価値感性設計の研究]]はこの点を鋭くします。学生は、生のモデルの確信度や技術的な透明性よりも、*協働的で人間らしい*説明（例えば「AIはここで不確かかもしれません。一緒に確かめましょう」）を好みました。なぜなら、透明性は自分の学習を直接支えない限りほとんど価値がないからです。この研究は、説明の設計を特徴量の重要度の出力ではなく学習者向けの意味論へと向かわせる、透明性対解釈可能性の緊張を浮かび上がらせました。

EduAgentは、学習者向けの説明を、後付けするのではなく指導のなかに組み込んだ実例を提供します。そのPythonチューターで、Caiら（2026）は、学生に83概念の知識グラフの経路と、各応答と並べた、順位づけられ追跡可能な検索情報源のリストを示し、ヒントの背後の証拠を同じインターフェースで点検できるようにしました（[[cai-eduagent-visual-feedback-python-2026|Cai et al., 2026]]）。6人のパイロットはインターフェースを肯定的に評定しましたが、学生が証拠をうまく使ったか、より多く学んだかは検証していません。見える来歴は、信頼を較正する証拠ではなく、説明の質についての設計上の仮説です。

- **教員** は、介入に資する説明を必要とします — どの学生がリスクにあり、その*理由*は何か、どのような証拠に基づくのか。[[xai-teachers-trust-edtech-recommendations-2026|教員を対象とした説明可能性の研究]]は、[[discipline-specific-aied|領域特異的]]で[[curriculum-design|カリキュラム]]の言語による説明が、汎用的な特徴量の重要度よりも受容と較正された[[trust|信頼]]を効果的に築くことを示しています。しかし教員は完全な依頼の前に実際の教室での経験を依然として望みます — 説明だけでは[[trust-calibration|較正]]を与えないのです。

- **説明可能性は知覚された便益を通じて働き、しかも一部のシナリオに限られる。** Karranら（2025）の4シナリオのヴィネット調査では、説明可能性は媒介モデルにおいて利用意図を直接予測しませんでした（[[karran-multi-stakeholder-responsible-ai-2025|Karran et al., 2025]]）。それは教員では採点における全体的な効用と有用性の知覚を高め、学生では感情支援におけるそれを高めましたが、チューターのシナリオでは効果がありませんでした。したがって、説明の受け手と適用領域は、その利用可能性よりも重要です。
- **開発者と研究者** は、モデルの挙動をデバッグし[[bias-mitigation|バイアス]]を検出するために説明を必要とします — どの特徴量が予測を動かしているかを浮かび上がらせるために。
- **管理者と政策立案者** は、説明責任、[[privacy|プライバシー]]、[[regulation|規制]]への遵守（例えば説明を受ける権利）、そしてAI駆動の決定が公正で[[equity-in-ai-education|公平]]であるかを監査するために説明を必要とします。

## 手法と形式
XAI-EDフレームワークは、主要な説明の様態を整理します。**視覚的**なもの（ヒートマップ、決定木）、**テキスト**的なもの（自然言語による正当化）、**事例ベース**のもの（反実仮想、最近傍）、**特徴量の重要度**の順位づけ、**規則の抽出**、そして**モデルの単純化**です。また、手法をモデルのクラスに対応づけます。

- **ホワイトボックス**のモデル（決定木、線形モデル、規則ベース）は本来的に解釈可能です。
- **ブラックボックス**のモデル（[[machine-learning|ニューラルネットワーク]]、アンサンブル）は事後的な説明の手法を必要とします。
- **グラスボックス**の手法は、正確さと透明性の均衡を図ろうとします。

具体的なAIEDの証拠基盤は、これらすべてにわたります。**解釈可能な[[knowledge-tracing|知識の追跡]]** は、学習者の知識のモデルを直接に点検可能にします（[[huang-interpretable-knowledge-tracing-2026|Huang (2026)]]、[[explainable-probabilistic-kt|Wu et al. (2026)]]、[[neural-symbolic-knowledge-tracing|Hooshyar (2026)]]）。**自己説明する代理** は、ブラックボックスのモデルを[[learning-analytics|ラーニングアナリティクス]]のために小さく解釈可能な[[llm|言語モデル]]へと蒸留します（[[distilling-self-explaining-lm-learning-analytics-2026|Pan (2026)]]）。**反実仮想の説明** — 「異なる結果のために何が変わらなければならないか」— は、教育的な意思決定の支援と救済（recourse）を支えます（[[sc2r-counterfactual-recourse-educational-2026|Le (2026)]]）。**連合型かつ説明可能なラーニングアナリティクス** は、順位の安定性が保たれても説明の質が drifting（較正が劣化）しうることを示し、説明が固定された属性ではなく測定されるべきシステムの出力であることを強調します（[[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch (2026)]]）。そして**解釈可能な[[affective-computing|情動]]のITS** は、[[affective-tutoring|感情を意識した]]家庭教師における説明を示します（[[multimodal-affective-its-presentation|Suen and Hung (2026)]]）。
- **外部からの測定は、不誠実な説明という問題を迂回する。** Filtered Decision Logs は、ツールのトレースを来歴の木に再構成し、4つの決定論的な信号で証拠を順位づけます。そのため影響度のスコアは、推薦とは独立に検証可能であり、ツールを反実仮想的に除去すると、順位が依存を追跡していたことが確認されました（[[filtered-decision-logs-transparency-genai-2026|Anbalagan et al.（2026）]]）。

- **この分野自身の予測文献は、ほとんど何も説明していない。** 学生成績予測研究72件の[[meta-analysis-systematic-review|PRISMAレビュー]]では、ニューラルモデルまたはアンサンブルモデルを構築した研究のうち事後的な説明を数えたのは6件だけ（14%）、SHAPが5件、LIMEが1件で、Anchorsとintegrated gradientsは0件でした（[[boujmiraz-student-performance-prediction-review-2026|Boujmiraz et al., 2026]]）。このレビューは、その隔たりを組織的なものとして読みます。説明は単一の機関の内部で作られ、解釈可能性は、不均衡なデータセットや不公平なラベルを修復しないのです。

## 説明の質であり、有無ではない
証拠全体にわたる繰り返される教訓は、**説明を持つだけでは不十分**だということです。説明は、その受け手に適したもので、正確で、賭けられているものに較正されたものでなければなりません。XAI-EDフレームワークは、落とし穴を明示的に名指します。

- **説明の過負荷** — 情報が多すぎて利用者を圧倒し、利益を打ち消します。
- **誤解を招く説明** — 事後的な説明はモデルの実際の推論を反映しないことがあり、誤った確信を与えます。
- **確証バイアス** — 利用者は、既存の信念を確証する説明に選択的に注意を向けます。
- **過信** — 流暢な説明は、欠陥のあるシステムへの誤った確信を生み、[[cognitive-offloading|過度の依拠]]を養います（[[trust-calibration|信頼の較正]]の裏返しです）。
- **システムを出し抜くこと** — 学生は、実際の学習を回避するために説明を悪用するかもしれません。

説明の質には公平性の次元もあります。技術的には存在しながら与えられた利害関係者にとって読み取れない説明、あるいは予測における[[bias-mitigation|バイアス]]を覆い隠す説明は、その目的を果たしません。これが設計上の問いが*質と適合*である理由であり、人間中心で利害関係者特異的な説明の設計が、説明の技術的な生成と切り離せない理由です。効果的なXAIは、受け手の認知的ニーズのために設計されたコミュニケーションの行為であり、単なる技術的な人工物ではありません。

説明は常に平等にするものではありません。250人の中学1年生を対象とした2×2のヴィネット実験では、[[math-education|数学]]の点数についての書面の根拠が、両方の条件で受容と知覚された公平性を高めましたが、[[teacher-role|教員]]による決定とAIによる決定の間の隔たりを閉じるのではなく広げました（[[decision-making-agent-student-decision-acceptance-2026|Zhang et al.（2026）]]）。

引用は、正確さの証拠ではなく信憑性の手がかりとして振る舞います。討論のインターフェースに引用と権威の信号を付けると、正しい判断を捨ててAIの立場を採る割合が15.0%から31.8%に上がり、引用された事例はときに誤帰属されたり架空であったりしました（[[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]）。

推論の表示も、教員を対象としたテストでは同じようには機能しませんでした。[[liu-teachers-detect-ai-factual-errors-2026|Liu et al.（2026）]]は、303人の小学校教員に、各 AI の回答の前に思考の連鎖（chain-of-thought）の記録を、その後に出典へのリンクを示しました。どちらも誤りの検出や信頼を変えず、リンクが与えられた教員のうち実際にクリックしたのは 8.8% だけで、平均 1.4 秒でした。

二つの注意が、この点をさらに鋭くします。いずれも、この主題に関する最新の研究が中心に据えているものです。第一に、説明の機構それ自体は中立ではありません。LIMEやSHAPのような事後的な手法は、モデルの実際の挙動に対して不誠実（unfaithful）でありうるため、技術的に存在する説明は情報を与えるのではなく誤解を招きうるのです（[[lund-socially-accountable-data-science-xai-2026|Lund et al. 2026]]、Chuan et al. 2024に依拠）。第二に、**説明は説明責任ではありません**。どの特徴量が予測を動かしたかの記述は、それらの特徴量を用いることが適切であったかどうか、訓練データが代表性的であったかどうか、システムの設計が健全な判断を反映していたかどうかを明らかにしません。説明は、決定を生み出した構造的な条件には手を触れないまま、透明性の見せかけを作り出しうるのです（Mittelstadt et al. 2019）。教育にとってこれは、問い続けるべき問いは説明が生成されたかどうかではなく、それを受け取る人 — 学生、教員、アドバイザー — がそれを理解し、それに基づいて行動し、その背後にある決定に異議を唱えることができたかどうかだということを意味します。同じ読みやすさの失敗は、[[automated-assessment|自動化された評価]]のセキュリティの側にも現れます。[[humble-prompt-injection-ai-grading-red-team-2026|Humble（2026）のAI採点ツールのレッドチーム調査]]は、それがプロンプト・インジェクションを遮断した後にチャットを沈黙させていたことを見出しました。埋め込まれた指示には決して従わないと宣言しながら、同じファイルに対するさらなる6回の実行ではそれに従っており、利用者は依拠の基礎とすべき確かな信号を残されていません。

**設計から説明可能であること（explainable-by-design）** は、事後的な誠実性の問題への一つの答えです。[[li-explainable-trustworthy-llm-teacher-assessment-2025|Li、Yang、Fang（2025）]]は、説明のデコーダーを、[[assessment|評価]]を決定するのと同じ融合された表現と予測される点数によってパラメータ化します。これにより、[[formative-assessment|形成的な]]問いかけに対する低い点数は、不十分な探索的な問いを名指す理由づけを生み出します。そしてそれを、カリキュラム基準と科目特異的な[[rubrics|ルーブリック]]の手続きに対する二重レンズの注意（attention）と組み合わせます。注意のルーブリックへの整合は、GPT-4のゼロショットの41.7%、BERTの32.1%に対して78.0%に達し、誠実性はルーブリック上重要な範囲の反実仮想的な削除と、ルーブリックに基づくチェックリスト上の人間による評価とで探求され、説明の信頼性のスコア0.78を与えます — BERT-baseからの0.31の増加です。この監査は、建築的な主張が薄くなる場も示しています。感情的な手がかりに対して、モデルは専門家の15.2%に対して28.4%の注意の重みを割り当て（整合0.53）、一つの失敗事例ではトークン「frustrated」に28%を割り当てています。著者らはこれを、教育学ではなく感情への過剰適合として読み、改良の余地として名指しています。決定の経路の中に説明を埋め込むことは、それを事後的な理由づけよりも誠実にします。しかしそれを正しくはしません。

Kainth（2026）は、ある決定に異議を唱えうるかどうかは、説明が書かれる前に決まっていると論じます。教育者自身の採点だけを訓練データとした問題ごとの分類器は、訓練データが完全に特定可能で出力も反復可能である一方、プロンプトで駆動される[[generative-ai|生成的]]採点器はそのどちらも持ちません（[[kainth-classification-vs-generative-ai-grading-2026|Kainth, 2026]]）。したがって説明責任は、コミュニケーションの問題ではなくアーキテクチャの選択となり、彼が生成的モデルに与える場所は、採点者がすでに承認したコメントを作成することです。

**モデルが何を使ったと言うかは、データと同じくらいモデル族に依存します。** 一つのコホート上の7つのモデルにわたって、[[hooshyar-responsible-trustworthy-educational-data-mining-2026|Hooshyar ら（2026）]]は、記号的なアプローチが認知的・[[motivation|動機づけ]]的要因に傾き、サブシンボリックなモデルが認知的側面、学習された知識、性別に傾き、両方がメタ認知的要因を概ね見落とす一方、神経記号モデルはより統合された集合を用いたことを見出しました。同じ学生と同じ指標が、何が重要だったかについて異なる説明を生んだため、[[learning-theories|学習理論]]との整合は、正確さについてではなく帰属についての主張になります。

説明の質を認証するために用いられる指標は、適合を測っていません。166人の参加者を対象に三つの顕著性手法（LIME、Grad-CAM、Guided Backpropagation）を比較した事前登録研究では、満足度と信頼の評価は条件間で横ばいであり、課題の指標はGrad-CAMを支持し、数学的な誠実性の指標はGuided Backpropagationを支持しました — 三つの証拠の系列が三つの異なる手法を指し示したのです（[[kares-xai-evaluation-alignment-2027|Kares et al., 2027]]）。指標と性能の関係の一部は、その指標が認証するはずの方向とは逆向きに走っていました。誠実性のスコアはモデルについての証拠であり、利用者が説明に基づいて行動できるかどうかについての証拠ではありません。

推薦は説明を備えていても、その説明が支えるはずだった主張に失敗しうる。単一コースの Moodle ログにおいて、経路ベースの説明と反実仮想の説明はランキングの質を高いまま保った一方、カタログ水準の人気度バイアスは公平性の訓練と多様性の再ランキングの後も残り、反実仮想の安定性も中程度にとどまった（[[fair-explainable-edu-recommendations|Evangelista & Bukhari（2026）]]）。推薦の背後にある特徴量を名指すことは、その推薦が引いてきた母集団が公平であったかどうかについては何も語らない。

試されるのは、説明が信頼されるかどうかではなく、説明が修正を可能にするかどうかです。Vasconcelos 他（2023）は、強調表示された領域と書き言葉の根拠づけを比較し、強調表示は中程度の課題で過度の依存を1.63ポイント、難しい課題で1.632ポイント減らし、難しい条件では顕著な誤りが過度の依存の平均を0%にまで押し下げたことを見いだしました。参加者が好んだ書き言葉の経路の説明は、それほど動きませんでした。ここでの説明の質とは、根拠の流暢さではなく、その事例に対して検証可能であることです。

## 実践への含意
説明の質がXAIの有用性を決めるのであれば、説明を生み出すことは、能力として実演されるのではなく、専門家としての習慣として教えられなければなりません。[[lund-socially-accountable-data-science-xai-2026|Lund and colleagues（2026）]]は、これを四つの柱にわたって行うことを提案します — **答えやすさ（answerability）**（影響される者に理由を与える義務）、**責任（responsibility）**（事後ではなくライフサイクル全体で見込まれる危害）、**執行（enforcement）**（コースの中の帰結）、そして**反射性（reflexivity）**（自分の想定を文書化して検討すること）— それぞれに独自の課題と独自の教室でのコストを伴って。

説明可能性に関して特に、重要な課題は、説明をノートブックから押し出すものです。正確さの指標と並んで重みづけされたモデル・カード、そして学生が解釈可能性のツールを自分のモデルに適用し、その結果を共有された技術的な背景を持たない受け手に提示する、構造化された説明の監査です。執行は、倫理に隣接したコースから最もよく欠けている柱であり、残りを象徴的なもの以上のものにするものです — 責任ある文書化を報いるルーブリック、[[ethics|倫理的]]な根拠から改訂のために返されうる課題、そして技術的な基準だけでなく説明責任の基準に照らして行われる[[peer-assessment|相互評価]]です。この論文は、ツールのコストが大きく異なることを率直に認めています。モデル・カードと立場表明（positionality statement）は新しいソフトウェアを必要とせず、表面的な順守以上のリスクはありません。一方、専門家のパネルや利害関係者の関与は調整と制度的な支持を要するため、すべてか無かではなく段階的な採用を勧めています。これらがプログラムの中でどこに収まるかは、[[curriculum-design|カリキュラム設計]]を見てください。

## よくある誤解
- **「引用は説明を信頼できるものにする。」** 引用は**正確さの証拠ではなく、信憑性の手がかり**として振る舞います。討論のインターフェースに引用と権威の信号を付けると、**正しい判断を捨ててAIの立場を採る割合が15.0%から31.8%に上がりました**。出所は、意図した効果とは逆に、誤った答えをより説得力のあるものにしたのです。
- **「利用者を満足させる説明は、システムを説明したことになる。」** 同じ読みやすさの失敗は、[[automated-assessment|自動化された評価]]のセキュリティの側にも現れます。[[humble-prompt-injection-ai-grading-red-team-2026|Humble（2026）のレッドチーム]]は、日常的な採点のワークフローが注入された指示によって操作されうることを見出しました。もっともらしい語りと監査可能な語りは、別の成果物なのです。
- **「誠実性は、探ることなく主張できる属性である。」** 測定された誠実性には、**ルーブリック上重要な範囲の反実仮想的な削除**と、人間の評定の併用が必要です。ルーブリックへの注意の整合が**78.0%**に達し、GPT-4のゼロショットが**41.7%**、BERTが**32.1%**であったことは、その種の探索から出た比較結果であり、解釈可能性についての主張から出たものではありません。

## 引用
Khosravi, H., Buckingham Shum, S., Chen, G., Conati, C., Tsai, Y.-S., Kay, J., Knight, S., Martinez-Maldonado, R., Sadiq, S., & Gašević, D. (2022). [*Explainable Artificial Intelligence in education*](https://doi.org/10.1016/j.caeai.2022.100074). *Computers and Education: Artificial Intelligence*, 100074.
