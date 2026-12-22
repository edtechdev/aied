---
connected_resources: [teacherserver]
title: 特別支援教育
created: "2026-10-10T22:54:28-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [ai-education]
ethics: [equity-in-ai-education, inclusive-learning, neurodiversity]
connected_faqs: [ai-disabled-neurodivergent-learners]
level: [special education, k 12, higher ed]
confidence: high
translation_of: concepts/special-education
source_updated: "2026-12-15T09:33:29-05:00"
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
connected_concepts: [differential-effects-across-learner-groups, inclusive-learning, equity-in-ai-education, neurodiversity, universal-design-for-learning, learning-design, student-experience, ai-literacy, k-12, higher-ed, cs-education, generative-ai, discipline-specific-aied]
connected_articles: [tutor-case-bench-challenging-behaviors-2026, seung-basham-cognitive-offloading-swld-2026, special-r1-rl-special-education, dyslexlens-dyslexic-learners-ai, llm-question-generation-deaf-hard-of-hearing-2026, neurodivergent-computing-students, adhd-video-segmentation-computing-education, genai-minoritized-knowledges-disability, embodied-string-learning-blindness-low-vision-musicians, assistive-tech-neurodivergent-higher-ed-review-2026, adapted-stories-social-story-intervention-2026, vlm-task-planning-humanoid-robot-autism-education-2026, randolph-ai-special-education-replication-2026, nzeyimana-ai-special-education-bibliometric-2026, jin-neurodivergent-teachers-llm-robot-2026, disciplinary-literacy-srsd-ai-generated-texts-2026, wang-llm-special-education-materials-2026, keeley-ai-literacy-special-education-graduate-2026, gadzhimusieva-development-pilot-evaluation-driven-learning-2026, zraydi-promoting-innovation-inclusive-education-behavioural-2026, rappa-support-learning-agency-students-disability-2026]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **特別支援教育**——認知、身体、感覚、神経発達上の違いを持つ[[learners|学習者]]に対する教育の設計と提供です。本知識ベースにおける[[ai-education|教育におけるAI]]の[[research-methods-aied|研究]]は、[[personalized-learning|パーソナライゼーション]]、[[scaffolding|適応的な足場かけ]]、そしてアクセシブルなインターフェースを通じて、AI ツールが多様な学習者のニーズをいかに支えられるかを探究すると同時に、障害のある学習者を見落としたり周縁化したりする[[ai-technologies|AI システム]]のリスクも検討しています。

> ⚠️ **特別支援教育は主として[[k-12|K-12]]の用語です。** これは米国の障害者教育法（IDEA）と、初等・中等教育における特別支援教育サービスを規定する権利保障型の個別教育計画（IEP）制度に根ざしています。[[higher-ed|高等教育]]——そして K-12 においても次第に——では、より一般的な枠組みは、**[[universal-design-for-learning|ユニバーサルデザインによる学習]]**（すべての学習者に利益をもたらす先行的な設計枠組み）であり、[[accessibility|アクセシビリティ]]や[[assistive-technology|支援技術]]と並んで用いられ、「特別教育」ではありません。K-12 の特別教育に関する記事と大学の UDL に関する記事は、重なり合うが別個の文脈を扱っています。知識ベースが両方を保持しているのは、研究文献が両方にまたがるためです。高等教育と障害のある学習者に関する出典については、通常は special-education よりも[[universal-design-for-learning|学びのユニバーサルデザイン（Universal design for learning）]]、[[accessibility|アクセシビリティ]]、[[inclusive-learning|インクルーシブ学習]]へ結び付ける方が適切です。

## 検討すべき問い

- このページは、「特別教育」が主として IDEA と IEP に根ざした K-12・権利保障型の用語である一方、高等教育ではユニバーサルデザインによる学習とアクセシビリティがより頻繁に語られると強調しています。なぜこれらの文脈は異なるのでしょうか。その違いは何を明らかにしているでしょうか。
- パーソナライゼーションという AI の約束は、多様なニーズを持つ学習者のためにあるかのように見えます。しかしシステムが「個人の認知プロファイル」に適応できるとしたら、障害のモデルが粗すぎるか、そもそも欠けている場合に何が起こりうるでしょうか。
- 研究には、特定の障害プロファイル（たとえばディスレクシアのある学習者や、ろう・難聴の学習者）のために設計された AI ツールが含まれています。狭いプロファイルに向けて設計することと、最初からすべての学習者のために普遍的（ユニバーサル）に設計することには、どのようなリスクがあるでしょうか。
- 「平均的な」学習者のために作られた AI システムが、意図せずとも障害のある学習者を見落としたり周縁化したりしてしまうことは、どのように起こりうるでしょうか。それを防ぐのは誰の責任でしょうか。
- AI ツールが障害のある学習者を単に便宜的に受け入れるのではなく、真に包摂するとはどういうことでしょうか。実践においてその違いをどう見分けるでしょうか。

## はじめに

特別教育は、AI のパーソナライゼーションと適応の能力が特に大きな期待を寄せられる領域です。画一的な教育とは異なり、[[intelligent-tutoring|AI チューター]]は理論上、個人の認知プロファイル、コミュニケーション・ニーズ、学習のペースに適応できます。本知識ベースの記事は、特定の障害プロファイルのための AI、神経多様性のある学習者の経験、AI と障害に関する批判的視点にわたります。

**障害別の AI チューリング**は、特定の学習者のニーズに合わせて AI を調整します。**[[special-r1-rl-special-education|Special-R1]]**は、[[reinforcement-learning|強化学習]]を拡張し、5 つの障害プロファイルにわたって認知およびコミュニケーションの多様性をモデル化し、ペルソナを意識したプロンプトと思考報酬を用いて各学習者に対するチューターの応答を形成します。**[[dyslexlens-dyslexic-learners-ai|DysLexLens]]**は、ディスレクシアのある学習者が AI ツールをどう経験するかを分析し、識字支援における AI の価値と、解消されないアクセシビリティの障壁の両方を明らかにしました。**[[llm-question-generation-deaf-hard-of-hearing-2026|Chen ら]]**は、[[accessibility|ろう・難聴の学習者]]向けの[[llm|大規模言語モデル（LLM）]]駆動の作問システムを設計し、ビジュアル質問と感情質問の戦略を導入し、対象となるコミュニティと反復的に問いを精緻化することで、テキストベースの AI プロンプトと手話を第一言語とする学習者の間の不整合を克服しようとしました。**[[embodied-string-learning-blindness-low-vision-musicians|Shi et al. (2026)]]**は、盲・弱視の音楽家とともに非視覚的な学習戦略を開発し、障害当事者が主導する[[embodied-learning|身体的]]設計を中心に据えました。これらは[[inclusive-learning|インクルーシブ学習]]や[[neurodiversity|ニューロダイバーシティ]]につながります。

**神経多様性のある学習者の経験**は、自閉症の学生と ADHD の学生を中心に据えます。**[[neurodivergent-computing-students|Zastudil ら]]**は、神経多様性のある情報科学の学生には構造化された課題、少人数で固定されたチーム、明示的な役割定義が必要であることを見出しました——これは[[collaborative-learning|協働学習]]ツールが対処しなければならない設計要件です。**[[adhd-video-segmentation-computing-education|Pimenova et al. (2026)]]**は、AI で区間分割された動画によって ADHD の成績差が解消されたことを示しました。いずれも[[learning-design|学習デザイン]]や[[universal-design-for-learning|学びのユニバーサルデザイン（Universal design for learning）]]につながります。

**批判的視点**は、AI が障害のある学習者を周縁化する仕組みを検討します。**[[genai-minoritized-knowledges-disability|Tali-Otmani]]**は、西洋中心の訓練データのために AI システムが障害を中心とした知を積極的に周縁化すると論じ、[[equity-in-ai-education|公平性]]が懸念する認識論的公正につなげます。

**ディスレクシアにおける検出・支援・パーソナライズ学習にわたる AI。** 2026年の学際的な[[meta-analysis-systematic-review|システマティックレビュー]]（Dabaghi、D'Urso & Sciarrone、PRISMA 準拠、2018–2024年、n=72）は、AI が教育においてディスレクシアのある学生をいかに支援するかを整理し、検出・支援的サポート・パーソナライズされた学習に AI が用いられていることを見出しました——ただしこれらの流れは統合されるのではなく並行して進化しており、統合された教育理論よりも技術的な機会に駆動されています。機械学習ベースの支援教育ツールは 5 つの領域（特定の応用、動機づけ、パーソナライゼーション、推薦、一般的支援）に分類されますが、技術的な性能と分類精度を重視する一方で、生態学的妥当性や教室での実際の導入を見落としています。検出研究（EEG、視線追跡、機械学習モデル）は早期介入を優先し、診断の見込みを示しますが、専門的な装置と管理された環境を必要とすることが多く、通常の学校環境での拡張性とアクセシビリティを制限しています。未解決の課題には、実験的検証の限界、拡張性、機微な学生データに関する[[ethics|教育における倫理]]/プライバシーの懸念、教員支援と研修の不足、言語的・文化的障壁（研究の大部分は英語圏の集団を対象としています）が含まれます。

**この分野の 60 年間の地図。** 1964 年から 2024 年までの Scopus 収録文献 977 件の計量書誌学的分析は、2010 年以降に成果が急激に加速し、米国（12.4%）と中国（9.0%）に集中しており、教育学志向のクラスターよりも技術志向のクラスターの方が密であることを見出しました（[[nzeyimana-ai-special-education-bibliometric-2026|Nzeyimana and Hussein（2026年）]]）。

**学習障害のある学生（SWLDs）における認知的オフローディング。** AI と学習障害のある学生に関する*Learning Disability Quarterly*の特別シリーズに掲げられた概念レビュー、[[seung-basham-cognitive-offloading-swld-2026|Seung & Basham（2026年）]]は、[[cognitive-offloading|認知的オフローディング]]の視点から SWLDs の[[generative-ai|生成 AI]]利用を再構成します。彼らは、生成 AI が**補償的助言にも近道にもなりうる**と論じます。それは、オフローディングの決定が、SWLDs の認知的・[[motivation|動機づけ的な]]プロファイル（実行機能とワーキングメモリの困難、認知的負荷の高さ、努力回避的な成績目標、学業自己効力感の低さ、生成 AI に対する過大な期待）や授業設計とどう相互作用するかに依存するからです。読み書きについては、生成 AI はアクセスへの足場かけ（テキストの平易化、要約、[[multimodal|マルチモーダルAI]]な出力、計画、下書き、推敲のフィードバック）を行いつつ、高次の[[student-engagement|関与]]を保つことができます——しかし過度のオフローディングは、もともともろいこれらの学習者にとっての理解・計画・モニタリングの過程を迂回するリスクを伴い、「[[metacognition|メタ認知的]]な怠惰」を助長し、領域をまたいで識字の困難を悪化させます。この論文は、**教育的[[guardrails|ガードレール]]**こそが鍵となる調整要因であると位置づけ、戦略的なオフローディングの[[teacher-role|指導]]、ツールへの[[trust|信頼]]を適切に較正するための[[ai-literacy|aIリテラシー]]の育成、[[self-efficacy|自己効力感]]を高める達成経験の積み重ね、および課題と[[assessment|評価]]を、技能の発達を代替よりも優先する IEP の目標と整合させること——を推奨しています。これはオフローディングの公正（equity）の次元に知識ベースの特別教育の射程を広げます。アクセスの障壁を下げるのと同じツールが、無防備なままでは SWLDs が最も必要とする練習の代用品になりうるのです。
**AI 生成の介入コンテンツには、生成前の統制が必要である——事後の検討だけでは足りません。** [[adapted-stories-social-story-intervention-2026|Enkhjargal ら（2026年）]]は、共同設計されたソーシャルストーリーツールを実践者が高い有用性と評価した（SUS 86.8）にもかかわらず、画像が一般的に西洋的であり、行動トラッカーが目標に紐づいた臨床的判断と不整合であったと述べたことを見出しました——これらは彼らが生成前に設定していたはずの制約です。

[[vlm-task-planning-humanoid-robot-autism-education-2026|Kudláčková（2026年）]]は、会話ではなく教材から出発します。視覚言語モデルが Shoebox Tasks の写真を読み取り、Nao ヒューマノイドが実行または実演する計画に変換します。Shoebox Tasks は、対象物の中に目標が見えるように設計されています。著者らは6つの課題にわたる計画の正確さを報告しており、学習者のデータはありません。

- **方略の指導は、モデルが書いた文章にも転移する。** 障害のある[[secondary-education|高校]]生4名は、SRSDの指導の後、主題の同定と根拠の引用で約28%から98%超へと伸び、AIが生成した文章での成績は公刊された文章と同等でした（[[disciplinary-literacy-srsd-ai-generated-texts-2026|Pardue and Beach（2026年）]]）。

- **挑戦的な行動こそ、チューターの[[benchmark|ベンチマーク]]が止まるところである。** 特別教育と教育心理学の文献から取った923件の事例に基づく対話のうち、11のモデルの最良のものが、開かれた事例の55.8%、長期計画の43.3%で、記録された介入を満たしました([[tutor-case-bench-challenging-behaviors-2026|Park ら（2026年）]])。

**素材を適応させるときは、制約を前提にせず言い直す必要がある。** Wangら（2026）は20の授業を、教員が書いた6つの特別教育プロファイルに翻訳し、プロファイルに根ざした制約が規則で検証された遵守率を0.56から0.99に上げた一方、制約を落とした改訂パスでは0.97から0.79に下がることを見出しました（[[wang-llm-special-education-materials-2026|Wang et al. (2026)]]）。制約を言い直すと遵守率は0.96に戻り、AIが適応させた素材における安全策は、モデルの能力追加ではなく明示的な制約のループであることが示唆されます。

## 実践への含意

- **対象となる学習者・コミュニティと AI を共同設計する。** [[llm-question-generation-deaf-hard-of-hearing-2026|ろう・難聴の学習者のための作問]]は、テキストベースのプロンプトと手話を第一言語とする学習者の間の隔たりを橋渡しするために、コミュニティと反復的に AI を精緻化することの価値を示しています——AI が学習者に適合すると思い込むのではなく、学習者とそのコミュニティを設計に関与させましょう。
- **汎用的なアクセシビリティではなく、特定の障害プロファイルに AI を適合させる。** [[special-r1-rl-special-education|Special-R1]]は障害プロファイルにわたる認知とコミュニケーションの多様性をモデル化し、[[dyslexlens-dyslexic-learners-ai|DysLexLens]]はディスレクシアのある学習者が直面する識字上の価値と解消されないアクセシビリティの障壁の両方を記録しています——各学習者のプロファイルに沿ったツールを選び、満たされない障壁に注意を払いましょう。
- **神経多様性のある学習者のための協働を構造化する。** [[neurodivergent-computing-students|神経多様性のある情報科学の学生]]には、構造化された課題、少人数で固定されたチーム、明示的な役割が必要です——AI を介した協働活動にもこれらの設計要件を適用しましょう。
- **AI を使って成績差を（広げるのではなく）縮める。** [[adhd-video-segmentation-computing-education|AI で区間分割された動画]]は ADHD の成績差を解消しました——単に自動化するのではなく、成果を均等化するという証拠がある場所に適応的な AI を導入しましょう。
- **障害当事者が主導する身体的設計を中心に据える。** [[embodied-string-learning-blindness-low-vision-musicians|盲・弱視の音楽家]]の研究は、非視覚的で当事者が主導する戦略が既定の視覚的インターフェースを上回ることを示しています——障害のある学習者の専門性を生かして AI を構築し適応させましょう。
- **認識論的な周縁化に警戒する。** [[genai-minoritized-knowledges-disability|批判的視点]]は、西洋中心の訓練データが障害を中心とした知を周縁化しうると警告しています——[[equity-in-ai-education|公平性]]と並んで、AI のコンテンツとツールを認識論的公正の観点から監査しましょう。

[[randolph-ai-special-education-replication-2026|Randolph ら（2026年）]]は、IEP の目標に関する AI 研究を再現し、平均の優位は参加者内モデルでは保たれず、ChatGPT と人間の評定の一致も乏しかったことから、AI が起草した目標を人間が書いた目標と同等に扱うことには慎重であるべきだと示しています。

**エージェントが最初に変えるのはエンゲージメントであり、それが唯一の変化でありうる。** デンマークの特別支援学級のニューロダイバージェントな学生8名が、1回の[[math-education|数学]]のセッションで生成的エージェントを使い、アプリ内のイベントが記録され、12項目の質問紙に回答しました。統制条件も学習の測定もありません（[[gorczyca-khalid-generative-ai-agent-special-needs-2026|Gorczyca and Khalid, 2026]]）。学生はより長く課題に留まり、より頻繁に助けを求めました。残しておく価値のある設計上の注記は、異質な集団にとって、ネットワークや形式の障害の下でのエージェントのもろさが、工学上の煩わしさではなくアクセシビリティの性質だということです。

**AIを教え、ただ助けを受けるだけにしない。** 教室外の小規模な研究で、包摂的な高等教育後のプログラムに参加するIDDのある若年成人10名が、LLMを搭載した[[educational-robotics|ロボット]]を教えられる相手として扱い、失敗したときには指示を調整し環境の手がかりを用いました（[[jin-neurodivergent-teachers-llm-robot-2026|Jin ら（2026年）]]）。移行支援と特別教育のプログラムへの設計上の含意は、[[agency|学習者の主体性]]を保つ役割を試すことであり、その際にはこの研究が収集しなかった成果を測定することです。

## よくある誤解

- **「[[usability-research|ユーザビリティ]]の評定は、支援ツールを正当化する。」** 実践者は共同設計されたソーシャルストーリーツールを**高い有用性（SUS 86.8）**と評価したにもかかわらず、その**画像が一般的に西洋的である**こと、**行動トラッカーが目標に紐づいた臨床的判断と不整合である**ことを指摘しました。高い有用性は実質的な失敗と共存していました。SUS のスコアは、適合性への是認ではないのです。
- **「汎用的なベンチマークは、チューターが特別教育の事例をどう扱うかを教えてくれる。」** 特別教育と教育心理学の文献から取った**923件の事例に基づく対話**のうち、**11のモデルの最良のもの**が記録された基準を満たしました。そして**それが、チューターのベンチマークが扱う範囲の限界です**。標準的な評価は、実践者が最も助けを必要とする事例に届かないのです。
- **「神経多様性のある学習者に必要なのは、設計要件ではなく宿座的対応である。」** [[neurodivergent-computing-students|Zastudil ら]]は、神経多様性のある情報科学の学生に必要なのが**構造化された課題、少人数で固定されたチーム、明示的な役割定義**であることを見出しました。それは全員に益する一般的な設計要件であり、診断の後に与えられる個別の調整ではありません。
