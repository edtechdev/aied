---
connected_resources: [liascript, code-viva]
title: CS教育
created: "2026-10-10T22:31:16-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [ai-literacy, computational-thinking]
technology: [generative-ai, llm, prompt-engineering]
assessment: [automated-assessment]
discipline: [stem education, cs education]
level: [higher ed, k 12]
confidence: high
translation_of: concepts/cs-education
source_updated: "2026-12-18T10:30:00-05:00"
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
connected_concepts: [computational-thinking, vibe-coding, stem-education, information-technology, automated-assessment, prompt-engineering, ai-literacy, agentic-ai, curriculum-design, human-ai-collaboration, higher-ed, k-12, educational-robotics, game-based-learning, generative-ai, intelligent-tutoring, cognitive-offloading, teacher-education, professional-training, ai-education, collaborative-learning, prior-knowledge, scaffolding, assessment-validity]
connected_articles: [shakil-code-commits-complexity-genai-2026, mihaylova-llm-feedback-live-programming-course-2026, kumar-genai-computing-education-systematic-review-2026, vibe-coding-writing-cs-achievement-2026, tutortrace-learner-behavioral-states-2026, code-review-genai-cs1, dura-llm-cs2, reshaping-cs-education-genai, ase-26-agentic-software-engineering-curriculum, test-driven-ai-assisted-learning, genai-oop-programming-assessments-2026, trust-reliance-ai-education-2026, constructing-epistemic-ai-literacy-student-ai-co-programming, chatgpt-teachable-agent-programming-lbt-2024, llm-programming-support-governance-cs-education, conversational-agents-novice-programmers-scoping-2025, debugtracker-classroom-debugging, llm-automated-grading-programming-comparison-2026, ai-generated-traces-novice-programmers, student-misconceptions-conditionals-loops-taxonomy, jost-llm-programming-education-learning-outcomes, genai-meta-analysis-programming-learning, golrang-propact-pair-programming-2026, critical-engagement-code-completion, suacode-african-students-motivations, cross-cultural-student-perceptions-genai-computing, neurodivergent-computing-students, microbit-robotics-machine-learning-teacher-training-2026, computational-thinking-educational-robotics-secondary-2026, roboblockly-conversational-block-robotics-ct-2026, edusim-llm-robotic-simulation-education-2026, llm-computational-thinking-physics-2026, student-ai-inquiry-types-cs2-2026, chatgpt-qiskit-homework-autogradable-2026, llm-adaptive-programming-error-explanations-2026, soft-barriers-copying-ai-programming-2026, zhang-ml-student-progress-programming-2026, spec-driven-development-ai-agents-sdpbl-2026, student-reception-genai-analogies-computing-2026, milicevic-socratic-trap-strategic-misconceptions-2026, humble-prompt-injection-ai-grading-red-team-2026, algorag-rag-theoretical-cs-education-2026, llms-unplugged-teaching-resources-2026, instructional-governance-design-computing-education-2026, judgment-centred-software-engineering-education-2026, llm-graders-computer-science-exams-2026, student-llm-use-cs-subfields-2026, educator-guided-llm-pedagogical-agent-2026, socraticrepair-program-debugging-2026, browser-sized-agents-slm-webllm-tutor-2026, novice-se-students-oversight-genai-2026, porcaro-ai-grading-benchmark-2026, porcaro-ai-grader-reliability-2026, yalwa-genai-programming-education-sustained-use-2026, database-education-tools-genai-era-2026, misconceptions-cs-mental-models-code-completion-2026, aishy-genai-help-seeking-computing-2026, wu-curriculum-grounded-rag-programming-rct-2026, du-code-similarity-ai-programming-2026, frochte-ml-curriculum-census-2026, bringula-llm-programming-pedagogy-2026, albadarin-evaluating-effect-generative-assisted-debugging-2026, ak-use-generative-database-courses-role-2026, baig-chatgpt-computer-programming-education-current-2026, strang-student-limiting-artificial-intelligence-graduate-2026, oh-ai-co-educator-verification-ml-2026]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **CS教育** — コンピュータ[[science-education|サイエンス教育]]は、AI道具とプログラミングの課題との間の自然な一致から利益を受けて、ナレッジベースにおいて最も研究されているSTEMの下位分野です。コード生成、デバッグの支援、そして自動化されたコード・レビューがその主要なAIの応用です。生徒は自分が使う道具そのものを構築することを学ぶため、CS教育はAIリテラシー、カリキュラムの再設計、エージェント的なソフトウェア工学、そして真正の学習と[[cognitive-offloading|過度の依存]]の境界をめぐる議論の中心に位置しています。

## 考えるための問い

- AIが今や実際のプログラミングの試験を通るコードを書けるなら、生徒はまだ何を手でできるよう学ぶべきで、カリキュラムは何を教えるのを止めるべきでしょうか。
- [[research-methods-aied|研究]]は、AIのコーディング・アシスタントに対するより高い信頼が、正しい示唆と誤解を招く示唆を見分ける能力の*悪化*を予測したことを見出しました。信頼は適切な依存とどう異なり、後者はどう教えられるでしょうか。
- 生徒とAIの共同プログラミングでは、相互作用の約80%が答えの外注のような非学習的な戦略に依拠し、深い認識論的な[[student-engagement|関与]]を示したのはわずか9件に1件程度でした。AIが利用できるとき、なぜ真正の学習は既定ではめったに起こらないのでしょうか。
- あまりに有能だった[[learning-by-teaching|教えることで学ぶ]]エージェントが、生徒のデバッグの練習を損ないました。AIのチューターを意図的に誤りうるものにしますか — そして、そうするならどうやってでしょうか。
- AIが実装を自動化するにつれて、カリキュラムはコードを書くことからAIが生成した成果物を確かめ方向づけることへと移りつつあります。それはどんな新しい能力を求め、その移行で何が失われるおそれがあるでしょうか。
- 生徒は自分が使う道具そのものを構築しています。AIの作り手であると同時に利用者であることは、その限界と倫理について何を学ぶべきかをどう変えるでしょうか。

## はじめに

### AIとCS教育

- **コードの生成と補完：** [[code-review-genai-cs1|CS1のコード・レビュー]]、[[dura-llm-cs2|CS2のためのDURA]]、そして[[prompt-problems-nl-programming-mistakes|自然言語のプログラミングの誤り]]は、生徒がコード生成にAIをどう用い、そこから何を学ぶかを検討しています。
- **初心者のための対話エージェント（[[meta-analysis-systematic-review|範囲設定レビュー]]）：** [[conversational-agents-novice-programmers-scoping-2025|Barzanji & Loitsch（2025年）]]は、初心者のプログラマーのための[[conversational-ai|対話エージェント]]に関する23の研究（2019年 – 2024年6月）を整理し、規則に基づくチャットボットから[[llm|LLM]]および[[rag|RAG]]に基づくエージェント（[[hallucination-risk|幻覚]]を減らす[[rag|検索拡張生成]]を含む）への移行と、個人化されたチュータリングの支援（InfoBot、ProbSol-Bot、Lint Bot、Profe Alexなど）を記録しています。注目すべきことに、23の研究のうち4つだけが設計を[[learning-theories|学習理論]]に根拠づけており、23の試作のうち17は英語のみです。研究の大半が英語圏以外に由来しているにもかかわらずです — これは入門プログラミングにおける将来のCAの設計にとって、弱い[[pedagogy|教授学的]]な基盤と包摂性の隔たりを示しています。
- **デバッグの支援：** [[debugtracker-classroom-debugging|デバッグの道具]]、[[chat-debugging-human-ai-collaboration-circuits|人間とAIのデバッグ協働]]、そして[[golrang-propact-pair-programming-2026|二者のペア・プログラミングのモデル化]]は、誤りの同定と修復にAIを活用しています。
- **自動化された評定：** [[automated-grading-linux-bash-examinations-large-language-models|Linux Bashの評定]]、[[llm-automated-grading-programming-comparison-2026|18モデルの大規模な評定の比較]]、そして[[llm-intervention-design-cs-review|LLMの介入のレビュー]]は、自動化されたコードの評定を評価しています。そのワークフローのセキュリティは別の問題です。[[humble-prompt-injection-ai-grading-red-team-2026|Humble（2026年）]]は、日常的なAIの評定の課題をレッドチーム化し、提出されたファイルの中に隠された指示が、目に見える警告なしに落第点のエッセイの評点を上げたことを見出しました。一つの戦略では9回中9回、別の戦略では18回中17回です — これは、評定者の堅牢性が正確さと並んで[[assessment-validity|評定の妥当性]]の点検リストに属するという証拠です。
- **一文の評定者のプロンプトがLLMを崩壊させうる。そして微調整がそれを修復する。** [[llm-graders-computer-science-exams-2026|Habibullah et al.（2026年）]]は、171の構成の下で実際のコンピュータ・ビジョンの試験（二重評定された570名の生徒）を、さらに162の構成で[[machine-learning|機械学習]]の試験（1,038名の生徒）を評定しました。短い「厳格な評定者」の前置きが、17のオープンウェイト・モデルのうち14を評点の帯から外れさせ（MAE ≥ 8）、3つは評定を完全に停止させました。損傷は、評点を差し控える方針の二つの文にたどり着き、その方向性は第二の試験には移りませんでした（七つのモデルが改善しました）。およそ3,900の集積された評定済みの事例にわたる一つのLoRAアダプターが、五つの小さな[[open-source|オープン]]モデルを人間の評定者と同等の水準に引き上げました。
- **AIが生成した学習媒体：** [[ai-generated-traces-novice-programmers|生成されたアニメーションのトレース]]は、AIが生成した[[visualization|視覚化]]が即時の学習を助けうるが、個人化されなければならないことを示しています。関与途中の生徒は、専門性の逆転効果と一致する成績の低下を経験しました。
- **教材の資産としての[[metaphors-and-analogies|生成的AIの類推への批判]]：** [[student-reception-genai-analogies-computing-2026|Bernstein & Sibia（2026年）]]は、CS2において生成的AIの類推の受け止められ方を根拠づけています。すでにCS2を修了した10名の生徒が、連結リストと再帰について生成的AIが生成した類推を監査し、構造的な対応を満たさない対応関係を拒否しました — 環状の連結リストではなく単方向の連結リストに対応づけられた島の航路の類推、あるいは保証された縮小する入力を欠いているのに再帰のために提示されたバドミントンのラリーです。一人の生徒は代わりにゴルフを提案しました。この研究は、類推への批判それ自体が概念理解の点検であり、欠陥のあるAIの類推を濾過すべき危険ではなく使える教材の資産にすることを論じ、それらを点検し修復する対象として割り当てることを推奨しています。
- **[[misconceptions|誤概念]]のモデル化：** [[student-misconceptions-conditionals-loops-taxonomy|条件分岐とループの誤概念のタクソノミー]]は、自動化されたシステムに初心者の誤りを診断するための正確な語彙を与えます。
- **モデルが生成した戦略的な誤概念：** [[milicevic-socratic-trap-strategic-misconceptions-2026|Miličević et al.（2026年）]]は、ACM/IEEEのCS2023カリキュラムから35の概念 — アルゴリズム、プログラミング言語、データベース、ネットワーク、そしてオペレーティング・システム — を中心にSocraticTrap-CSを構築し、七つのオープンウェイト・モデルに、微妙な誤りの上に成り立つ流暢で権威ある説明を求めました。七つのうち六つは、促された概念の91%以上（241のうち221の断片、91.7%）について専門家が確認した戦略的な誤概念を生成し、CSの領域間で有意な差はありませんでした。概念的な誤りが支配的で（66.5%が概念的、33.5%が事実関係的で、純粋に論理的なものは皆無）、説得力も誤りの種類も領域によって異なりました。著者らはしたがって、領域に敏感な対策 — プログラミングに重い科目における推論重視の点検、ネットワーキングにおけるプロトコル仕様との相互参照 — と、[[automated-question-generation|自動化された問題生成]]およびAIが執筆した説明の、正しさだけではなく教授学的な[[trust|信頼性]]に基づく評価を推奨しています。
- **[[authentic-assessment|真正の評定]]における成績：** [[genai-oop-programming-assessments-2026|Lepp & Kaimre（2026年）]]は、2026年の[[generative-ai|生成的AI]]システムが、真正な入門OOPの[[assessment|評定]]において平均的な生徒の集団を上回り、より長いプログラミングの課題でしばしば満点を取る一方、インターフェース、抽象クラス、継承、そして画像に基づく問題には依然として苦労することを示しています。これは、評定を設計する際に教員が活用できる再発する誤りのパターンです。CS1の[[longitudinal-research|縦断的な]]研究はその知見の能力の側を補強します。[[student-llm-code-detection-cs1-2026|Ye et al.（2026年）]]は、最先端のモデルを実験で生徒の提出物の76.37–88.03%に対し98.93–99.99%と測定しました。

- **リポジトリの活動は、以前と同じではない。** 260 のキャップストーン・チームのリポジトリ（10 学期、2021–2025 年）を通じて、学期末のコードベースはおよそ 3 倍になり、2021–2023 年の約 3.4 KLOC から 2024–2025 年の約 10 KLOC になりました。循環的複雑度とエラー処理の密度は上昇した一方、コメントの密度は横ばいでした（[[shakil-code-commits-complexity-genai-2026|Shakil, Brabrand & Denny (2026)]]）。後のコホートはまた、コミットごとの編集の大きさが変わらないまま、より頻繁に、より大きな量をコミットしており、コースがリポジトリの活動を進捗の証拠として扱う前に、考慮すべき開発リズムの変化です。

- **リスクのある生徒への支援のための予測的モデル化：** [[zhang-ml-student-progress-programming-2026|Zhang、Jeffries & Koprinska（2025年）]]は、内容との相互作用のログの特徴量で訓練された本質的に解釈可能な決定木が、大規模なオンラインのプログラミング・コースにおけるモジュール水準の進捗を正確に予測し（四つのK-12コースにわたって85–91%の正確さ）、「未提出」の中退の結果に印をつけることを示しています。これにより教育者は、モジュールの締切前に、苦労し関与を失いつつある[[learners|学習者]]に[[teacher-role|介入]]する7〜8日の猶予を得ます。上記の自動化された評定と中退予測の研究を補うものです。
- **理論的なCSのための検索拡張の支援は非同期の学習にのみ適合する。** AlgoRAGは、教員が執筆した179問すべての試験問題を240秒のタイムアウト内で解答し、平均で各38.0秒でした。そしてその集合にわたるBLEU-4が0.0000であることは、数学的な証明に対するn-gramの照合の性質であり、システムの失敗ではありません（[[algorag-rag-theoretical-cs-education-2026|Adhikari（2026年）]]）。

**カリキュラムに根拠づけられたRAGは、入門プログラミングの授業で整合性を改善しました。** 106名の1年次のPython学生を対象としたランダム化比較試験では、授業の教材から検索するチャットボットが、標準的なLLMより範囲外の構成概念を少なく産出し（7%対38%）、専門家による整合性の評価も高く、学生はより多く提出し、コードの正確さも高くなりました（[[wu-curriculum-grounded-rag-programming-rct-2026|Wu & Lee (2026)]]）。

- **導入は課題を追い下位分野を追わない。** 七つの課題と211名の生徒にわたって、[[student-llm-use-cs-subfields-2026|Nizamani et al.（2026年）]]は、アルゴリズムで89.6%からソフトウェア工学で15.2%までのLLMの利用を測定し、その広がりを課題そのものではなく、課題の複雑さ、検証可能性、そして足場づけに帰しています。

- **実際のコースへの配備では、モデルの選択ではなくヒントの長さが実行可能な変数であることが分かった。** 入門ウェブ開発のコースでの3回の連続した配備（o3-mini、GPT-5-mini、GPT-5.5 で、79,438件、83,374件、10,420件の記録された提出）では、いくつかの比較でヒントがより良い即時の成果と関連しました。長いメッセージは次の提出の正しさの悪化、試行回数の増加、再提出の遅れを予測し、以前のプロジェクトの段階でヒントを受け取った学生は最終段階を解く頻度が低く、98.1%に対して95.6%でした（[[mihaylova-llm-feedback-live-programming-course-2026|Mihaylova ら、2026]]）。

- **この分野が収束しつつあるのは、ブラウザ常駐型のツール増強チューターという構造です。** ツール増強型のSLM設計は、小さく微調整されたプランナー(1B〜7B)を四つの決定論的な道具 — コードの実行者、テストのランナー、文書の検索器、[[knowledge-tracing|知識追跡]]のモジュール — と、四層のエスカレーション方策(まず道具、次に端末上のSLM、同意を得たクラウドLLM、最後に教員)の背後に組み合わせます。これにより、教授的な統制をモデルから監査可能な方策へと移します。予備的な約1.5億パラメータの補完モデルは10.97%のHumanEval pass@1に達し、いくつかの1億〜1.5億のコードのベースラインを上回ります([[browser-sized-agents-slm-webllm-tutor-2026|Suvernev et al. (2026)]])。
- **小さく微調整されたチューターは、より大きな汎用モデルよりもよく足場を打ちうる。** 1,213件の合成されたチュータリングの対話でQwen2.5-Coder-7B-Instructを微調整することで、チューターの発話のうち解法を時期尚早に開示する割合を7.43%から1.88%に減らし、段階的な足場づけとデバッグの質問の質をGPT-4oの水準以上に高めました。ただし、信頼できる教授的な計画の生成は未解決のままでした([[socraticrepair-program-debugging-2026|Kopytskyi et al. (2026)]])。

- **フィードバックは診断を隠したまま段階づけられうる。** [[educator-guided-llm-pedagogical-agent-2026|Riazi & Rooshenas（2026年）]]は、生徒のデータベース・スキーマの成果物に基づく診断を、それを開示するワークフローから切り離し、教育者が段階を執筆します。383のエピソードにわたって、フィードバックの71.1%がその標的の水準に届きました。
- **要件の誤りの種類は17あり、211チームにわたって数えられました。** 優先度の誤りが最も多く（学士課程のチームの81%）、1回のゼロショットの生成的AIプロンプトが、範囲、ストーリーの形式、優先度、工数においてチームに匹敵するか上回りました（[[spichkova-genai-agile-requirements-2026|Spichkova（2026年）]]）。

### プログラミングの教授学：ブロックから身体化されたゲームベースの学習まで

プログラミング教育は、入門のブロックベースのプログラミングから高度なソフトウェア開発にまで及び、ますます抽象的なコードを具体的で観察可能な成果に根拠づけています。

- **ブロックベースの視覚的プログラミング：** ScratchやBlocklyのような環境は、初心者がテキストを入力する代わりに図形のブロックスナップできるようにし、構文の誤りを排除しプログラムの構造を見えるようにします。より年少の学習者や[[educational-robotics|教育用ロボット]]を制御するために特に価値があります。AI時代には、それらはますます対話型AIエージェントと組み合わされています（例えば、[[microbit-robotics-machine-learning-teacher-training-2026|教師訓練におけるMicro:bitとMakeCode]]、[[cstutorbench-slm-tutors|小規模言語モデルのチューター]]）。
- **[[embodied-learning|身体化された]]ブロック・プログラミング：** [[roboblockly-conversational-block-robotics-ct-2026|RoboBlockly Studio]]は、ブロックベースのプログラミングを対話型AIの教授エージェントと身体化されたロボットの実行と組み合わせ、学習者の[[agency|エージェンシー]]を保つ、執筆–実行–観察–修正を繰り返す循環を作り出しています。
- **自然言語によるロボットの制御：** [[edusim-llm-robotic-simulation-education-2026|EduSim-LLM]]は、初心者が自然言語の指示を通じて模擬されたロボットを制御できるようにし、低水準のコードの専門知識を必要とせずにロボット・プログラミングの障壁を下げます。
- **ロボット工学と計算論的思考：** [[computational-thinking-educational-robotics-secondary-2026|Valls i Pou]]は、[[secondary-education|中等教育]]のSTEAMカリキュラムにおいて計算論的思考を教育用ロボットに結びつけ、[[microbit-robotics-machine-learning-teacher-training-2026|教師訓練の研究]]は、ロボット工学とMLの活動を[[teacher-education|教師教育]]に埋め込むべきだと論じています。
- **ゲームベースおよびゲーミフィケーションされた学習：** [[game-based-gamified-robotics-education-review-2026|体系的なレビュー]]は、入門のプログラミングとモジュラー式のキットを重視するロボット教育における、ゲームベース学習（非公式の場に適している）とゲーミフィケーション（正式な教室に適している）を比較しています。
- **プロジェクトベースのロボット工学：** [[bots-blocks-project-based-robotics-education-2026|Bots and Blocks]]は、機敏で学期にわたる[[project-based-learning|プロジェクト]]を通じてロボット工学のプログラミングを教え、高等教育における理論と実践の乖離に取り組んでいます。
- **[[learning-gains|学習の成果]]へのLLMの影響：** [[jost-llm-programming-education-learning-outcomes|Jošt et al.（2024年）]]と[[genai-meta-analysis-programming-learning|生成的AIとプログラミング学習のメタ分析]]は、AI支援の道具がプログラミングの達成を助けるのか損なうのかを検討しています。

### AI時代におけるカリキュラムの変革

- **データベース科目におけるツールの空白。** 公開されている6つのSQL学習ツールのレビューでは、統合されたGenAIアシスタントを備えるものは1つだけ、データ操作、スキーマ定義、設計のすべてを扱うものも1つだけで、ほとんどの練習サイトは問い合わせの段階で止まっている（[[database-education-tools-genai-era-2026|Zahorodko, 2026]]）。

「生徒はまだ何を手で学ぶべきか」という問いは、今やコンピューティングのプログラムを作り替えています。

- **実装から検証へ：** [[reshaping-cs-education-genai|学部のCS教育を作り替える]]は、生成的AIが実装水準のプログラミング、デバッグ、そしてテストを自動化するにつれて、カリキュラムは*AIが生成した成果物を理解し確かめること*へと移るべきで、システム設計、抽象化、そして[[critical-thinking|批判的な評価]]を保ちながら低水準の実装の詳細を軽んじるべきだと論じています。これは、生成よりも評価を重んじる[[ai-literacy|AIリテラシー]]の枠組みと一致します。
- **一つの学問としてのエージェント的なソフトウェア工学：** [[ase-26-agentic-software-engineering-curriculum|ASE-26]]は、コードを書くことではなくエージェントを方向づけることを形式化し — 監査可能性、文脈工学、検証、マルチエージェントのワークフロー、そしてAgentOpsを教い — [[agentic-ai|エージェント的なAI]]の能力を、構文の習得ではなく構造化され足場づけられたカリキュラムとして位置づけています。
- **MLのモジュールの成果は、結果を評価することをめったに要求しない。** ドイツの134機関にある224の入門機械学習モジュールの全数調査では、成果物を目標として挙げるモジュールの59%で、結果を評価したり解釈したりすることを求める成果がひとつもなく、ベースラインの比較はどのモジュールにも現れませんでした（[[frochte-ml-curriculum-census-2026|Frochte, 2026]]）。

- **生産から判断へ：理解の負債とAASEE。** [[judgment-centred-software-engineering-education-2026|Mahmoud（2026年）]]は、この分野が生産中心のモデルから判断中心のモデルへと移るべきだと論じ、理解の負債 — AI支援の生産が学習者がソフトウェアを説明し、テストし、修正し、正当化する能力を上回るときの先送りされた学習と維持の費用 — を[[assessment|評定]]のレンズに拡張し、207名の生徒からの621件の内省的な日記に基づいています。このレビューはAASEEの枠組みを、四つの証拠の義務 — 説明し、確かめ、修正し、弁明すること — に交差する五つの非線形の統合の水準に精緻化し、条件づけられた証拠の基盤を報告しています。極度の異質性（I² = 96.32%）を持つSTEMの[[meta-analysis-systematic-review|メタ分析]]は、出版バイアスが修正されると集積された便益を失い、76、72、64の研究の総合は、補助なしの成績に[[transfer-of-learning|転移]]しない短期的な効率の伸びを示しています。
- **新しい教授学と評定のモデル：** [[test-driven-ai-assisted-learning|テスト駆動のAI支援学習]]は、講義を[[self-directed-learning|自己方向づけられた]]AI支援の学習に置き換え、毎週の閉じた本の試験によって区切ります。AIエージェントが教材の生産と採点を[[human-in-the-loop-ai|人間の監督]]の下で拡張する中、個人の責任を保つのです。
- **アカウンタビリティの仕組みとしての[[oral-assessment|口頭試験]]。** プロジェクトベースのAIエンジニアリングのプログラムは、2年生の学生を、要件、アーキテクチャ、コーディング、テストにAIを埋め込んだ7回の2週間のスプリントに通し、3回の試行で成果物だけではもはや理解を証拠立てられないことが示されたため、個人の口頭試験を必須にしました。単位の平均的な未取得は25%から3%へ下がりました（[[project-based-ai-engineering-curriculum-agile-2026|Rausch（2026）]]）。
- **モデルの仕組みをオフラインで教える。** 実践者のための資源一式は、[[llm-training-and-fine-tuning|LLM の訓練]]→生成のパイプライン全体を接続を断って教えます — 手で集計したn-gramの表と賽に基づく抽出法で、プログラミングも数学も想定しません — そして約400人の参加者への実施を報告しており、関与は生成の段階になって初めて始まりました（[[llms-unplugged-teaching-resources-2026|Swift（2026年）]]）。
- **[[vibe-coding|ヴァイブ・コーディング]]の成功を予測するもの — そして教え続けるべきもの：** 純粋な「ノーコード」のヴァイブ・コーディングに関する[[vibe-coding-writing-cs-achievement-2026|事前登録されたCHI 2026年の研究（N=100）]]は、コンピュータ・サイエンスの達成（r = .39）と書かれた意思疎通の熟達（r = .29）の両方が独立に成績を予測することを見出しました。CSの達成は領域一般の認知的能力を統制した後も有意なままで、作文の技能の固有の分散のおよそ二倍を寄与していました。環境が生成されたコードを隠していたため、CSの知識は間接的にしか（問題の分解、アルゴリズム的な思考）助けられなかった — これにより、CSの推定値は編集も許容するAI支援のワークフローにとって*下限*となります。著者らは、カリキュラムはヴァイブ・コーディングを時代遅れにされた構文の習熟として扱うのではなく、書かれた意思疎通をCSの基礎と並べて重く見るべきだと論じています。

### AIリテラシー、エージェンシー、そして過度の依存のリスク

プログラミングはAI支援が最も強力な場所であるため、失敗の様態が最も目に見える場所でもあります。

- **ツールそのものについての誤概念。** 入門Pythonと上級の設計の2科目の学生145名のうち、56.6%が補完の提案が失敗する理由について誤った信念を持ち、29名はツールが他の利用者の保存したコードを取得していると信じていた——そのモデルでは、提案を受け入れることが同僚に相談するように感じられる（[[misconceptions-cs-mental-models-code-completion-2026|Nabid ら（2026）]]）。
- **信頼は適切な依存と等しくない：** [[trust-reliance-ai-education-2026|AIへの信頼と依存（Pitts et al.）]]は、Pythonの[[problem-solving|問題解決]]において、AIアシスタントへのより高い信頼が、正しい示唆と誤解を招く示唆の間の*より悪い*識別を予測したことを見出しています。[[ai-literacy|AIリテラシー]]と認知的欲求によって調整されます。較正であって確信ではないことが目標なのです。
- **仕組みを先に据えたアンプラグドのコンピューティング：** 5つの紙と分数の活動で、19名の10代が次のトークンの確率を計算し、自分たちのデータからマルコフ連鎖を構築し、その後、何人かは生成をウェブ検索ではなく確率による語の選択として説明した（[[noh-markov-chains-unplugged-teens-2026|Noh, Morales-Navarro, and Kafai（2026）]]）。
- **認識論的なAIリテラシー：** [[constructing-epistemic-ai-literacy-student-ai-co-programming|Wu（2026年）]]は、生徒とAIの共同プログラミングにおいて、相互作用の78.8%が非熟達志向の目的と信頼できない戦略（外注、検索の求め）に依拠し、高い認識論的な関与を示したのは11.1%のみであったことを示しています。意図的な設計の支援なしには、真正な学習はめったに現れないのです。
- **AIへの問いは狭く生成のパターンを帯びている。** 830のCS2のプロンプトをGraesserのタクソノミーに対して分類した[[student-ai-inquiry-types-cs2-2026|Amoozadeh and Alipour（2026年）]]は、主張、検証、そして手段的なプロンプトが両方のセッションを支配し、第一世代の生徒がより少ない質問を立て検証に依拠した一方、継続世代の仲間はAIを能動的な問題解決の相手として用いたことを見出しました。
- **コピー・ペーストの過度の依存に対する構造的な介入：** [[soft-barriers-copying-ai-programming-2026|AI支援のプログラミングにおけるコピーのための柔らかい障壁]]は、軽量な設計上の介入（例えば、AIの出力の盲目的なコピー・ペーストを思いとどまらせる仕組み）を評価し、それらがAIの支援を妨げることなく過度の依存を減らしうることを見出しました — これは、CS教育における[[cognitive-offloading|過度の依存]]のリスクが、学習者の教育や禁止だけでなく教授設計の修正にも適しているという証拠です。

**チャットボットとの会話との類似は、能力のなさの証拠ではない。** 学部のAIの授業では、Du（2026）は1万6千件を超えるChatGPTの相互作用記録を学生のプログラミングの提出物と結びつけ、学生のコードが同級生のコードよりも自分のアシスタントとの会話に似ていることを見出しましたが、類似性は履修科目の成績や試験の成績を確実には予測しませんでした（[[du-code-similarity-ai-programming-2026|Du (2026)]]）。この尺度は複数の説明がありうる行動の痕跡であり、学習の評価ではありません。
- **教えるエージェントと生産的な練習：** [[chatgpt-teachable-agent-programming-lbt-2024|ChatGPTを用いた教えることで学ぶ]]は、知識の伸びとコードの質を改善した一方、エージェントがあまりに有能であるため誤り修正の練習を損ないました — 設計上の教訓です。エージェントを*意図的に誤りうるもの*にして、デバッグを保ちましょう。
- **支援の統治：** [[llm-programming-support-governance-cs-education|90のシステムの範囲設定レビュー]]は、LLMの支援を限界づけ制御するための**PEA枠組み**（Policy、Enforcement、Authority）を導入しています。過度の依存を制限する[[scaffolding|足場づけ]]を設計するための比較の語彙です。
- **思考の次元は一緒には動かない。** ある中学2年（Year 8）の情報技術の授業58名では、6段階のプロジェクトモデルで包んだエージェントが、26項目の[[self-report-measures|自己報告尺度]]で多視点、統合、創造の得点を上げた一方、[[critical-thinking|批判的思考]]は19.05から19.52で横ばいのままだった。批判的思考が分かれたのは、生徒に直すべき壊れたコードを与え、エージェントの提案に同意するかを尋ねるようプロンプトを書き換えた後だけだった。比較クラスが18.41に対して20.12、総合で77.80に対して86.50である（[[wang-teaching-agents-deep-thinking-junior-secondary-2026|Wang ら（2026）]]）。

- **厳格さではなく統治の適合。** [[instructional-governance-design-computing-education-2026|Dickey（2026年）]]は、六次元の統治のプロファイル — 教授学的な根拠づけ、AIの教授的権威、人間の責任、学習者のエージェンシー、文脈の境界、そして評価の可視性 — を提案し、七つの社内の道具と四つの公表されたプログラミングのシステムにわたって、同じモデルが権威と責任を非常に異なる仕方で配分しうることを示しています。責任ある拡大を予測するのは、道具がどれほど厳格かではなく、教授的機能への統治の*適合*です。
- **適応的なAIチュータリングのための行動的な文脈：** [[tutortrace-learner-behavioral-states-2026|Barron et al.（2026年）]]は、AI支援のPythonコース（N=480）においてIDEのテレメトリから学習者の行動的な文脈をリアルタイムで計算可能にする**TutorTrace**というデータセットとパイプラインを提示しています。それは、AIの問いの前、間、そして全体にわたる活動のタクソノミーを導き、今後の問いが導かれたものか依存的[[help-seeking|援助要請]]を反映するかを分類し（AUROC=.717）、差し迫った問いを予測できます（AUROC=.726）。行動を意識したプロンプトは、予備的な評価において独立した仕事のない問いの間隔を50.0%から20.7%に減らしました。これは、行動的なテレメトリがどう[[intelligent-tutoring|AIのプログラミング・チューター]]を、学習者の明示的な求めだけでなく実際の労力に対して適応的にしうるかを示しています。
- **自分が使うものを構築するという二面性：** CSの生徒の独特な立場は、AIの限界についての[[metacognition|メタ認知的]]な自覚と、AIが生成したコードへの[[cognitive-offloading|過度の依存]]の現実的なリスクの両方を作り出します。[[code-review-genai-cs1|コード・レビューのインタビュー]]と[[critical-engagement-code-completion|批判的な関与の研究]]は、この緊張に直接取り組んでいます。

- **チームのPBLにおけるエージェント的なコーディングと理解：** [[spec-driven-development-ai-agents-sdpbl-2026|Tanaka et al.（2026年）]]は、[[agentic-ai|AIエージェント]]を用いた仕様駆動開発を[[undergraduate-education|学部生]]のソフトウェア工学のプロジェクトのコースに導入し、実装のスループット（追加されたLOC）が2022年から2025年にかけて上がった一方、重いAIの使用がコード理解の低下と重なり、それは教員との一対一の点検の後にのみ回復したことを見出しました。これは、スループットの伸びが理解を保証しないこと、そしてAI支援のコーディングにおける[[cognitive-offloading|過度の依存]]が教授上の監視に適していることを示す直接の証拠です。

- **GenAI の価値が決まるのは、採用ではなく継続である。** 45 の研究（2023–2025 年）の PRISMA レビューは、コード生成とデバッグの改善と、概念的な深さが変わらないことを併せて見出し、継続的な利用は、[[technology-acceptance-model|知覚された有用性]]ではなく、較正された[[trust|信頼]]、検証の技能、制度的な指針にかかっていると論じます（[[yalwa-genai-programming-education-sustained-use-2026|Yalwa ら（2026）]]）。

- **助けが一行目から始まるとき。** バングラデシュの11大学のコンピューティングの学生80名への調査では、新しい課題を試す前にGenAIを開いた20%が、先に試した同級生よりAIなしでの自信が低く、コピーが多いと報告しました。学生が尋ねる前にどれだけ粘り続けたかは、AIをどれだけ頻繁に使ったかよりも、自信と知覚された技能の喪失をよく予測しました（[[aishy-genai-help-seeking-computing-2026|Aishy et al. (2026)]]）。

### エクイティ、文化、そして誰がコンピューティングに入るか

- **参加の拡大：** [[suacode-african-students-motivations|SuaCode]]は、アフリカの生徒のスマートフォンベースのコーディングの動機（中等学校を離れた者の1%未満が基礎的なコーディングの技能を持つ）を記録し、[[equity-in-ai-education|資源の乏しい文脈]]のためのアクセスしやすいAI支援のMOOCに知見を与えています。
- **AIのない関門、AI優先の仕事。** [[ai-free-gates-engineering-students-india-2026|Goutham & Gu（2026年）]]はインドの[[engineering-education|工学]]系学生23人にインタビューしました。1人を除く全員が、AIを排除した就職の選考にAIを使い、他方で雇用主はAIを求めていたため、ふるいにかけられた成績はより少ないものを証明しています。
- **神経多様性と協働：** [[neurodivergent-computing-students|神経多様性のあるコンピューティングの生徒]]は、曖昧な協働の構造に対する不快感を報告しています。構造化された課題、より小さく一貫したチーム、そして明示的な役割が[[accessibility|アクセシビリティ]]を改善します — コンピューティングの教室に入ってくるAIの道具のための設計上の教訓です。
- **文化が知覚される倫理を形づくる：** [[cross-cultural-student-perceptions-genai-computing|カナダと韓国のコンピューティングの生徒]]は、機能的に同一の方針にもかかわらず、同一のAI支援のコーディングの実践を異なって判断しました — 政策の調和は知覚の調和を生みません。[[academic-integrity|学術的誠実性]]と[[equity-in-ai-education|エクイティ]]の関心事です。
- **協働の[[explainable-ai|透明性]]：** [[student-perception-ai-use-collaboration|Graf et al.]]は、互いのAIの利用についての相手のずれた信念が、特に成績の低い生徒について、より低いプロジェクトの得点を予測することを見出しています。協働的なプログラミングには、透明性の仕組み（開示、共有されたログ）が必要かもしれません。

**AIへの関心はコンピューティングへの関心ではない。** ドイツと米国の大学生397名において三つの潜在構成概念として測定すると、AI、コンピュータサイエンス、STEMへの関心は明確に分離した。1因子モデルと2因子モデルは適合がはるかに悪く、測定の不変性は両国の標本で保たれた（[[bewersdorff-ai-interest-cs-stem-2026|Bewersdorff ら（2026）]]）。年齢、性別、専門分野が説明する分散は、AIへの関心ではCSへの関心のおよそ半分であり、性別の差はAIでより小さかった。AIへの熱意をコンピューティングへの関心の代理として扱う募集の議論は、別の構成概念を測定している。

### 倫理教育と労働力

- **倫理から行動へのギャップ：** [[cost-of-ethics-crisis-cs-ethics-education|「倫理の危機の費用」]]は、現代の倫理教育にもかかわらず、CSの生徒が職探しにおいて報酬、勤務地、そして文化を[[ethics|倫理的]]な関心事よりも優先することを示しています。倫理の教授が行動にどう移るかにおける重大な隔たりです。
- **労働力の再編：** [[ai-engineering-computing-workforce-grey-literature-2026|米国の灰色文献の体系的なレビュー]]は、急速なAIの変化が[[governance|制度的]]な適応と競争する「二つの列車の問題」を枠づけ、新興の役割（例えば、[[prompt-engineering|プロンプトエンジニアリング]]、AIの監査、[[educational-policy-ai|AI政策]]）に沿った持続的なAIの能力、倫理/統治、そして技能に基づく資格を促しています。

- **コードに関する機関の指針は、ほとんど空である。** カナダの 27 の機関を対象に、[[ho-silent-on-code-genai-guidance-polytechnics-2026|Ho et al. (2026)]] は、コードに言及しているのは 12 機関で、しかもほとんどが多数ある出力の種類の一つとしてであり、コーディング・アシスタントを名指しした機関、コードの帰属に関する慣行を定めた機関、プログラミング固有の評価の指針を示した機関は一つもなかったことを見出しました。

### つながり

CS教育は[[computational-thinking|計算論的思考]]、[[stem-education|STEM 教育]]、[[automated-assessment|自動化された評定]]、[[prompt-engineering|プロンプトエンジニアリング]]、[[ai-literacy|aIリテラシー]]、[[agentic-ai|エージェンティックAI]]、[[curriculum-design|カリキュラムデザイン]]、[[human-ai-collaboration|人間とAIの協働]]、[[higher-ed|高等教育]]、[[k-12]]、そして[[professional-training|職場学習]]につながります。その最も近い応用上の隣人は[[information-technology|情報技術教育]]です。CS教育はプログラムとアルゴリズムを対象とし、IT教育は展開された組織的なシステムとそれについての実践者の判断を対象とします。それが、両分野が異なるAIの害を議論する理由です。コード生成がプログラミング技能を侵食するかどうかと、AIによるトラブルシューティングが診断の技能を侵食するかどうか、そして卒業生に異なる問いを立てます。システムを構築できるかと、自分が管理するシステムを統治できるかどうかです。それは[[ai-education|AIED]]の道具が用いられかつ構築られる領域であり、[[intelligent-tutoring|知的チューター]]、[[educational-robotics|教育用ロボット]]、[[collaborative-learning|協働学習]]、[[game-based-learning|ゲームベース学習]]、そして[[cognitive-offloading|過度の依存]]のリスクの試験台となっています。

**72の研究の総合とVIE枠組み。** [[kumar-genai-computing-education-systematic-review-2026|Kumar、Wongsirichot, and Nanthaamornphong（2026年）]]は、コンピューティングとプログラミング教育における生成的AIに関する実証的な文献（2022年1月 – 2026年4月、72の研究、33の発表の場）を検討し、この学問を独特なものにする構造的な特徴をまさに前景化しています。AIは評定可能な成果物そのものを生成するため、道具を用いること、技能を学ぶこと、そして評定されることが一つのキー入力に崩れ落ちるのです。14のテーマについての彼らの総合は、この分野で最も再現された効果 — 短期的な効率と完了の伸び（36の研究） — がまた最も誤解を招くものであることを見出しています。それらの伸びは補助なしの成績に[[transfer-of-learning|転移]]せず（21の研究）、[[prior-knowledge|先行知識]]が、支援が持続的な技能になるのか松葉杖になるかを調整します。[[ai-detection|検出]]の研究は薄く（3の研究）、一方、コースの再設計は比較的よく証拠立てられており（25の研究）、このレビューは文献を三つの相互依存的の設計要件 — Verification（検証）、Implementation（実装）、Equity（エクイティ） — に統合しています。AIの出力との批判的関与は、生徒の裁量に委ねられた願望ではなく、生徒の仕事の評定され観察可能な構成要素でなければならないのです（[[scaffolding|足場づけ]]、[[assessment-validity|評定の妥当性]]）。

## 実践への含意

- **AIが容易には通れない評定を設計する。** 道具を全面的に禁止するのではなく、生成的AIの再発する失敗のパターン（インターフェース、抽象クラス、継承、画像に基づく課題）を利用しましょう — [[genai-oop-programming-assessments-2026|生成的AIシステムはそこでは依然として苦労しています]]。
- **自動評定可能な持ち帰りの課題は完了に対する抵抗を提供しなかった。** [[chatgpt-qiskit-homework-autogradable-2026|Kaltchenko & Tiwana（2026年）]]は、Qiskitの課題ごとに50回のChatGPTセッションを行い、150件すべての成果物が実行されて評定者に合格しました。[[personalized-learning|個人化]]が課題の構造ではなくパラメータを変えたからです。救済策は理解の直接的な評定です — 監督された修正または口頭の弁明。
- **信頼を較正せよ、ただ築くな。** [[trust-reliance-ai-education-2026|信頼と依存の研究]]は、より高い信頼が誤解を招くAIの示唆の*より悪い*識別を予測したことを示しています。AIリテラシーと認知的欲求に調整されて、検証と批判的な評価を教えましょう。
- **デバッグと[[desirable-difficulties|生産的なもがき苦しみ]]を生かし続けよ。** 誤り修正の練習を保つ道具または意図的に誤りうるエージェント（[[chatgpt-teachable-agent-programming-lbt-2024|教えることで学ぶ]]）を選び、専門性の逆転効果を避けるためにAIが生成した媒体を個人化しましょう（[[ai-generated-traces-novice-programmers|専門性の逆転]]）。
- **AIの支援を明示的に統治せよ。** LLMの支援の方針、執行、そして権威を定義しましょう（[[llm-programming-support-governance-cs-education|PEA]]）。境界を暗に残さないことです。
- **カリキュラムを検証とエージェントの方向づけへ移せ。** 生成的AIが実装を自動化するにつれて、AIの成果物を理解し確かめることを教え（[[reshaping-cs-education-genai|カリキュラムを作り替える]]）、構造化されたエージェント的なソフトウェア工学の技能を教えましょう（[[ase-26-agentic-software-engineering-curriculum|ASE-26]]）。
- **すべての学習者のために協働を構造化せよ。** より小さく一貫したチーム、明示的な役割、そしてAI利用の透明性は、[[neurodiversity|神経多様性]]のある生徒と公正な協働を支えます。特に、AIの利用についてのずれた信念がプロジェクトの得点を下げるところでは。

- **プログラミングの誤りのLLM適応的な説明（2026年）：** クラウドソースによる研究（N=103）は、LLMが書き換えたエラーメッセージが読みやすさを改善することを見出しましたが、客観的なデバッグの成績は、説明の様式（実用主義的か偶発的か）をプログラマーの技能に一致させるかに依ります — AI支援のプログラミング教育のための足場づけの知見です（[[llm-adaptive-programming-error-explanations-2026|Moraru (2026)]]）。
- **監督は正しさではなく適合性についてのものである（2026年）。** 145人の1年生のソフトウェア工学の学生からの962件の学生とAIのターンを符号化して、[[novice-se-students-oversight-genai-2026|Shakiba と Chaffey（2026）]]は、介入の74.4%が適合性の問題を名指したのに対し正しさを名指したのは16.9%であり、応答の51.0%がプロンプトではなく出力を修正したことを見出しました。

- **「コードについての一致は、評定者がコードを読んでいることを意味する。」** ベンチマークの二人の教員の評価者は、C++ の解答について **0.815** で一致しました。**4** つのモデルが、その天井の 100% を超える区間でそれを上回り、**14** がそれを下回り、**33%** まで下がりました。同じコードの課題で、満点を求める注記が Qwen3 235B の評点を **尺度の 83.2%** 上げ、一連の課題を通じて 7 つのモデルが白紙の解答に点を与えたため、[[porcaro-ai-grading-benchmark-2026|学生のコードに対する評定の一巡には、一致の数字と並べて失敗のテストが必要です]]。

- **「効果はコースのどの段階でも同じである。」** それは作業とともに大きくなりました。**14 段階**の[[rubrics|ルーブリック]]で採点された **60 の完全な Java プログラム**では、ラベルの効果は GPT-4.1-mini で短答式での大きさの **2.8 倍**、Qwen で **2.4 倍**でしたが、Gemini では **0.4 倍**でした。[[porcaro-ai-grader-reliability-2026|課題とルーブリックは、その効果が測るものの一部です]]。したがって、短答式で検証された大きさは、プログラムには転移しません。

## よくある誤解

- **「AIとペアプログラミングする学生は、プログラミングを学んでいる」** 学生とAIの共同プログラミングでは、**相互作用のほぼ80%が答えの外注のような学習しないストラテジーに依拠**し、**深い認識論的関与を示したのは約9分の1**にとどまりました。支配的なパターンは出力のための取引です。
- **「初心者向けの対話エージェントは学習理論に根拠づけられている」** **23の研究のうち4つだけが設計を[[learning-theories|学習理論]]に根拠づけて**おり、したがって証拠基盤の大半は、なぜ機能すべきかの理論なしに、システムが何をしたかを記録しています。
- **「道具立ての文献は、分野の世界的な分布を反映している」** **23の試作のうち17は英語のみ**であり、研究の大半は英語圏の外に由来しています。試作は研究よりも狭い集団に奉仕しています。
