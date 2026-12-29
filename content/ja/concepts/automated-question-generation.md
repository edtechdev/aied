---
connected_resources: [teacherserver]
title: 自動問題生成
created: "2026-10-10T22:09:46-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
technology: [adaptive-learning, educational-nlp, generative-ai, llm, personalized-learning]
assessment: [assessment, automated-assessment, automated-question-generation, educational-measurement, formative-assessment]
page_kind: [evaluation]
confidence: high
methods: [ai-ed-evaluation]
translation_of: concepts/automated-question-generation
source_updated: "2026-12-16T15:45:00-05:00"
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
connected_concepts: [llm, generative-ai, educational-nlp, automated-assessment, automated-essay-scoring, assessment, formative-assessment, adaptive-learning, personalized-learning, knowledge-tracing, student-modeling, rag, human-in-the-loop-ai, educational-measurement, item-response-theory, hallucination-risk, ai-ed-evaluation, benchmark, scaffolding, intelligent-tutoring, ai-education]
connected_articles: [genai-medical-education-transformation-review-2026, assessing-quality-ai-generated-exams-field-2025, generate-then-validate-question-gen, kt4eqg-personalized-question-generation, llm-question-generation-deaf-hard-of-hearing-2026, llm-educational-question-cognitive-depth, slidesqaqa-pedagogical-question-generation, code-gen, nsmq-riddles-science-math-benchmark, taklif-ai-interest-based-personalized-assignments, llm-difficulty-calibration-programming-exams-2026, self-referential-l2-writing-llm-assessment, cross-dataset-bloom-question-classification, llm-chatbots-cs-multiple-choice, socratic-tests-conversational-assessment, llm-turing-test-italian-legal-exams-2026, razavi-powers-item-difficulty-llm-2026, proiqa-math-item-quality-assessment-2026, colearn-agentic-tutor-co-learning-loop-2026, automated-constructive-assessment-hdr-llm-2026, student-llm-use-ai-question-difficulty-data-science-2026, bloom-classifier-ai-assisted-questions-2026, vogt-ai-mcq-recognition-medical-assessment-2026, rodemer-ai-generated-mcq-chemistry-assessment-2026, islam-human-vs-ai-sba-dental-2026, cassano-llm-mcq-video-transcripts-2026, pugh-cognitive-model-mcq-clinical-reasoning-2026, tan-llm-homogenization-teaching-2026, chen-geometry-diagram-item-models-2026, christ-edumath-standards-aligned-math-word-problems-2026, crk-evaluating-instrumental-quality-llm-generated-2026, boufrikha-evaluation-three-artificial-intelligence-chatbots-2026, jones-qgen-live-lecture-questions-2026]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **自動問題生成（AQG）** — 教材や学習目標から、[[llm|大規模言語モデル（LLM）]]などのAI、特にNLPを用いて、[[assessment|教育評価]]問題（多肢選択、短答、穴埋め、コーディング、実技問題）を自動的に生成することです。AQGは[[formative-assessment|形成的]]な小テスト、アダプティブな練習問題、練習用項目を大量に生成することで、規模をもった評価を可能にします。ただし、項目の種類によって品質は大きく異なり、幻覚（ハルシネーション）に基づく問題や難易度の調整が不十分な問題を避けるために検証が必要です。AQGは[[automated-assessment|自動評価]]の中核的な構成要素であり、[[adaptive-learning|適応学習]]と[[personalized-learning|パーソナライズド・ラーニング（個別最適化学習）]]の重要な実現手段です。

## 考えるための問い

- 自動問題生成は教材から大量の評価項目を生成しますが、このページでは項目の種類によって品質が大きく異なることを警告しています。読み進める前に、AIが最も確実に生成できると思う項目の種類は——多肢選択、短答、それともコード問題——のどれでしょうか。その理由も考えてみてください。
- 中心的な課題は品質管理です。LLMは事実として誤った問題を生成しうます。あるパイプラインでは、生成→検証→改善のループを追加することで、ハルシネーションを62%削減しました。AIに自分の生成した問題を検証させることが、単に自分の出力を追認するだけではなく、なぜ意味のある形で問題の質を高めうると考えられるでしょうか。
- [[research-methods-aied|研究]]によれば、生成された問題は、高次の学習成果を意識して設計しない限り、低次の思考（想起）に偏りがちです。AIで練習問題を作るとしたら、それが本当の理解を鍛えているのか、それとも単なる暗記を促しているだけなのか、どのようにして見分けるでしょうか。
- 難易度の調整は重要です。AIの難易度推定は生徒の成績と強く相関しますが、このページでは高リスクな用途での誤用を戒めています。AIが「適切な難易度」と判断した問題であっても、特定の学習者にとって問うべきでない問題となるのは、どのような場合でしょうか。
- [[accessibility|アクセシビリティ]]を考慮した生成では、聴覚障がい者（Deaf and Hard of Hearing）の[[learners|学習者]]に向けて調整された問題が、対象となるコミュニティとの協働の中で洗練されていきます。この例は、なぜ問題生成を純粋に技術的な、あるいは内容だけの問題として扱うことができないのか、どのようなことを示唆しているでしょうか。

## はじめに

自動問題生成が重要であるのは、評価項目を手作業で作成するコストが高く、AIがそれを迅速かつ大規模に生み出せるからです。しかし、研究が示しているように、生成された項目は正確性、関連性、難易度について検証される必要があり、項目の種類（多肢選択、短答、コード問題）によって、どれだけ確実に生成できるかが異なります。したがって、AQGは[[generative-ai|生成的AI]]、[[educational-nlp|教育NLP]]、[[educational-measurement|教育測定]]の交差点に位置します。

実際上の限界もあります。削減効果は「AIが問題を書く」という言い方が示唆するよりも狭い範囲にとどまります。歯学部教員8名から得られた150組の対応ペアでは、項目の最終化に要する時間が1項目あたり6.0分から1.0分へと短縮され、5.1分の削減となりました（95% CI 4.6～5.7、d = 3.79）。この計測は使用可能な草稿が得られた時点から行われ、アップロード、レイテンシ、生成の失敗、破棄された草稿は除外されています（[[islam-human-vs-ai-sba-dental-2026|Islam et al. (2026)]]）。計測された効果はレビュー作業の短縮であるため、エンドツーエンドの削減効果は、計測時間の外側にある作業に左右されます。

## 問題生成のアプローチ

このナレッジベースの研究は、いくつかのアプローチを示しています。

- **生成してから検証するパイプライン：** [[generate-then-validate-question-gen|Generate-Then-Validate]]は、生成→検証→改善のループを導入したもので、直接生成と比較してLLMのハルシネーションを62%削減し、[[stem-education|STEM]]のデータセットで89%の精度を達成し、関連性を23%改善しました。検証ステップは無効または低品質な項目を除外し、失敗した項目は修正プロンプトによる再生成を引き起こします。
- **知識追跡に基づく生成：** [[kt4eqg-personalized-question-generation|KT4EQG]]は、[[knowledge-tracing|知識追跡]]に導かれて個人に合わせた練習問題を生成し、一般的な問題ではなく、各学習者の知識状態に合わせて項目を調整します。
- **診断的ラベルとしての誤概念に基づく妨害選択肢：** [[colearn-agentic-tutor-co-learning-loop-2026|CoLearn（He et al., 2026）]]は、各妨害選択肢を単一の抽出された誤概念に対応づけ、正解の選択肢をちょうど一つだけに定めることで、診断対象が組み込まれた形で項目を生成し、その後[[llm|大規模言語モデル（LLM）]]を呼び出すことなく決定論的に採点できるようにしています。著者らの実際の運用環境では、1ラウンドあたり約7.6秒、およそ\$0.005で済み、LLMによる採点を行う短答ラウンドの約32秒、約\$0.015と対照的でした。ただし、この対応づけは背後にある誤概念ラベルの質に依存しており、抽出された[[misconceptions|AIに関する誤概念]]が対象の誤概念と一致したのはF1 ≈ 0.56であり、項目の選択が実際に弱いスキルに当たっていたのは0.72の割合でした。
- **認知的深さを意識した生成：** [[llm-educational-question-cognitive-depth|LLM生成問題の認知的深さの評価]]は、生成された項目が[[critical-thinking|高次の思考]]（創造、評価）を引き出しているのか、それとも単なる暗記にとどまっているのかを検討し、[[bloom-taxonomy|ブルームの分類法]]や[[educational-measurement|教育測定]]に結びつけています。
- **繰り返し評価のための誤り埋め込み型ケース問題：** [[automated-constructive-assessment-hdr-llm-2026|Takahashi et al.（2026）]]は、新しい階層的診断的推論（HDR）問題——生徒が見つけて説明しなければならない、意図的に誤りが埋め込まれた短いケース——を生成し、GPT-4oが作成した項目が人間作成の項目と内部一貫性（両者でCronbachのα = 0.78）と難易度で同等であったことを見いだし、100人の参加者を対象にフィッシャーの正確検定を行い、得点分布に有意な差は認められませんでした。この形式は[[critical-thinking|高次の思考]]の要求と制約された回答を組み合わせることで、回答が収束し採点が再現可能になります。生成の動機は項目の再利用です。一つのケースを再利用すると記憶と回答の再利用を招きますが、構造的に等価でありながら文脈的に異なる生成ケースを用いることで、再測定における項目バイアスを抑制します。
- **[[pedagogy|教授法的]]なパイプライン：** [[slidesqaqa-pedagogical-question-generation|スライドデッキからのQ&A生成]]は、教材から教授法的に健全な問題を生成するための多段階パイプラインを用います。
- **アクセシビリティを考慮した生成：** [[llm-question-generation-deaf-hard-of-hearing-2026|Chen et al.]]は、[[inclusive-learning|聴覚障がい者（Deaf and Hard of Hearing）の学習者]]向けのLLMを用いた問題生成システムを設計し、映像の中で視覚的・感情的に困難な瞬間を狙った「視覚的」「感情的」質問方略を導入し、対象となるコミュニティとの反復的な協働によって問題を洗練させ、言語的なアクセシビリティを確保しています。
- **RAGを用いた人間参加型システム：** [[code-gen|CODE-GEN]]は、[[rag|検索拡張生成]]と[[human-in-the-loop-ai|人間参加型（human-in-the-loop）]]のレビューを組み合わせて、[[automated-assessment|多肢選択式評価]]を生成します。
- **文字起こしから項目へのパイプライン：** [[cassano-llm-mcq-video-transcripts-2026|Cassano 他（2026）]]は、動画の文字起こしをトピックごとに分割し、概念を Essential、Supporting、Organizational に抽出・分類して、本質的な概念ごとに GPT-4o で多肢選択問題を一つ生成します。プロンプトには Item-Writing Flaws チェックリストが埋め込まれており、後から適用するフィルタではなく、生成の制約になっています。
- **教師が確認する制約としての標準準拠：** EDUMATH は小学校の数学の標準に準拠した文章問題を生成し、教師の注釈を用いて品質分類器とより小さなオープンモデルを訓練します。学生はその問題を人間が書いた問題と同程度の割合で解き、カスタマイズされた版を好みました。つまり標準準拠と教師のレビューは、事後的なフィルターではなく生成パイプラインの一部になっています（[[christ-edumath-standards-aligned-math-word-problems-2026|Christ et al. (2026)]]）。
- **[[benchmark|ベンチマーク]]と評価：** [[nsmq-riddles-science-math-benchmark|NSMQ Riddles]]は、問題生成システムや推論システムを評価するための、科学・数学のなぞなぞからなるベンチマークを提供します。
- **個々の提出物に条件づけられた生成：** [[islam-personalized-viva-questions-blooms-taxonomy-2026|Islam, Datta, and Chowdhury（2026）]]は、トピック、教科書、項目バンクからではなく、一人の学生自身の課題から項目を生成します。ブルームの水準は順序づけの制約として働き、質問が行われる前に教員のレビューという関門があります。学生固有の錨が、これを[[knowledge-tracing|知識追跡]]や誤概念に基づくアプローチから区別します。項目は、学生が実際に生み出した作業に結びついているのです。項目の質は別の主張であり、この研究はそれを検証していません。

## 検証と品質

AQGにおける中心的な課題は**品質管理**です。
- **幹（問題文）ではなく解くプロセスを評価する：** [[proiqa-math-item-quality-assessment-2026|ProIQA]]は、項目の品質審査は専門家の行いに従うべきである——つまり解法をシミュレーションすること——だと主張し、項目ごとにLLM生成の推論木を構築して90.38〜97.80%の数学的正確性で検証し、その依存構造を幹のみの表現と併せてグラフ[[machine-learning|ニューラルネットワーク]]で符号化しています。概念評価で7.5%、難易度推定で6.3%、能力評価で19.5%の平均的な改善を第2位の手法に対して報告しており、誤差分析では注目すべき失敗モードを挙げています。論理的には正しいが構造的に浅い推論木は、難しい項目を易しく見せてしまう、というものです。

- **ハルシネーションのリスク：** LLMは事実として誤った問題を生成しえます。[[generate-then-validate-question-gen|Generate-Then-Validate]]は、専用の検証フェーズがこれを大幅に減らすことを示しており、[[hallucination-risk|ハルシネーションのリスク]]は全体を通じて認識されている懸念事項です。
- **概念の抽出こそが本当のボトルネックである：** [[cassano-llm-mcq-video-transcripts-2026|Cassano 他（2026）]]では、生成された 15 項目（5.84%）が完全に誤りと評定され、そのすべてが問題の作成ではなく、先行する概念抽出の段階に由来していました。したがって、生成の前に概念リストを見直せば、損害の大半を捉えられます。
- **妨害選択肢の質は、繰り返し現れる弱い次元である。** 8つの生成構成から得たカザフ語の48項目を通じて、専門家は妨害選択肢を最も低く評定し（5段階中 M = 2.93）、プロンプトの言語による評定の差が最も大きいのは妨害選択肢であり、その評定は参加者の明瞭さとほとんど連動しませんでした（r = 0.339）（[[orynbekova-llm-mcq-kazakh-evaluation-2026|Orynbekova 他（2026）]]）。
- **難易度の調整：** 生成された問題は適切な難易度に調整される必要があります。[[llm-difficulty-calibration-programming-exams-2026|難易度調整の研究]]は、AIの難易度推定が生徒の成績と強く相関すること（例：rho ≈ −0.87）を示し、より良い項目選択を可能にしますが、高リスクな[[ai-misuse-learning-harm|誤用]]には警戒が必要です。[[razavi-powers-item-difficulty-llm-2026|Razavi and Powers（2026）]]はこれをK-5の数学と読解の項目（N = 5170）に拡張し、[[item-response-theory|ラッシュIRTモデル]]の下で調整を行いました。GPT-4oのゼロショット難易度評価は真の難易度と中程度から強度の相関を示しました（数学で r = 0.83、読解で r = 0.81）が、学年によって異なりました。一方、特徴量ベースのアプローチ——LLMが抽出した認知的・言語的特徴量を木ベースモデルに入力するもの——では、最大で r = 0.87 の相関に達しました。この研究の構造化された特徴量抽出（例：統語的な複雑さ、[[cognitive-load-theory|認知的負荷]]、妨害選択肢の巧妙さ）と、実践的な7ステップのワークフローは、生成項目を調整する際の手本となりますが、低学年での範囲制限に関する知見と一般化に関する注意事項は、高リスクな使用に対する警告となっています。こうした切り離しはメタデータに固有でありえます。10 週間のデータサイエンス研究では、生成された難易度ラベルがモデル自身の[[bloom-taxonomy|ブルーム]]の水準をほぼ完全に追跡する一方、学生の成績とは無関係のままでした（[[student-llm-use-ai-question-difficulty-data-science-2026|An & Wang, 2026]]）。

- **大規模な学生の知覚に関するエビデンス：** [[johnson-student-ratings-automatically-generated-questions-2025|Johnson et al.（2025）]]は、VitalSource Bookshelf電子リーダーのCoachMe練習機能における、自動生成された穴埋め項目に関する5,214,211件の学生・問題セッションを分析しました。
評価はまれで——1,000セッションあたり3.31件の高評価と2.00件の低評価——低評価は、文の重要度（オッズ比2.38）、解答の重要度（1.64）、解答の品詞といった生成器が制御する特徴と連動していた一方、高評価のモデルはほぼ空でした。2つの重要度変数にしきい値を設けることで、低評価率は1,000セッションあたり約1.62件まで下がり、学生のエンドユーザー評価が生成の調整に使える実用的な品質信号になることが示されます。

- 平均的な心理測定学的な同等性は、項目単位での不足を覆い隠しえます。医学教育に関する153の報告を対象とした[[meta-analysis-systematic-review|スコーピングレビュー]]では、AIによる項目生成が人間の難易度や識別力と一致することもありましたが、ある生理学の比較試験では、ChatGPTの項目40個中9個だけがすべての理想的な基準を満たし、教員の項目では40個中19個が満たしていました（[[genai-medical-education-transformation-review-2026|Zhao et al.（2026）]]）。

反復的な洗練に関する最大規模の実地試験は、逆の方向を示します。91の[[higher-ed|大学]]のクラスにわたって、生成・判定・修正のループで作られた項目は、2パラメータの項目応答モデルの下で、難易度と識別力の両方において専門家が作成したAP統計の問題と一致しましたが、AIの項目はやや易しめでした（[[assessing-quality-ai-generated-exams-field-2025|Isley 他（2025）]]）。試験レベルでの同等性は——あるコースでそれが欠けていたのと同じく——パイプラインと、それに与えられた[[teacher-role|教員]]の教材の性質です。

- **本番試験における見分けがつきにくさと、レビューが実際に除去するもの：** [[vogt-ai-mcq-recognition-medical-assessment-2026|Vogt et al.（2026）]]は、AI生成の多肢選択問題30問と国家ライセンス試験の多肢選択問題30問を、119人の5年生[[medical-education|医学部生]]が受ける評価対象のタブレット試験に組み込み、AI項目はコース自身の教材からChatGPT-4oとGemini 1.5 Proによって起草され、専門家パネルが82%を採用し18.2%を問題ありとして除外しました。生徒の出所の推定は2種類の項目間で差がなく、項目の難易度、妨害選択肢の分布、カリキュラムとの整合性の認識は統計的に区別できませんでした。これは品質の結果ではなく*見分けがつきにくさ*の結果であり、著者らがこのワークフローの利点を、教員の労力を作成からレビューへ移すものであって、除去するものではないと述べている理由です。一つの探索的な差は残りました。Geminiの項目はライセンス試験の項目より難しく（p = 0.028）、ChatGPTの項目はそうではありませんでした（p = 0.984）。
- **課題依存性：** 生成の信頼性は項目の種類によって異なります。[[cong-confidence-asag-2026|短答問題の採点]]と[[self-referential-l2-writing-llm-assessment|分析的作文評価]]は、自由記述や作文の項目は、構造化された項目よりも生成も採点も確実に行うのが難しいことを示しています。
- **認知的品質：** [[llm-educational-question-cognitive-depth|認知的深さの評価]]は、生成された項目が高次の成果を意識して設計しない限り、低次の思考に偏りうることを示しています。
- **人間の参照に対する項目タイプの崩壊：** これまでで最も強い証拠は、生成された項目が何を問うかの*分布*を、正しさではなく人間の参照と比較します。1,477 問の Illustrative Mathematics の問題と、6 つのモデルによる対応する生成を比べると、計算問題は人間の集合では約 49% だったのに対し、直接プロンプトした出力では 81% で、計算と作図が生成項目のほぼ 96% を占め、分析と関連づけはそれぞれ 1% を下回りました（[[tan-llm-homogenization-teaching-2026|Tan et al., 2026]]）。2 つの[[prompt-engineering|多様性プロンプト]]法と人間の実演による事後訓練は、計算を 64% までしか下げず、過小に表れていたタイプはそのままでした。生成のパイプラインは訓練データの最頻の手続きを再現するので、項目タイプの構成は、多様性を求めるプロンプトから仮定するのではなく、指定して検査しなければなりません。

- **項目作成[[rubrics|ルーブリック]]は、整合性より先に合格する。** GPT-4が生成した27問の[[chemistry-education|化学]]項目は、22件の二値の項目作成基準のうち平均87.71%を満たしましたが、専門用語を抑えられたのは33.33%、選択肢の長さを揃えられたのは48.15%にとどまり、能力水準の整合性はラッシュモデルが示唆する難易度に対して25.93%の完全一致でした（[[rodemer-ai-generated-mcq-chemistry-assessment-2026|Rodemer et al.（2026）]]）。重要なのはチェックリストではなく、実測された難易度です。機械で検査可能な解答鍵も、反対側から同じ限界に直面します。それは不完全になりうるのです。[[chen-geometry-diagram-item-models-2026|Chen and Stein (2026)]]は、記号幾何学エンジンに正確な座標を計算させ、15の幾何学的関係を検査させましたが、項目チェックリストが記載された角度を欠いていたため、自動チェッカーは人間の評価者が不合格にした200の図のうち36を通過させました。解答鍵を計算することは検査を引き締めますが、チェックリストを完全にはしません。

- **認知的レベルの自動ラベル付けは、生成項目にはそのまま適用できない。** 精選された項目バンクで訓練されたブルーム分類法の分類器は、AI生成の問題では崩壊しました。マクロF1は分布内では0.88から、分布外では0.48と0.20に低下しました。これは、生成項目が平均してはるかに多くの語数を含み（18.2語 対 9.3語）、精選されたコーパスと共有するブルーム誘発動詞が中央値で10.5%にとどまるためです（より近い項目集合では35.1%）。ラベル付けされた分布外データでの再訓練が最大の単一の改善となり、その基準はおよそN > 1,000個のラベル付きサンプルでした（[[bloom-classifier-ai-assisted-questions-2026|Castanares et al., 2026]]）。
- Gemini-2.5-flash は、315 個の Python データサイエンスの Parsons 問題に対して 1,260 個の意味的な妨害選択肢を生成し、750 個（59.52%）がすべての包含チェックに合格しました。コンパイルできたのはその半数強で、コンパイルできたものの 90.78% はプログラムの出力も変えていました（[[zou-semantic-distractors-parsons-problems-2026|Zou, 2026]]）。

**項目を書く前に推論を述べることが、その項目が測るものを変えます。** [[pugh-cognitive-model-mcq-clinical-reasoning-2026|Pugh, Guo, and Alves（2026）]]は、モデルにまず鑑別診断の認知モデルを起草させ、その後に問題を書かせ、そうした項目50問を、プロンプトのみの50問、人間が作成した50問と比較し、7名の盲検の専門家に評定させました。ハイブリッドの項目は全体的な品質で人間の項目に匹敵し、応用を試すものと判断されることがより多かったものの、明確に正しい答えが一つであること（0.89 対 0.81）と、もっともらしい妨害選択肢があること（0.87 対 0.80）は人間の項目のほうが多く、生成した100問のうち66問がレビューと改訂を経て残りました。

## アダプティブ学習と個別最適化における役割

AQGは[[adaptive-learning|アダプティブ]]学習と[[personalized-learning|個別最適化（パーソナライズド）学習]]の重要な実現手段です。アダプティブな[[intelligent-tutoring|チューター]]が参照する大規模な項目バンクを生み出すものであり、[[knowledge-tracing|知識追跡]]や[[student-modeling|学習者モデリング]]と組み合わせることで、個々の学習者の知識状態に合わせた項目を生成できます（[[kt4eqg-personalized-question-generation|KT4EQG]]）。[[taklif-ai-interest-based-personalized-assignments|関心に基づく個別化]]は、AQGが難易度だけでなく学習者の関心に合わせて問題を適応させられることも示しています。

## 実践への含意

- **生成してから検証する：** 常に生成に検証・改善の段階を組み合わせ、ハルシネーションを抑え、関連性を確保してください。
- **項目の種類を信頼性に合わせる：** AQGは最も確実性の高い構造化された項目の種類（多肢選択、穴埋め、コード問題）に用い、自由記述や作文の項目には慎重な検証を適用してください。
- **認知的深さを意識して設計する：** プロンプトとパイプラインは、単なる想起ではなく高次の思考を狙うべきで、それが本当の学びを支えます。
- **難易度を調整する：** AIの難易度推定を用いて適度に挑戦的な項目を選び、高リスクな用途の前には入念な検証を行ってください。
- **学習者モデルを通じて個別化する：** AQGを知識追跡や関心モデルと組み合わせて、アダプティブで個別化された項目を生成してください。

## よくある誤解

**「生成された問題は生産できる規模で使える」。** 量は制約ではありません。制約は較正です。品質は項目の種類によって劇的に異なり、幻覚や較正の悪い項目を避けるには検証が必要です。だからこそ機能するパイプラインは生成ではなく検証に労力を費やします。あるものは生成してから検証・改善するループを加えることでハルシネーションを**62%**削減しました。

**「改善ループは生成項目を信頼できるものにする」。** それは誤りを少なくするだけです。ハルシネーションの62%削減はなお相当な残りを残し、どのループも、項目が示す難易度が学生の実際の行動と一致するかというより難しい問題を解決しません。難易度ラベルの証拠が生成メタデータの失敗を示す[[assessment-validity|妥当性]]の問いです。検証は作られた内容を減らし、較正は学生の回答データを必要とします。

**「問題生成は自然に練習を個別化する」。** それは供給を生成し、個別化はマッチングの問題です。より多くの項目を作ることは、ある学習者が次にどの項目を見るべきかを教えません。適応的な選択の問いは、独自の証拠を持つ別の機構です。

**「生成は評価を拡張するが、評価が測るものは変えない」。** それは測られるものの構成を変えます。よく生成される項目は、よく評価する項目の代表的な標本ではないからです。生成しやすい形式が生成しにくい形式を徐々に押し出し、それが静かに構成概念を形作り直します。
