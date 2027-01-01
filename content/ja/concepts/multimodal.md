---
connected_resources: [splatworks]
title: マルチモーダルAI
created: "2026-10-10T22:45:44-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [ai-education, ai-literacy]
technology: [generative-ai, intelligent-tutoring, llm, multimodal]
assessment: [assessment, educational-measurement]
discipline: [stem education]
level: [higher ed]
confidence: high
source_updated: "2026-12-18T11:04:00-05:00"
translation_of: concepts/multimodal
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
connected_concepts: [generative-ai, llm, knowledge-graph, intelligent-tutoring, ai-literacy, prompt-engineering, feedback, assessment, educational-measurement, item-response-theory, student-modeling, socratic-method, scaffolding, ai-ed-evaluation, benchmark, higher-ed, equity-in-ai-education, privacy, stem-education, inclusive-learning, ai-technologies, virtual-and-augmented-reality, speech-and-voice-technologies, arts-and-media-education, sensor-and-gaze-analytics, ocr-handwriting-recognition]
connected_articles: [elkington-human-centred-assessment-value-2026, burriss-multimodal-composition-critical-ai-literacy-2026, student-attention-estimation-fairness-2026, omniphys-multimodal-physics-benchmark-2026, drawedumath-vlm-struggling-students-2026, multimodal-learning-genai, syal-multimodal-dialogue-stem-2026, multimodal-ai-feedback-learning, multimodal-prompting-ai-literacy, multimodal-item-parameter-estimation-2026, ai-guided-learning-audiovideo-2026, multimodal-knowledge-graph-educational-reasoning, mllm-scientific-visualization-literacy, multimodal-affective-its-presentation, kar-mathbuddy-affective-math-tutoring-2025, llm-cognitive-diagnosis-handwritten-math, nuclear-diffusion-text-to-image-learning-2026, privacy-aware-classroom-incident-recognition-2026, genai-cybersecurity-ocr-multimodal-instruction-2025, cfes-p24-multimodal-slide-auditing-2026, ai-grading-handwritten-physics-2026, lu-ai-multimodal-writing-critical-thinking-2026, cvengros-grading-handwritten-chemistry-ai-2026, geovad-bench-visual-chain-of-thought-geometry-2026, muse-vlm-artistic-image-benchmark-2026, ai-assisted-physics-lab-report-assessment-2026, kim-ai-embodied-learning-review-2026, gao-homework-in-the-wild-mllm-perception-2026, istrate-multimodal-pedagogy-teaching-learning-assessment-2026, shen-computer-vision-education-multimodal-foundation-models-2026]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **マルチモーダルAI** — テキスト、画像、音声、動画、構造化データといった複数のモダリティにわたってコンテンツを処理・理解・生成する[[ai-technologies|AIシステム]]、およびそれらのシステムが提起する教育的な問いです。[[ai-education|AI教育]]において、マルチモーダルAIは三つの異なる役割で現れます。[[learners|学習者]]が作成し関わる*学習コンテンツ*として（[[multimodal-learning-genai|マルチモーダル学習]]）、図やグラフを解釈しなければならないチューターシステムの*能力境界*として（[[syal-multimodal-dialogue-stem-2026|マルチモーダルチューリング]]）、そして理解を評価するために用いられる*評価シグナル*として（[[multimodal-item-parameter-estimation-2026|マルチモーダル測定]]）です。

## 考えるべき問い

- グラフ、力の図、模式図を言葉で説明するのに苦労した経験を思い出してください。その経験は、画像が豊富な問題を支援しようとするテキストのみの[[intelligent-tutoring|AIチューター]]の限界について、何を示唆しているでしょうか？
- [[physics-education|物理学]]のチューターは、テキストベースの問題には約96%の確率で正答しますが、意味が図に埋め込まれた問題では約74%まで低下します。読む前に、この「マルチモーダル干渉」の原因は何だと思いますか — そしてモデルを再学習しないで済む対処法を思いつきますか？
- あなたはおそらくAIツールでテキストと画像の両方を生成したことがあるでしょう。「[[prompt-engineering|プロンプティング]]で絵を出す」ことが、テキストのためのプロンプティングと異なることを見出したでしょうか？抽象的なアイデアを正確なビジュアルプロンプトへ翻訳するために、生徒にはどのようなスキルが必要でしょうか？
- マルチモーダルAIは小論文を採点し、音声ナレーション付きのフィードバックを生成し、さらには画像とテキストの問題から試験項目の統計量を再構成できます。テキストのみからマルチモーダル評価への移行は、[[bias-mitigation|公平性]]と妥当性にとって何を意味し（あるいは危うくする）でしょうか？
- AIの支援が、深い[[stem-education|STEM]]の理解を築くまさにその図の多い問題で、より信頼性が低いという事実は、どのように学習者間の[[equity-in-ai-education|公平性]]のギャップを生み出しうるでしょうか？誰が最も影響を受けるでしょうか？
- マルチモーダルシステムは包括的な学習を支えるためにテキストを音声や視覚に翻訳できますが、同時にきめ細かな教室のセンシングも可能にします。役立つマルチモーダルなアクセスと監視の境界はどこにあるでしょうか？

## はじめに

AIにおけるマルチモーダリティとは、テキストだけではなく異なる表現形式にわたって働く能力を指します。現代の[[generative-ai|生成的AI]]および[[llm|LLM]]システムは、テキストに加えて画像、音声、動画をますます受け入れ生成するようになっており、教育にとって新たな可能性と新たなリスクを開いています。意味が言葉だけでなくモードにわたって作られるという社会記号論的理論に根ざし、マルチモーダルAIは[[teacher-role|教授]]、学習、評価の設計と評価の方法を変えます。([[multimodal-learning-genai|Varga-Atkins, 2026]])

## AI教育におけるマルチモーダルAIの三つの顔

### 1. マルチモーダル学習とコンテンツ制作

マルチモーダルAIは、学習者がテキスト、画像、音声、動画にわたってコンテンツを制作し関わることを可能にします。生成的AIによるマルチモーダル学習の教育者向けガイドは、これらのツールを「サイバー・ソーシャル」なパートナーとして位置づけています。それらは人間の意味形成を補完しますが、置き換えることはできません。([[multimodal-learning-genai|Varga-Atkins, 2026]])

- **マルチモーダル文脈における[[ai-literacy|AIリテラシー]]**は層をなしています。マルチモーダルなプラットフォームの基礎的な理解、出力の共同制作と[[critical-thinking|批判的評価]]の中間段階、そしてマルチモーダルな活動と評価の設計という上級段階です。([[multimodal-learning-genai|Varga-Atkins, 2026]])
- **マルチモーダルプロンプティング**それ自体が、要求の高い認識論的な実践です。画像とテキストの両方に対してプロンプトを出す生徒は、「テキストに対するプロンプティングと、絵に対するプロンプティングではプロンプトリテラシーが異なる」ことを発見します — 抽象的な意味を機械可読なマルチモーダルプロンプトへ翻訳するには正確な視覚語彙が必要であり、それがシステムの限界とバイアスを露わにします。([[multimodal-prompting-ai-literacy|Hashemi, 2026]])
- **マルチモーダル評価**は小論文から、テキスト・画像・音声・動画を組み合わせた成果物へと移行し、教育者は学習者自身の制作を置き換えるのではなく、制作と[[feedback|フィードバック]]を[[scaffolding|足場かけ]]するためにAIを用います。([[multimodal-learning-genai|Varga-Atkins, 2026]])
- **様態の選択は教育上の判断であり、入れ物ではない。** [[elkington-human-centred-assessment-value-2026|Elkington（2026）]]は、書かれた、口頭の、デジタルの、マルチモーダルな形式のどれを選ぶかが、学習者にとって何が可能になり評価者に何が見えるようになるかを決めると論じ、様態間の統制された選択を、管理上の細部ではなく生成的な制約として数えています。
- **学習者のマルチモーダル制作を批判的思考の足場かけとすることには、トレードオフが伴います。** [[lu-ai-multimodal-writing-critical-thinking-2026|Lu et al.（2027）]]は、小学校高学年の生徒に書かれた物語をAI生成画像と短編動画に変えることが、解釈、分析、評価、説明における持続的な向上を支えた — しかし推論においてはそうでなかったことを示しています。視覚表現が物語の意味を明示的にしたため、生徒はテキストだけから暗黙の意味を推論する必要性が低くなったと報告しました。推論の機会を回復したのは、マルチモーダルツールではなく仲間との[[collaborative-learning|協働]]でした。したがって、意味形成のパートナーとしてのマルチモーダルAIの価値は次元依存的であり、外在化が短絡してしまう推論的な作業と[[self-regulated-learning|自己調整的な]]作業を意図的に再導入する[[learning-design|指導設計]]に依存します。
- **批判的なAIリテラシーとしての学習者のマルチモーダル[[composition|制作]]。** [[burriss-multimodal-composition-critical-ai-literacy-2026|Burriss et al.（2026）]]は、22人の11年生が自ら選んだAIの[[ethics|倫理]]課題 — 学校が管理するノートパソコンと電子「ホールパス」を通じた監視、[[privacy|インフォームド・コンセント]]、そして懲罰的なアルゴリズム的告発 — について制作した90秒から3分の公共サービス告知ビデオを、動く映像・音響・テキスト・生徒自身の身体にわたる制作によって実現される[[critical-ai-literacy|批判的なAIリテラシー]]として分析しています。7本の作品すべてで、害はツール単独ではなく人間と機械の絡み合いから生じるものとして描かれ（擬人化された「AIストーカー」は7本中3本で人間の俳優が演じました）、ユニット終了時の18件の回答のうち15件は、制作がAI倫理についての理解を変えたと述べました。著者らは、マルチモーダルな成果物が批判的な力量を*実証*すると同時に*伝達*もすると論じています — 生産的な成果物、[[reflection|省察]]、市民的議論は、テキストのみのリテラシーが構造的に見落とす[[assessment|評価]]の証拠として機能しうるのです。

### 2. マルチモーダルチューリングと能力境界

LLMを基盤とするチューターが、グラフ、力の図、模式図、表に意味が埋め込まれた問題を解く必要があるとき、その正確さは急激に低下します — これが**マルチモーダル干渉効果**です。([[syal-multimodal-dialogue-stem-2026|Syal, 2026]])

- OpenStaxの物理学問題では、テキストのみの正確さ約96%が画像が豊富な問題では**約74%**に低下し、これはモデル系列全体で一貫していました。([[syal-multimodal-dialogue-stem-2026|Syal, 2026]])
- **視覚処理エラー** — グラフや図からの情報抽出の失敗 — はエラー分類を支配し、最も修正可能な失敗モードです。
- 単純な構造化対話の介入（モデルに見えているものを描写させ、*観察可能な*誤読のみを物理学の答えを与えずに訂正させ、そして再プロンプトする）は、再学習なしで正確さを**約95%**まで回復させます。([[syal-multimodal-dialogue-stem-2026|Syal, 2026]])
- これは**公平性に関する懸念**です。画像が豊富な問題 — STEMにおいて深い概念的理解を築くまさにその問題 — に取り組む生徒は、現在、テキストのみの演習に取り組む生徒よりも信頼性の低いAI支援を受けています。
- **視覚的補助を読むことは、作ることよりも容易です。** GeoVAD-Benchでは、専門家による補助図を提供すると正確さが向上しました（+3.3から+7.0ポイント）が、モデルに自身の補助線を構築させるとギャップは10.0から13.5ポイント拡大しました — 2つのモデルは視覚的推論をまったく用いない場合よりも悪いスコアになりました（[[geovad-bench-visual-chain-of-thought-geometry-2026|Dong et al., 2026]]）。
- **この境界は水準ではなく、プロファイルです — そして芸術的イメージは、モデルがうまく扱える領域の外に位置します。** [[muse-vlm-artistic-image-benchmark-2026|MUSE（Zhu et al., 2026）]]は、30のオープンおよび独自のVLMを、1,174点の委託制作された美術作品にわたる12の課題で評価し、次元間での能力の広がりは、いかなる総合スコアが示唆するよりも大きいことを明らかにしました。シーン分類はほぼ成熟しています（30モデル中23が75.0超、中央値81.0）である一方、[[affective-computing|感情検出]]は39.5が上限であり、モデルが証拠を*明確に述べる*ことを求められる自由記述課題は、意味的類似度で50.90（視覚的手がかりの同定）と49.18（感情の原因推論）でした。合成的および視点依存的な推論が最も困難に失敗します — 正解が特定の横方向または縦方向の関係を定めていない場合に、90.0%および73.3%のモデルがそれでも関係を主張し、遠近法において少女を正しく配置したのは43.3%のみであり、単一項目の三つの次元すべてを解いたモデルはありませんでした。失敗は連鎖もします。誤って接地されたキャラクターが、近傍の視覚的意味論（蝶、鳥）から構築された流暢な根拠付けによって正当化されるのです — これはチューリングにおいて最も危険な結果です。なぜなら、その説明は有能であるかのように読めるからです。画像ベースの[[language-learning|言語学習]]にとって、これは、コースが実際に用いるイメージに対する次元レベルの検証を、一般的なマルチモーダルスコアを輸入するよりも優先すべきだと論じます。また、下記の接地チェックポイント — 見えたものを、そしてどこにあるかを、推論の前に述べる — を[[situated-learning|状況づけられた]]芸術的コンテンツに拡張すべきだと論じます（[[muse-vlm-artistic-image-benchmark-2026|Zhu (2026)]]）。

- **カリキュラムに即した図依存の数学では上限が低く、拒否が較正された代替手段である。** [[croteau-mllm-visual-math-reasoning-refusal-2025|Croteau & Heffernan (2025)]]は、図が課題上の決定的な制約を担う 376 の画像必須の[[math-education|中学校]]数学項目で 6 つのマルチモーダルモデルを評価しました。
画像がある場合、推論モデルの o4-mini は項目の 57.7%、o3 は 52.4% を解いたのに対し、推論しない系列は 34.0%〜42.6% でした。図を伏せると、モデルは 95.4%〜98.9% の実行で推測するのではなく拒否しました——チューターが学習者の誤りではなく文脈の欠落の信号として扱える棄権のパターンです。

実践的な設計上の含意は、マルチモーダルチューリングにおける**視覚的接地チェックポイント**です。これは、解こうとする前にシステムが見えているものを述べる意図的な段階であり、生徒または人間の監督者に知覚的エラーを訂正する機会を与えます。([[syal-multimodal-dialogue-stem-2026|Syal, 2026]])

- **写真は、描画された図よりも厳しいテストである。** 学生が撮影し、きれいなデジタル版と対にした 100 の問題において、15 の最先端モデルは 21.0〜60.0 パーセントポイントの精度を失い（平均 33.9）、監査した対になった失敗の 87.8 パーセントは知覚的なものでした——字形の読み違い、空間関係の反転、鉛筆の書き込みを印刷と取る、などです（[[gao-homework-in-the-wild-mllm-perception-2026|Gao et al. (2026)]]）。

[[ai-assisted-physics-lab-report-assessment-2026|Abreu et al.（2026）]]は先行的な制約を付け加えます。式、グラフ、単位がレポート中に現れていても、処理された文書からはまったく取得されないことがありうるため、教員との不一致は推論の失敗ではなく抽出の失敗である可能性があります — これにより、提出形式が評価設計の一部となるのです。

### 3. マルチモーダル評価と測定

マルチモーダルAIは、評価の*コンテンツ*と、それを採点するために用いられる*シグナル*の両方を広げます。

- **マルチモーダルフィードバックシステム**は、構造化されたテキスト、スライド参照、ストリーミング音声ナレーションを統合します。ある研究では、[[ai-feedback-quality|AIのマルチモーダルフィードバック]]は学習に関しては教育者のフィードバックと同等でありながら、生徒の知覚においてはそれを*有意に上回りました*。([[multimodal-ai-feedback-learning|Zhao et al., 2026]])
- **マルチモーダル項目反応推定**は、ファインチューニングされたマルチモーダルLLMを用いて、画像とテキストの問題における予測された選択肢の確率から直接、項目特性曲線（IRT / 3PL）を再構成し、マルチモーダルAIを[[educational-measurement|教育測定]]および[[item-response-theory|項目反応理論]]に結びつけます。([[multimodal-item-parameter-estimation-2026|Ormerod et al., 2026]])
- **教育的な視覚言語モデル評価**と[[mllm-scientific-visualization-literacy|マルチモーダルLLMリテラシー]]は、この分野の評価ツールキットをマルチモーダルな推論と[[visualization|可視化]]に拡張します。([[drawedumath-vlm-struggling-students-2026|Lucy et al., 2026]])([[mllm-scientific-visualization-literacy|Phuoc et al., 2026]])
- **手書きの[[chemistry-education|化学]]のマルチモーダル採点は、形式依存的である能力境界を露わにします。** [[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros & Kortemeyer]]は、296人の生徒の手書きによる一般化学の期末試験を、マルチモーダルで推論するLLMを用いて、[[rubrics|ルーブリック]]画像と1ページずつ照合して採点しました。テキストによる解答と化学反応式は確実に採点されました（正規化F1が最高）が、作図とグラフ化は*ランダムより悪く* — 背景のグリッドがAIの視覚を視覚的に妨害し、科学的な図や化学構造式の解釈は依然として困難です — これは、マルチモーダルAIの視覚が表現の多い作業に対して頑健ではないことを裏付けており、図的な項目については[[human-in-the-loop-ai|人間への委譲]]とともに用いるのが最善です（[[cvengros-grading-handwritten-chemistry-ai-2026|Cvengros et al., 2026]]）。
- **構成要素の認識と比較判定は、分離可能なスキルです。** [[cfes-p24-multimodal-slide-auditing-2026|Ma et al.（2026）]]は、六つのマルチメディア学習の原理を可逆的なスライド編集と視覚的等価性のあるシャム統制として表現し、両モデルがすべての操作、原理、修復を再現したこと（8/8）を発見しましたが、重大度の較正は完全に失敗しました（0/8）— 総合スコアではどの層が失敗するかが隠れてしまうでしょう。
- **公平性の向上は、実在化するように検証されうるものです。** マルチモーダルな注意推定器は視覚のみのベースラインをわずかに上回ったにすぎず、その性別を対象としたMAEギャップ正則化器は検証ギャップを0.02から0.005に削減したにもかかわらず、ホールドアウトされた被験者におけるギャップと最悪群エラーを増大させました — そのため、展開前にサブグループを意識した被験者レベルの反復検証が必要です（[[student-attention-estimation-fairness-2026|Fragkiadakis et al., 2026]]）。
- **マルチモーダル採点は、項目レベルの採点が遅れている場合でも、選抜の結果を再現しうます。** 10,364ページの手書きによるオリンピックおよび[[higher-ed|大学]]の答案を採点したところ、あるLLMは合計点で試験官と一致し（r = 0.93–0.96）、同じ5人の生徒をオリンピックチームに選びましたが、部分一致は70%に達しました：記録用の採点者ではなく、二次読者の証拠が必要です（[[ai-grading-handwritten-physics-2026|Pathak et al., 2026]]）。
- **図の生成は、解決されたものではなく能力のフロンティアです。** マルチモーダル出力を採点する15,246問の物理学ベンチマークでは、構造化された物理学の図を合成または編集することは、解答することよりも困難であることが判明し、主要なモデルは厳格な習熟度で70%を下回りました — これは視覚的な*制作*が視覚的な*理解*に遅れているという証拠です（[[omniphys-multimodal-physics-benchmark-2026|Chen et al., 2026]]）。

マルチモーダリティには第二の意味があります。コンテンツからではなく、学習者の身体から信号を融合するという意味です。視線追跡、EEG、皮膚電気活動、心拍変動、カメラの姿勢が、注意、関与、[[cognitive-load-theory|認知負荷]]の推定に供されます。そのセンシングの流れは[[sensor-and-gaze-analytics|センサーと視線分析]]にあり、その妥当性と同意の問題は、マルチモーダルなコンテンツが提起する問題とは異なります。

## 言語学習とアクセシブルな学習のためのマルチモーダルAI

マルチモーダルシステムはまた、アクセスと[[personalized-learning|パーソナライゼーション]]を拡張します。AIガイド付きの音声[[video-education|動画学習]]ツールは再生速度を適応させ、マルチモーダルな動画の要約を生成し、発音練習を支援します。([[ai-guided-learning-audiovideo-2026|Kawamura, 2026]]) マルチモーダルなナレッジグラフは、画像とテキストにわたって推論して教育的な課題に応えます([[multimodal-knowledge-graph-educational-reasoning|Meem, 2026]])、またマルチモーダルな表現は、モード間で情報を翻訳することで（例：テキストを音声や視覚に）[[inclusive-learning|包括的学習]]を改善します。領域適用には、手書きの数学の採点と診断([[llm-cognitive-diagnosis-handwritten-math|Kim, 2025]])、マルチモーダルなシグナルを用いた[[affective-tutoring|感情的チューリング]]([[multimodal-affective-its-presentation|Suen and Hung, 2026]])([[kar-mathbuddy-affective-math-tutoring-2025|Kar, 2025]])、専門分野におけるテキストから画像への学習([[nuclear-diffusion-text-to-image-learning-2026]])、そしてプライバシーに配慮したマルチモーダルな教室のセンシング([[privacy-aware-classroom-incident-recognition-2026|Parmar et al., 2026]])があります。Bird（2026）は、テキスト内部のマルチモーダリティの一形態を示します。ファインチューニングされたELECTRAトランスフォーマーと計算言語学的な特徴分析を融合させて英国のキーステージごとに英文学を分類したもので、融合モデル（F1 0.996）はすべての単一模態ベースラインを大きく上回りました — これは、テキスト内であっても表現形式を組み合わせることが、単一モデルのアプローチを上回りうるという証拠です。

## 課題と設計上の含意

1. **マルチモーダルのギャップを埋める。** マルチモーダルチューリングシステムは、視覚能力が頑健であると想定するのではなく、視覚的接地と構造化対話の足場かけを含めるべきです。([[syal-multimodal-dialogue-stem-2026|Syal, 2026]])
2. **マルチモーダルプロンプティングを教えうるスキルとして扱う。** AIリテラシーのカリキュラムは、モダリティ固有のプロンプティング、モード間の一貫性、マルチモーダル出力の批判的評価に対処しなければなりません。([[multimodal-prompting-ai-literacy|Hashemi, 2026]])
3. **人間の意味形成を保全する。** マルチモーダルAIは、学習者自身によるモードにわたる意味の構築と評価を、置き換えるのではなく増強すべきです。([[multimodal-learning-genai|Varga-Atkins, 2026]])
4. **評価をマルチモーダルな妥当性へ拡張する。** AIがマルチモーダルな成果物を採点または生成する際には、[[assessment-validity|評価の妥当性]]、バイアス、信頼性を検討しなければなりません。([[multimodal-item-parameter-estimation-2026|Ormerod and Kim, 2026]])([[ai-ed-evaluation|AI教育の評価（AI ed evaluation）]])
5. **公平性とプライバシーに注意する。** 画像が豊富な問題における信頼性の低い支援と、マルチモーダルなセンシングのデータ要求は、どちらも公平性とプライバシーの含意を伴います。([[syal-multimodal-dialogue-stem-2026|Syal, 2026]])([[privacy-aware-classroom-incident-recognition-2026|Parmar et al., 2026]])
6. **パイプラインをコンテンツに合わせる。** サイバーセキュリティの実験支援システムのマルチモーダルLLMは、視覚的に密度の高いスライドをよりよく処理しましたが、[[ocr-handwriting-recognition|OCR]]と言語モデルの組み合わせは、テキスト中心のスライドで大幅に低い計算コストで同等の教育的価値を提供しました。([[genai-cybersecurity-ocr-multimodal-instruction-2025|Patel et al., 2025]])
7. **複数の流れを集めることは、それらを統合することではない。** [[embodied-learning|身体化された学習]]のための AI に関する 23 研究のレビューは、マルチモーダルな仕事を 3 つの水準——並行して集められた流れ、共有されたタイムラインに揃えられた流れ、学習者の状態を推定する 1 つのモデルの中で融合された流れ——に分類し、ほとんどの研究を最初の水準に置きました。画像とテキスト、あるいは動作とテキストを、それらを決して結びつけることなく対にしていたのです。ある研究は事後的に顔の感情、視線、顔検出を揃えました。融合に最も近づいたのは、リストバンドと骨格の信号からマルコフ過程で結合状態をモデル化したもので、学習者が受け取るフィードバックに情報を与えるのではなく、セッションの後に走りました。レビューされたどのシステムも、使用中に入力を融合していませんでした（[[kim-ai-embodied-learning-review-2026|Kim and Han (2026)]]）。

## 実践への含意

教員は、図の多いチュータリングに視覚的な接地のチェックポイントを設けられます。システムが解く前に、何をどこで見ているかを描写し、学生が誤読を訂正する形です。評価設計者は、図やグラフのマルチモーダル採点がランダムを下回る一方でテキストの解答は信頼でき採点できるため、図の項目を人間のレビューに回し、最終評点を教員が持つことができます。カリキュラム設計者は、AI支援が最も弱い箇所を示せます。画像の豊富な問題では正確さが落ちるからです。教員養成者は、様態に固有のプロンプティングを教えられます。様態をまたぐ一貫性と、生成された視覚・音声出力の批判的評価を含みます。研究者は、コースが実際に使う画像について、次元の水準でマルチモーダルツールを検証でき、モデル全体の集約されたベンチマークスコアを持ち込む代わりになります。管理者は、教室センシングを採用する前に、同意とプライバシーの検討を求められます。その妥当性と同意の問題は、マルチモーダルなコンテンツが提起するものとは異なるからです。

## よくある誤解

**「マルチモーダルモデルはマルチモーダルな問題を扱える。」** 意味がテキストではなく図に担われると、精度は鋭く低下します。[[physics-education|物理学]]のチューターはテキストベースの問題には**96%**の確率で答えますが、図に意味を埋め込んだ問題では約**74%**に落ちます。これが**マルチモーダル干渉効果**です。22ポイントの能力が、まさに学科の内容が宿る場所で消えるのです。

**「プロンプトに画像を加えれば図の問題は解決する。」** 入力の様態がボトルネックではなく、干渉がボトルネックです。図を受け取りながら周囲の散文から推論するモデルは、情報を渡されても使っていません。だから誰かが二つの問題形式を比較しない限り、その失敗は見えません。

**「マルチモーダルな能力は一本のはしごなので、総合で最良のモデルが画像の多い課題にも最良である。」** 能力は課題に特有であり、一般的な[[benchmark|ベンチマーク]]で先頭に立つモデルが力の図では後れを取ることがあります。画像の多い学科で関連する試験は、意味を図に埋め込んだものです。

**「テキストのみのチュータリングの限界は厄介事であり、[[curriculum-design|カリキュラム]]の問題ではない。」** 図が問題そのものである学科、すなわち物理学、化学、幾何、工学、医学では、テキストのみのチューターの能力境界は、評価される内容の縁ではなく中ほどを横切ります。


**「モデルは答えを正しく得たのだから、問題を正しく読んだはずだ。」** 同じ問題を、きれいなデジタルコピーと学生のスマホ写真として提示します。モデルには、どちらの版を解く前にも、どの記号が互いに対応するかを示すよう求めます。[[gao-homework-in-the-wild-mllm-perception-2026|Gao and colleagues]]は、モデルが写真の中の空間的な関係をしばしば誤読することを見出しました。
