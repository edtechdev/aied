---
title: 計算論的思考
created: "2026-10-10T22:25:49-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [ai-literacy]
technology: [adaptive-learning, generative-ai, llm, prompt-engineering]
discipline: [cs education, stem education]
level: [k 12]
confidence: high
translation_of: concepts/computational-thinking
source_updated: "2026-12-15T17:05:00-05:00"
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
connected_concepts: [cs-education, stem-education, ai-literacy, k-12, prompt-engineering, adaptive-learning, llm, generative-ai, higher-ed, educational-robotics, game-based-learning, project-based-learning, physics-education, scaffolding, critical-thinking, teacher-education, simulation, socratic-method, misconceptions, agentic-ai]
connected_articles: [ai-pbl-computational-thinking-2026, computational-thinking-ai-agent-creation, reshaping-cs-education-genai, prompt-problems-nl-programming-mistakes, llm-computational-thinking-physics-2026, hashmi-socratic-physics-chatbot-2025, visual-query-tracer-declarative-logic-learning, llm-intervention-design-cs-review, academic-league-of-ai-2026, ai-play-framework-early-childhood-2026, edusim-llm-robotic-simulation-education-2026, computational-thinking-educational-robotics-secondary-2026, microbit-robotics-machine-learning-teacher-training-2026, chat-debugging-human-ai-collaboration-circuits, student-misconceptions-conditionals-loops-taxonomy, genai-oop-programming-assessments-2026, game-based-gamified-robotics-education-review-2026, solving-vs-evaluating-genai-solutions, zhang-ct-ai-training-test-2026, computational-thinking-aica-2026, ai-writes-code-student-writes-model-2026, code-to-learn-genai-artifact-construction-2026, astor-computational-thinking-meta-review-2026, tsingidou-ct-robotics-kindergarten-2026, praise-non-programmer-ai-model-implementation-2026, koraneekij-codecraft-computational-thinking-2026, muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026, huang-ai-literacy-vocational-problem-solving-2026, gutierrez-genai-pedagogical-agent-esd-scoping-review-2026, kaya-preservice-elementary-ai-teaching-efficacy-2026, rahimi-shaping-driven-language-learners-learning-2026]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **計算論的思考(Computational Thinking)** — 問題の分解、パターン認識、抽象化、アルゴリズム設計を含む問題解決のアプローチです。[[ai-education|AI教育]]において、計算論的思考はAIシステムを理解するための前提であると同時に、AIツールが発達を支援できるスキルでもあります。

## 考えるための問い

- 問題を部分に分解し、パターンを見つけ、本質を抽象化し、手順を設計することで問題を解くとき、あなたはコンピュータがなくてもすでに計算論的思考を行っています。最近それをどこで行ったでしょうか。
- よくある思い込みとして、計算論的思考はコーディングや「コンピュータリテラシー」と同じだというものがあります。それらはどのように異なり、なぜその違いが教え方にとって重要なのでしょうか。
- 研究によれば、AIの提案を評価する能力を制限しているのは、AIツールそのものではなく、学生の基本的な概念の欠落です。学習者はAIの出力を批判的に評価するために、何をすでに理解している必要があるでしょうか。
- 計算論的思考は[[learners|学習者]]をAIの出力の受動的な消費者から、AIを使った構築・批評・設計へと移行させるべきだと主張する人もいます。学生を消費者ではなく生産者として扱う教室は、実際にはどのようなものでしょうか。
- 生成AIは今や学生の計算論的思考の成長を採点できます。しかし人間もAIも、最も難しい構成概念であるシステム思考に苦戦しています。[[assessment|評価]]の自動化はどこで止めるべきで、それはなぜでしょうか。
- ロボティクスの研究では、計算論的思考は概念が明示的にされ、[[curriculum-design|カリキュラム]]に対応づけられたときにのみ発達し、孤立した技術演習として扱われた場合には発達しないことが分かっています。下にある思考に名前をつけずに「技術スキル」を教えることのリスクは何でしょうか。

## はじめに

## AI時代の教室におけるCT

ナレッジベースの関連記事は、次の中心的な主張に収斂しています。計算論的思考(CT)は、学生がAIと批判的に関わるために必要な概念的基盤であり、同時に、よく設計されたAI支援学習によって最も直接的に深化させられるスキルでもあります。以下、証拠はリンクされた記事に基づく4つのテーマに分類されます。

- **AIリテラシーと批判的関与の基盤としてのCT。** 複数の研究が、CTこそが学習者にAIの出力を消費するだけでなく評価させるものであることを示しています。[[chat-debugging-human-ai-collaboration-circuits|チャットデバッグの研究]]では、[[undergraduate-education|学部生]]がLLMの助けを借りてアナログ回路をデバッグした際、制限要因となったのはツールではなく、*基本的な概念と批判的思考の欠落*でした。AIの提案を判断するために必要な中核的な考えを学生が欠いていたためです。[[llm-intervention-design-cs-review|LLM介入デザインのレビュー]]も同様に、[[cs-education|CS教育]]における構文の習熟から計算論的思考への推進こそが、効果的な介入を「ツールへのいら立ち」から分かつものであると結論づけています。[[early-childhood-elementary-ai-education|幼児期]]においては、[[ai-play-framework-early-childhood-2026|AI-Playフレームワーク]]が、「AIは部品から作られたシステムである」「AIは例から学ぶ」と子どもに教えることで、非接続型で遊び中心の[[ai-literacy|AIリテラシー]]を構築しており、これは発達的に裏づけられたCTの第一層です。そして[[academic-league-of-ai-2026|AIアカデミックリーグ]]は、[[project-based-learning|プロジェクトベース学習]]を通じてCTを現実の市民的AIプロジェクトに結びつけ、実践に[[ai-literacy|AIリテラシー]]を埋め込んでいます。これらを合わせると、CTはAIリテラシーの転移可能な認知的核であることが示唆されます。

- **CTの担い手としての教育ロボティクス。** ロボティクスは、[[k-12]]と[[stem-education|STEM教育]]全体でCTを発達させる文脈として最も研究されています。[[computational-thinking-educational-robotics-secondary-2026|中等教育の研究]]は、教育ロボティクスが[[problem-solving|問題解決]]と批判的思考を高めるのは、CTの概念が明示的にされ、孤立した技術演習としてではなく[[stem-education|STEAM]]カリキュラムに対応づけられたときに限ると論じています。[[game-based-gamified-robotics-education-review-2026|95件の研究のシステマティックレビュー]]は、ロボティクスがCT・[[creativity|創造性]]・問題解決を育むこと、そして[[game-based-learning|ゲームベース学習]]は非公式の場に適し、ゲーミフィケーションは公式の教室を支配し、プロジェクトベース学習を支えることを確認しています。[[microbit-robotics-machine-learning-teacher-training-2026|教員養成の証拠]]は、Micro:bitとロボットと[[machine-learning|機械学習]]を統合した介入が、初等教員養成において有意なCT知識の伸び(d = 0.638)を生んだことを示し、将来の教員がCTを教えられるようロボティクスを組み込むべきだと論じています。LLMは参入障壁をさらに下げられます。[[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]]はLLMとロボットシミュレーションを結びつけ、初学者が自然言語でロボットを操作できるようにすることで、低レベルのコーディングなしにCTを組み込んだロボティクスを利用可能にしています。
- **「より有能な同僚」としてのAIは、資源の乏しいロボティクス授業でCTを担うことができる。** ナイジェリアの103名の1年生学部生を対象とした14週間の準実験では、AI支援の[[problem-based-learning|問題ベース学習]](ChatGPTとTeachable Machineを、[[sociocultural-learning|発達の最近発達領域]]の中に置いたもの)が、事後テストにおける計算論的思考とロボットプログラミングの[[learning-gains|達成度]]で従来の教授を上回り、性別による調整効果は見られませんでした([[ai-pbl-computational-thinking-2026|AI-PBLロボティクス研究(2026)]])。

- **CTの評価と発達のための道具としてのLLM。** [[generative-ai|生成AI]]はCTを測定し足場をかけるための拡張可能な方法を提供します。[[llm-computational-thinking-physics-2026|物理のCT評価研究]]は、LLMが大規模な[[physics-education|物理教育]]コースにおいて、データの実践と計算による問題解決の実践における成長の採点で人間の評価者と同様の結果を示せることを明らかにしました。一方で、人間もLLMも、より複雑なシステム思考の構成概念には苦戦し、これが自動化の明確な境界を示しています。[[visual-query-tracer-declarative-logic-learning|視覚的クエリトレーシング]]は、[[visualization|視覚化]]が抽象的な計算にどう足場をかけられるか、すなわちCTの発達を支える直観をどう構築できるかを示しています。[[student-misconceptions-conditionals-loops-taxonomy|条件分岐とループの誤概念の分類]]は、[[scaffolding|足場かけ]]と自動化された誤概念検出のための細粒度の標的を提供し、[[misconceptions|誤概念]]につながっています。ただし、これらのツールが最も効果を発揮するのは、[[pedagogy|教授設計]]が主導する場合です。[[llm-intervention-design-cs-review|CSのレビュー]]は、足場をかけた[[feedback|フィードバック]]を伴う学期を通じた「バーチャルチューター」設計が一貫してCTを改善した一方で、構造化されていないツールへのアクセスはいら立ちを増したことを見出しました。

実装が自動化されると、永続的なコンピテンシーは移ろいます。あるワークショップ報告は、教えるべきスキルとして抽象化、計算論的思考、そして「検証スペクトラム」を挙げ、約1,000人の学生を対象とした試験を引用しています。そこでは無制限のGPT-4アクセスが練習成績を48%向上させた一方で、AIを差し止めた後の試験の得点は17%低下しました([[reshaping-cs-education-genai|Lee et al. (2026)]])。

- **K-12、教員養成、評価の再設計にわたるCT。** CTは[[k-12]]から[[higher-ed|高等教育]]までの全域に広がり、評価を組み替えつつあります。幼児教育の端では、AI-PlayがCTとAIリテラシーを就学前〜2年生の学習者と非技術系の家庭にまで広げています。大学の端では、[[genai-oop-programming-assessments-2026|OOP評価の研究]]が、2026年のGenAIシステムが本物のプログラミング試験で平均的な学生を上回る一方で、インターフェース、抽象クラス、継承ではまだ失敗することを見出しました。これらは反復的に現れる概念的ギャップであり、CTがどこで自動化が困難であり続けるかを正確に示しています。[[solving-vs-evaluating-genai-solutions|ランダム化A/Bクロスオーバー研究]]は、評価と批評のタスクが生成と同等の成果を生むことを示し、欠陥のあるAI解を判定することでCTを鍛えられることを示唆しています。ただし伸びには意図的な足場が必要です。これらすべてを支えるのは教員です。microbitの研究はCTの教授を[[teacher-education|教員養成]]に直接結びつけ、[[hashmi-socratic-physics-chatbot-2025|ソクラテス式チャットボットの研究]]は、CTが要求する正確な問題定式化を測定可能なコース成績に結びつけています。

- **検証済みの尺度が、CTが最も難しい場所を特定する。** エビデンス中心設計を用いて作られ、461名のAIプログラミング学生を対象に項目応答理論で検証された34項目の計算論的思考テストは、難しさがシラバス全体に均等ではなく、データ表現、論理演算子の順序づけ、ループ構造に集中していることを示しました([[zhang-ct-ai-training-test-2026|Zhang & Zhang (2026)]])。
- 測定方法の選択が結論を左右します。計算論的思考と批判的思考の項目では、同一構成概念の23組中13組で結論が食い違うか混在しており、自己報告式のCT調査とタスクベースの測定はしばしば一致しません([[same-construct-same-conclusion-self-report-vs-performance-2026|Fan et al. (2026)]])。
- 計算論的思考は傾向(ディスポジション)としても測定されます。5年生を対象とした3週間のゲーム研究では、調整後の[[self-report-measures|自己報告]]CT傾向がGenAIクラスで高く、4.325対4.037でした(p = .046、partial eta-squared = .052、n = 78)。アルゴリズム知識のテストでは両クラスに差が出ず(80.7対74.9)、傾向の測定と知識の測定は異なる構成概念を捉えていました([[zhou-genai-contextual-games-computational-thinking-2026|Zhou et al., 2026]])。

下位スキルのプロファイルは、プレ・ポスト設計が報告する単一のCTスコアを複雑にします。[[koraneekij-codecraft-computational-thinking-2026|Koraneekij and Khlaisang (2026)]]は、計算機分野以外のタイの学部生28名を対象に、5段階の[[design-thinking|デザイン思考]]サイクルとローコードのアプリ構築を組み合わせた3時間のセッションを8週間にわたって実施し、プロジェクトの成果を[[rubrics|3段階のルーブリック]]で採点しました。計算論的思考の平均は第1セッションの1.13から1.80、さらに2.49へと上昇し、アルゴリズム的思考が平均2.08で最も強い要素となり、1.46から1.93、2.86への軌跡をたどりました。論理的思考の平均は1.54で、最初の2セッションではほとんど動かず(1.04から1.29)、第3セッションで2.29に達しました。これは、ある構成要素の伸びが他の要素も伸びたことを意味しないという注意を促しています。

## CTの実践としてのシステム思考

システム思考は、Weintropらが数学と科学のために開発した計算論的思考の分類体系における四つの領域の一つであり、データの実践、計算による問題解決の実践、モデリングとシミュレーションの実践と並ぶものです。その定義は正確です。**システムの境界を定義し、微視的な相互作用を巨視的な振る舞いへと統合する能力**。それは学習者レベルの認知的容量、つまりシステムについて推論する方法であり、[[learning-environments-as-systems|学習環境をシステムとして捉えること]]という環境レベルの立場とは区別されます。

また、評価が最初に崩れるのがこの領域でもあります。[[llm-computational-thinking-physics-2026|Savage, Shanker, Michlitsch, and Rebello (2026)]]は、入門計算物理学コースにおける936名学生の記述式説明をこの分類体系に照らしてコード化し、10名学生（60件の回答、Fleiss' κ = 0.53）で人間のベースラインを較正した後、50名学生（300件の回答）を多数決でコード化しました。学生の伸びが最も大きかったのはデータの実践であり（p < 0.001, d = 1.03）、計算による問題解決（d = 0.52）とシステム思考（d = 0.45）で中程度の伸びがありました。しかし、システム思考は人間にもモデルにも最も信頼性の低い構成概念でした。人間の一致κ = 0.51、LLMのκ = 0.48に対し、データの実践はκ = 0.90、モデリングとシミュレーションはκ = 0.78でした。著者らの読みでは、この難しさはモデルの欠陥ではなく構成概念の複雑性に由来します。要素を特定すること*かつ*それらの相互作用と帰結を説明することを求める多要素の構成概念は、明確に定義された構成概念よりもコード化が難しいのです。モデリングとシミュレーションでd = 0.00だったのは、別の理由、すなわち天井効果によるものでした。教授前の平均がすでに2満点中1.62であったため、その項目は成長ではなく基礎的知識を測定していたのです。

実践的な含意は、モデルの問題ではなくルーブリック設計の問題です。彼らの推奨は、システム要素の特定を、それらの要素がどう相互作用するかの説明とは別に採点されるようルーブリックを書き直すこと、そして統合的な構成概念に対する自動化された一致の低さを、自動化を放棄するのではなく道具を修正するよう図るサインとして読むことです。これは、[[rubrics|ルーブリック]]研究が採点の側から到達するのと同じ動きです。較正するのはモデルではなく道具なのです。

この構成概念は物理学を越えて広がります。[[muniz-samayoa-genai-erosion-critical-democratic-citizenship-2026|Muñiz and Castro Samayoa (2026)]]は、システム思考をAounが*ロボットに代替されにくい（robot-proof）*と呼ぶ能力の一つに数えます——批判的思考、システム思考、文化的敏捷性——実践が築き、委任は築かない能力です。[[huang-ai-literacy-vocational-problem-solving-2026|Huangら (2026)]]は、自身の「系統的思考」という構成概念をそれと対比して境界づけます。彼らのものを狭い四次元の測定（構造化、推論、優先順位づけ、統合）として扱い、広い意味でのシステム思考と呼ぶことは明確に避けているのです。そして[[gutierrez-genai-pedagogical-agent-esd-scoping-review-2026|Gutierrez, Govea, and Valencia-Silva (2026)]]は、関与はシステム思考ではないと警告しています。この区別は、あるルーブリックが、そのルーブリックが測るよう書かれていない能力を認定するために使われるときに重要なのです。

## CTと、AIの消費者から生産者・創造者・設計者への移行

AI時代のCTの中心的な目標は、学生と教員をAIの出力の*受動的な消費*を超えて、AIと共に、またAIのために*創造し、構築し、設計する*ことへと導くことです。この課題はCTを構成主義的学習(作ることによる学習)と一致させます。研究は、この生産者/創造者/設計者への転回をますます明示的にしています。[[ai-writes-code-student-writes-model-2026|モデル著者性の研究]]は、GenAIを使った構築による学習を、測定可能な「モデル著者性」の過程として捉え直します。すなわち、学生はAIが生成したコードや答えを消費するだけでなく、AIモデルを書き、デバッグし、反復するのです。[[code-to-learn-genai-artifact-construction-2026|CtL-GenAIフレームワーク]]は、これをGenAI時代の[[constructivist|構成主義]]として具体化し、学生がAIと共に構築する生成物をCT発達のエンジンとして扱います。[[computational-thinking-ai-agent-creation|AIエージェント作成によるCT]]は、AIエージェントを単に使うのではなく設計することが、分解、抽象化、アルゴリズム的推論を直接に鍛えることを示しています。

新しいメタ分析的な証拠はこの像を鋭くします。[[astor-computational-thinking-meta-review-2026|128件のCTシステマティックレビューのメタレビュー]]は、この分野がCTを、問題を解くために計算的なステップとアルゴリズムを使う抽象モデルによる推論としての統一的定義に収斂しつつあることを見出しています。これはまさに、生産志向の学習が要求する種類の、答えを消費するのではなくモデルを構築する思考です。[[tsingidou-ct-robotics-kindergarten-2026|幼稚園のCTロボティクス研究]]は、幼児期の学習者でさえ、問題ベース学習、[[storytelling-in-education|物語]]、足場かけを用いたロボットを使った遊び中心の構築を通じて生産者になることを示しています。これは技術を操作するだけでなく構築するものとして見るための発達的な第一歩です。そして[[solving-vs-evaluating-genai-solutions|評価と批評の研究]]は、欠陥のあるAIの解を判定しデバッグすることでCTを鍛えられることを実証しています。これは受動的消費の罠に抗する、AIの出力に対する生産者の態度です。

実践的な帰結は、CTの教授は、学習者ができあがった解を受け取るのではなく、*AIで何かを作る* — モデルを書き、エージェントを構築し、生成物を作り、AIの出力を批評する — ように設計されるべきだということです。これはCTを深化させると同時に、[[ai-literacy|AIリテラシー]]を単に概念的であるだけでなく、参加型で創造的なものとして築きます。教員は、AIツールを使うことからAIで強化された学習活動を設計することへと移行するための支援を必要とします([[teacher-role|教員の役割]]と[[professional-training|専門的研修]]を参照)。

CT 1.0／CT 2.0 の区別は、そうしたコースのための設計上の点検項目です。Tedre らによる2021年の枠組みは、規則に基づく中核——抽象化、分解、アルゴリズム——を保ったまま、データ駆動型の実践を加えます。すなわち、データを整えてラベルづけし、目的に合わせてモデルを訓練することです。[[kaya-preservice-elementary-ai-teaching-efficacy-2026|Kaya ら（2026年）]]は、その両半分を10の活動にわたって扱う5週間の教員養成モジュールを組みました。Scratch と Zoombinis、Finch ロボット、Code.org の AI for Oceans、Teachable Machine、そして[[ethics|倫理]]についての振り返りです。このモジュールは、39人の[[primary-education|初等]]教員養成課程の学生について、AIを教えることへの自信を大きく高めた一方、教えることが学習者の成果を変えるという信念は横ばいのままとどめました。モデルを作ることと、他の誰かにモデルの作り方を教えることは別のコンピテンシーであり、モジュールは前者を供給できても後者には届かなかったのです。

他者のモデルを再利用することも、生産者の態度に属します。公開されたAIモデルの実装 — 選択、インストール、実行、検証 — は、想定される各失敗に対する代替経路を備えた、習得可能な構造化された技能として教えることができ、プログラミングの背景を持たない[[chemistry-education|化学]]の学士課程(BSc)学生3名が、4か月以内に酵素-基質予測モデルを再現し、拡張しました([[praise-non-programmer-ai-model-implementation-2026|Achterweust et al. (2026)]])。

## 実践への含意

教育者にとって一貫したメッセージは、CTは受動的なAI利用ではなく、*明示的で、足場をかけられ、観察可能な*関与によって発達するということです。ロボティクスに、カリキュラムへの明示的なCT概念の対応づけを組み合わせましょう。LLMを[[simulation|シミュレーション]]、自然言語による操作、CTの成長の拡張可能な評価に使いながら、システム思考のような構成概念については人間の判断を確保しましょう。そして、評価を、生の生成よりもAIの出力の評価と診断を重視するよう再設計しましょう。設定が何であれ — 幼児期の非接続の遊び、[[secondary-education|中等教育]]の[[stem-education|STEM 教育]]のロボット、[[higher-ed|高等教育]]のバーチャルチューター — 活動を、学生が完成した解を受け取るのではなく、分解、パターン、抽象化、アルゴリズムについて考えなければならないように構造化しましょう。

## 関連概念とのつながり

計算論的思考は、[[ai-literacy|aIリテラシー]]と[[critical-thinking|批判的思考]]の下に共有される認知的基盤であり、[[cs-education|cS教育]]と[[k-12]]のコンピュータ教育のカリキュラム的中核であり、[[educational-robotics|教育におけるロボット]]、[[game-based-learning|ゲームに基づく学習]]、[[project-based-learning|プロジェクト基盤型学習]]が最もよく奉仕するよう設計されるべき概念的標的です。それは、[[llm|大規模言語モデル]]と[[generative-ai|生成AI]]が足場かけの道具として使われるときに深化し、学生の誤概念の分類とCTを意識した評価が測定を目指すスキルです。教員は[[teacher-education|教師教育]]と[[professional-training|職場学習]]を通じてそれを育て、[[physics-education|物理教育]]や広く[[stem-education|STEM]]を含む領域を越えて移転します。

- **計算論的思考はAIアシスタントによる学習を予測する。** [[computational-thinking-aica-2026|8年生の学生]]で計算論的思考が高い者は、低CTの同輩を有意に上回る成績をAIコーディングアシスタントのコースで収め、答えの取得ではなく理解のためにアシスタントを用いました。

## よくある誤解

- **「AIは計算論的思考を不要にする」。** [[chat-debugging-human-ai-collaboration-circuits|チャットデバッグの研究]]では、学部生がLLMの助けを借りて回路をデバッグしたとき、制約要因となったのはツールではなく、**基本的な概念と批判的思考の欠落**でした。CTこそが、学習者に出力を受け入れるのではなく評価させる能力であり、それはAI支援をそもそも使えるものにする能力そのものです。
- **「AI支援は資源の乏しい環境で条件を均す」。** それは条件次第で可能です。**ナイジェリアの1年生学部生103名を対象とした14週間の準実験**では、AI支援の問題ベース学習(ChatGPTとTeachable Machine)が成果を生み、他の支援がないところでは「より有能な同僚」としてのAIがCTを担います。しかしそれは構造化された介入についての知見であり、学生に[[conversational-ai|チャットボット]]を渡すことの性質ではありません。
- **「LLMはCTを信頼できる形で評価できない」。** [[llm-computational-thinking-physics-2026|物理のCT評価研究]]は、LLMが大規模履修コースにおいて、データの実践と計算による問題解決の実践の成長を採点する際に**人間の評価者と同様の結果を示せる**ことを見出しました。CT評価の規模拡大を妨げてきたのは評価者の処理能力であり、その制約は和らぎつつあります。それにより設計上の問いは、評価指標が従順さではなくCTを測っているかどうかへと移ります。
- **「CTはロボティクスがたまたま教えるコーディング技能である」。** **95件の研究の[[meta-analysis-systematic-review|システマティックレビュー]]**は、ロボティクスがCT、創造性、問題解決を育むことを確認する一方で、**設定が成果を調整する**ことも示しています。[[game-based-learning|ゲームベース]]の実施は非公式の場に適し、ゲーミフィケーションは公式の場では異なります。CTは不均等に転移する実践の集合であり、転移の主張には実際に用いた課題設計が必要です。
