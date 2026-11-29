---
title: RAG（検索拡張生成）
created: "2026-10-10T22:45:39-04:00"
updated: "2026-11-29T14:49:13-05:00"
type: concept
connected_faqs: [making-ai-better-at-supporting-learning]
technology: [generative-ai, intelligent-tutoring, knowledge-graph, llm, llm-training-and-fine-tuning, edtech-platform]
ethics: [hallucination-risk, pedagogical-safety]
confidence: high
connected_resources: [gemini-notebook]
translation_of: concepts/rag
source_updated: "2026-11-29T14:21:00-05:00"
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
connected_concepts: [llm, generative-ai, hallucination-risk, knowledge-graph, edtech-platform, intelligent-tutoring, llm-training-and-fine-tuning, pedagogical-safety, k-12, higher-ed, ai-technologies]
connected_articles: [beznosko-local-ai-rag-physics-oer-2026, hughes-rag-ai-feedback-implementation-2026, roy-aila-lesson-planning-teacher-choices-2026, eduguard-safe-rag-llm-tutor, eduzone-llm-safety-k12, retrieval-augmented-tutoring-algorithm-kite, structrag-diagram-reasoning-ai-tutoring, book-level-synthetic-textbook-organization, veriforge-narrative-drafting-scaffolding-2026, pchl-he-framework-genai-content-creation-2026, algorag-rag-theoretical-cs-education-2026, course-specific-rag-help-seeking-higher-ed-2026, wiki-llm-indexing-ml-classes-2026, on-premises-rag-tutoring-business-education-2026, gupta-ai-virtual-assistant-adoption-engineering-2026, ai-multifactorial-virology-lab-teaching-2026, henriksen-rucai-local-first-teaching-assistant-2026, yan-domain-grounded-heritage-chatbot-2026]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **RAG（検索拡張生成）** — 情報検索とテキスト生成を組み合わせたAIアーキテクチャで、[[llm|LLM]]が学習データのみに頼るのではなく、外部の知識源に基づいて応答を根拠づけることを可能にします。教育において、RAGは[[hallucination-risk|ハルシネーション]]に対処し、[[curriculum-design|カリキュラム]]に基づくチュータリングを実現し、分野特化型の[[intelligent-tutoring|AIチューター]]を支えます。

## 考えるための問い

- AIの[[conversational-ai|チャットボット]]が誤ったことを自信たっぷりに述べるのを見たことがあるでしょう。モデルの応答を外部文書に「接地（グラウンディング）」することは、その失敗モードの何を変え、どんな新しい失敗モードを招きうるでしょうか。
- RAGは関連資料を検索し、それを生成モデルに与えます。読み始める前に、これは検索される内容の質について、そして検索されたテキストが実際に教えるべきものなのかについて、どんな前提を置いているでしょうか。
- このページはRAGとファインチューニングを対比させています。検索は再学習なしに最新の情報源に応答を接地させ、ファインチューニングは行動を埋め込みます。カリキュラムに沿ったチューターを構築するなら、正確さにはどちらを、教授スタイルにはどちらを信頼するでしょうか。
- RAGは教育におけるハルシネーションへの主な解答として提示されています。しかし考えてみてください。検索元そのものに誤りがあったり古かったりする場合、RAGはそれでもハルシネーションを起こしうるでしょうか。「検証済みの内容に基づいている」という保証は、実践のどこで崩れうるでしょうか。
- 開発者や指導者にとって、チューターは教科書の内容を超えて何を「知る」必要があるでしょうか — 教授法、いつ答えを差し控えるべきか、理解をどう探るか。RAGだけではそれがどこで不足し、何と組み合わせるべきでしょうか。

## はじめに

このパターンのローカル版の事例が[[physics-education|物理教育]]について報告されている。[[beznosko-local-ai-rag-physics-oer-2026|Beznosko et al. (2026)]]は、教員自身のマシン上でOllamaを通じてモデルを動作させ、講義ノート、教科書、問題集から検索を行い、その文脈に基づいて小テスト、要約、学習ガイドを生成する。第一の論拠はプライバシーであり、データは一切デバイスの外に出ない。第二の論拠は学問分野への適合であり、検索コーパスがその授業そのものだからである。認められている代償はモデルサイズである。およそ8 GBのビデオメモリに収まるモデルは、利用可能な中で最も高性能なモデルではない。

## RAGが教育で使われる仕方

- **記法を認識するドメイン特化型検索:** [[algorag-rag-theoretical-cs-education-2026|AlgoRAG]]は、理論系[[cs-education|計算機科学]]コース向けに教科書、講義スライド847件、解答付き演習問題312件、解答例付き証明テンプレート156件、計算量ワークシート89件を索引化し、数式エンティティ認識と記法を考慮した再ランキングを追加する。240秒のタイムアウト内（平均38.0秒）で教員作成の試験問題179問すべてに回答したが、BLEU-4 = 0.0000、[[rubrics|ルーブリック]]得点0.7620という結果であり、アーキテクチャの価値と、それを評価する指標の限界の両方を示している。
- **ハルシネーションの低減:** [[eduguard-safe-rag-llm-tutor|EduGuard]]と[[eduzone-llm-safety-k12|EduZone]]はRAGを用いてAIチューターの応答を検証済みの教育コンテンツに根拠づけ、[[hallucination-risk|ハルシネーションのリスク]]を低減する。
- **ガイダンスは調整ダイヤルであり、根拠づけは選好を勝ち取らない。** [[levonian-safe-relevant-generative-chats-math-its-2025|Levonianら（2025）]]は、9名の教育者とデザイナーに、3段階のプロンプトガイダンス水準でRAGが回答した数学の問題を順位づけさせた。低ガイダンスの応答は、高ガイダンスの応答に対してペアワイズ比較で63.8%の割合で選ばれた。高ガイダンスのほうが最も根拠づけられていると知覚されていた（0〜2の尺度で平均0.90）にもかかわらずである。検索された文書の関連性は知覚された根拠づけと相関していた（r = 0.56、p < 0.001）が、選好とは有意な関係を示さなかった——根拠づけはチューターが何を言うかを形づくるのであり、学生がそれを好むかどうかではない。
- **根拠づけの質は出典の吟味次第である:** 12名の参加者のうち、意図的に不一致にされた出典カードに気づいたのは1名だけであり、来歴ラベルは検索された資料を検証するよう促すものではなく、権威の保証印として機能しうる（[[veriforge-narrative-drafting-scaffolding-2026|Sunら（2026）]]）。
- **根拠づけが改善したのはフィードバックの評価であり、学生がそれをどう活かしたかではない。** AIレビューツールに検索を追加すると、2つの[[graduate-education|大学院]]ライティング・コホートで知覚された品質（d = 0.45）と有用性（d = 0.67）が高まった一方、知覚された実行可能性は動かなかった（d = −0.06）（[[hughes-rag-ai-feedback-implementation-2026|Hughesら（2026）]]）。
- **カリキュラムに根拠づけたチュータリング:** [[retrieval-augmented-tutoring-algorithm-kite|KITE]]は関連するカリキュラム教材を検索してチュータリングの応答に反映し、コース内容との整合を確保する。
- **コースの知識グラフ上での検索:** [[retrieval-augmented-tutoring-algorithm-kite|KITE]]のような文書索引による検索とは別に、検索はコースの[[knowledge-graph|知識グラフ]]上で行うこともできる。ウイルス学の実験モジュールでは、アシスタントはそのグラフのみから回答し、アシスタント、適応的なルーティング、シミュレーションを用いて教えたクラスは、変更を加えていないクラスを上回った（[[ai-multifactorial-virology-lab-teaching-2026|Liu ら（2026）]]）。
- **機関が管理するためのオンプレミス展開:** CourseChatは、学部[[business-education|ビジネス教育]]向けの複数コース対応RAGチューターを、ローカルのベクトルデータベースとOllamaで提供される8Bモデルを用いてローカルのエッジホスト上で稼働させ、コース教材と学生の対話をキャンパスのインフラ内に留める。より大きな候補モデルがレイテンシの関門を通過できなかったため、モデル選定はハードウェアとサービングを一体とした意思決定となった（[[on-premises-rag-tutoring-business-education-2026|CourseChat]]）。
- **カリキュラムに根拠づけた検索は、時間面で差を生まなかった。** AilaはOak National Academyの品質保証済みカリキュラム計画から検索を行い、その試行に参加した教員の授業準備時間は比較群の0.76倍であった（[[roy-aila-lesson-planning-teacher-choices-2026|Royら（2026）]]）。報告書はこれを汎用[[generative-ai|ChatGPT]]試行の0.69と同程度と解釈しており、検証済みカリキュラム内容への根拠づけが両者を分けたわけではなかった。
- **教科書と教材の索引化:** [[book-level-synthetic-textbook-organization|合成教科書の編成]]は検索のために教育コンテンツを索引化する。[[structrag-diagram-reasoning-ai-tutoring|StructRAG]]は検索を構造化された図解へと拡張する。
- **訓練パイプラインへの統合:** [[llm-training-and-fine-tuning|教育学的LLM訓練]]はRAGを用いて、チューターの訓練を教育のベストプラクティスに根拠づける。
- **コース固有の[[student-support-and-success|学修支援]]:** [[course-specific-rag-help-seeking-higher-ed-2026|Beacon]]は、単一のプログラミング科目の承認済み教材から検索を行い、教員に質問することをためらう学生に対応する。評価を行った学生15名のうち89%が、その応答はコース教材と高度に整合していると評価した。設計上の要点は、根拠づけが、汎用[[llm|LLM]]と科目レベルの期待との不一致に対する機関としての回答であるという点である。
- **導入時の労力は索引のキュレーションと範囲設定である。** Guptaら（2026）は、明確なメタデータを付した教材をアップロードし、回答をコースの知識ベース内に収める範囲を定めたペルソナプロンプトを設定することで、コースアシスタントを構成した。自由記述の質問に回答した294名の利用者のうち54%にとって、不正確さが最大の懸念であった（[[gupta-ai-virtual-assistant-adoption-engineering-2026|Guptaら（2026）]]）。
- **取り込み時の構造化か、クエリ時の検索か:** [[wiki-llm-indexing-ml-classes-2026|Wright（2026）]]は、同じDS3001[[machine-learning|機械学習]]コースの教材を、出典引用を付した相互参照付きのwiki概念ページ7枚に編纂し、チャンク埋め込み検索を行う調整済みベクトルRAGのベースラインと対比させた。人間が作成した59問において、編纂されたwikiは調整済み索引を上回る回答を行い、10点満点で9.95対9.05であり、差のブートストラップ信頼区間はゼロを含まなかった。また、回答者が実際に目にした資料に根拠づけられている割合も高かった（98%対81%）。複数ページにまたがる資料を必要とする問題では、この2つの差はいずれも約3倍に拡大した（クロスページの得点は9.93対8.14で、RAGの根拠づけ率は87%から64%へ低下した）。根拠づけの差は検索の失敗ではなかった。ベクトルRAGの根拠づけられていない回答11件のうち、検索の失敗はわずか2件であり、残る9件は関連する抜粋がコンテキストに含まれていながら、裏づけのない細部を付け加えていた——取り込み時の構造化が、アクセスだけでなく詳細の付け足しを制約することを示す証拠である。

- **学生の発話ではなく要約に基づいて検索する（LC-RAG）。** 協働の発話は索引化された教材と意味的なつながりを持たないことが多い。学生は「あのpositionブロックをそこに置いて」と言うため、発話だけを使う検索器は無関係なチャンクを返してしまう。著者らの例では、物理と計算の教科書から1990年代の漫画についての一文が取り出されている。ログ文脈化RAGは、各作業セグメントについて、その発話と環境ログ（どのモデル要素が編集されているか）からLLMに要約を作成させ、その要約に基づいて検索する。GPT-4oが判定した216の協働モデリング・セグメントと5つの埋め込みモデルにおいて、4つのモデルで発話ベースラインを上回り、勝率は0.403から0.620に向上し、より絞られたチャンク集合を検索した（7,386件中、ユニークなチャンクは267件に対し167件）。1つのモデルでは敗北したが、これは要約が、汎用的な教科書コレクションよりも課題に特化したものになったためである。クエリの範囲と出典の範囲は意図的に整合させなければならない（[[cohn-lc-rag-log-contextualized-retrieval-2025|Cohnら（2025）]]）。

- **根拠づけは、[[usability-research|ユーザビリティ]]ではなく、その領域の言葉で判断される。** 台湾の大学生186名が、キュレーションされた虎尾の遺産データベースに根拠づけたGPT-4oチャットボットとChatGPTモバイルアプリを、対応する24項目で評価した。根拠づけされたシステムは、文化的な根拠づけと信頼性（ΔM = 0.65、Cohen's dz = 0.78）、関与と地域的な解釈（ΔM = 0.56、dz = 0.77）、そして知覚された[[learning-gains|遺産学習]]（ΔM = 0.51、dz = 0.66）で優位に立った。ユーザビリティには有意差がなかった（p = 0.089）。知覚された優位性は、システムの使いやすさではなく、領域固有の信頼性にあった（[[yan-domain-grounded-heritage-chatbot-2026|Yan（2026）]]）。両システムはインターフェース、モデル構成、そして固定された提示順序も異なっていたため、これは根拠づけを切り分けるのではなく、展開されたアプリケーション同士を比較したものである。

検索は、答えが引用されるのではなく段階を踏んで論じられる領域にも役立つ。[[algorag-rag-theoretical-cs-education-2026|AlgoRAG]]はキュレーションされた理論計算機科学の問題に対して検索を行い、評価は鍵となる一文が一致するかではなく、推論の段階が現れるかどうかでなされる。

[[henriksen-rucai-local-first-teaching-assistant-2026|Henriksen（2026）]]は、[[teacher-role|教師]]が選んだコーパスとプロンプトを学生のインスタンスに凍結する、ローカルファーストのコースRAGを記述している。公開された文脈は固定されたまま、教師は進行中のコースで作業を続けられる。

## RAGとファインチューニング

RAGは[[llm|大規模言語モデル（LLM）]]のファインチューニングと相補的な役割を果たします。検索は再学習なしに最新の分野特化的な接地を提供し、ファインチューニングは[[pedagogy|教授法的]]な行動を埋め込みます。この知識ベースの研究では、両方のアプローチとその組み合わせが探究されています。

## よくある誤解

- **「出典を示せば答えは検証可能になる。」** **12人の参加者のうち1人だけ**が、意図的に食い違わせた出典カードに気づきました。来歴のラベルは**確認への誘いではなく権威の印章**として働きえます。接地の表示は精査を高めずに信頼を高めたのであり、それはラベルがないより悪いのです。自信を製造するからです。
- **「検索の質が問題のすべてである。」** 検索は必要ですが十分ではありません。接地された回答は**10点中9.05**で、差のブートストラップ信頼区間はゼロを除き、**回答者が実際に見た資料に接地していることがより多かった（98% 対 81%）**のです。したがって測定された利得は証拠への忠実さにあり、その忠実さが意味を持つには証拠が正しくなければなりません。
- **「単一ページの検索は一般化する。」** 両方の差は**複数のページの資料を要する問いでおよそ3倍になりました**（ページ横断の得点は9.93で、より低いベースラインに対して）。複数文書の推論は、接地されたシステムが劣化する場所であり、まさにコースが最も難しい問いを出す場所です。
- **「検索は精査の必要を取り除く。」** [[course-specific-rag-help-seeking-higher-ed-2026|Beacon]]は、人に尋ねるのをためらう学生に奉仕するため、単一モジュールの承認された資料から検索します。それは弁護可能な範囲です。狭く承認されたコーパスこそが接地を意味あるものにするのであり、ラベルだけではそうなりません。
