---
title: 形成的評価
created: "2026-10-10T21:53:10-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [adaptive-learning, generative-ai, human-in-the-loop-ai, learning-analytics, llm, personalized-learning]
assessment: [ai-feedback-quality, assessment, automated-assessment, feedback, formative-assessment]
connected_faqs: [ai-feedback-at-scale, ai-diagnosing-student-misconceptions, developing-ai-tutor]
connected_resources: [snorkl, ai-infused-assignment-playbook, embed-my-lesson]
confidence: high
translation_of: concepts/formative-assessment
source_updated: "2026-12-17T11:19:28-05:00"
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
connected_concepts: [pedagogical-patterns, assessment, educational-measurement, automated-assessment, automated-question-generation, assessment-validity, feedback, ai-feedback-quality, feedback-literacy, self-assessment, learning-analytics, personalized-learning, adaptive-learning, scaffolding, self-regulated-learning, human-in-the-loop-ai, intelligent-tutoring, ai-ed-evaluation, summative-assessment, reflection]
connected_articles: [llm-multi-agent-conversation-assessment-2025, causal-modeling-competency-assessment-2026, nicola-richmond-programwide-assessment-genai-2025, ai-feedback-enactment-workflow-2026, care-full-feedback-genai, feedback-futures-genai, sequenced-ai-feedback-learning, learner-centered-feedback-ai, automated-scoring-learning-diagnosis-mechanism-2026, ai-internal-feedback-evaluative-judgments, cotal-formative-assessment-scoring-2026, automated-formative-assessments-a-level-sciences, ai-generated-feedback-higher-ed, ai-learning-tools-engineering-education-needs, genai-teacher-feedback-comparison, chatgpt-feedback-engagement-genai, code-gen, responsible-assessment-ai-era-stanford-2026, zhan-boud-du-authentic-assessment-scoping-review-2025, automated-grading-linux-bash-examinations-large-language-models, instructor-ai-roles-chatgpt-formative-assessment-2026, fenton-oral-exams-ai-authentic-assessment-2025, roe-assessment-twins-2026, harmogen-ai-assessment-rubric-generation, ai-assisted-instructor-supervised-grading-feedback, adaptive-scaffolding-cognitive-engagement-its, yasar-llms-iterative-pedagogical-design-2026, auto-marking-short-answer-science-2026, gpt4-feedback-student-activation-2026, yin-arthur-ai-teaching-assistant-engineering-econ-2026, mesny-innovative-assessment-grading-management-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, ai-feedback-adaptivity-children-plans-2026, chen-automated-scoring-interpreting-self-regulated-learning-2026, hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026, mendonca-llm-feedback-perceived-usefulness-programming-2026, zhu-adaptive-teaching-assistance-genai-big-data-2026, student-llm-use-ai-question-difficulty-data-science-2026, mcnamara-aim-cai-continuous-assessment-2026, etq-ai-conversational-teacher-training-2026, assessment-feedback-trilemma-model-2026, lee-ai-music-quiz-disciplinary-thinking-2026, cassano-llm-mcq-video-transcripts-2026, fudge-teaching-machine-learning-electrical-engineering-2025, shi-ai-efl-formative-assessment-2026, agrati-use-assisted-writing-tools-student-2026]
---
*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **形成的評価** — 進行中の教授と学習に情報を提供するために設計された評価であり、[[summative-assessment|総括的]]な判定とは対照的です。AI教育において、形成的評価はAIによって変容すると同時にAIにとって不可欠です。AIシステムは形成的な設問とフィードバックを大規模に生成・検証・適応化でき、一方で形成的フィードバックは、[[intelligent-tutoring|AIチューター]]と[[adaptive-learning|適応的システム]]が学習を支える主要な機構です。知識ベースの[[research-methods-aied|研究]]は、AIが生成する形成的設問、AIが生成するフィードバック、そしてそれらのシステムの設計と評価を調べます。

## 検討すべき問い
- 形成的評価はループを閉じること — 学習がまだ進行中である*間に*、学生の知らないことを浮かび上がらせ、行動に移せるフィードバックを与えること — を目的としています。それは総括的な判定と根本的にどう異なり、実際にはいつ両者が混同されるでしょうか。
- AIは検証可能な次元において印象的な精度で多肢選択問題を生成できますが、教授上の判断の次元では最も弱いです。正解に強くても[[pedagogy|教育学的]]判断に弱い機械は、何を任され、何を人間が担い続けるべきでしょうか。
- AIが生成するフィードバックは、学生が実際にそれを遂行するときにしか助けになりません — 「遂行されたフィードバック」の条件、すなわち学生が提案を選択・評価・適用する条件は、単にフィードバックを与えられるだけの場合を上回りました。遂行がフィードバックそのものよりも重要なら、形成的フィードバックの設計についてそれは何を意味するでしょうか。
- フィードバックは情報の伝達ではなく、[[ethics|倫理的]]で関係的な実践として記述されます。形成的評価が「AIの粗製品」として量産されるとき、何が失われるでしょうか — そして人間が用意するコメント集と関係的な配慮は何を保てるでしょうか。

## はじめに
形成的評価は[[ai-education|教育におけるAI]]にとって中心的なものです。なぜならそれは[[assessment|評価]]と[[feedback|学習のフィードバック]]の接合点に位置するからです。その目的はループを閉じることです。学生の知っていることと知らないことを浮かび上がらせ、改善のために行動に移せるフィードバックを提供すること。AIはこれを規模で可能にします — 設問を生成し、回答を採点し、個別化されたフィードバックを届ける — しかし知識ベースの研究は、品質が設問の型によって劇的に異なること、そしてフィードバックは学生が実際にそれを遂行するときにしか助けにならないことを示しています。

[[correnti-erevise-validity-argument-formative-assessment-2026|Correnti et al.（2026）]]は、自動化された作文のシステムが真正な形成的な目的に資しうる証拠を提供します。伸びは特徴量のスコアだけでなく改訂の質に現れましたが、それは教師がフィードバックを教室の議論に組み込んだ場合に限られました。

形成的な利用は、書かれた課題ではなく会話としても運用されてきた。7 週間の学士課程の統計学の科目では、19 名のうち 11 名が、試験前の週にコース内容に根ざした対話型の試験官を練習に使い、セッションは平均 53 ターンに及んだ。それらの対話の中で学習として採点されたものは何もなく——事前テストも事後テストも、セッションへの評点もなかった——ため、唯一の成果は、在籍する全員がともかく受験する筆記の[[summative-assessment|試験]]だった。11 名のうち 6 名が 2 回目のセッションに戻り、46 点満点で平均 42.57 点だったのに対し、他の 13 名は 39.2 点で、著者たちは p 値 0.046 に基づき、自己選択の比較としてこれを有意と報告している（[[shingjergji-automatic-conversational-assessment-2026|Shingjergji ら（2026）]]）。

## AIが生成する形成的設問
AIシステムは複数のモダリティにわたり形成的評価の設問を生成しますが、信頼性は型によって異なります。

- **多肢選択問題：** [[code-gen|Duan et al.（2026）]]は、7つの教育学的次元にわたって検証したとき、[[agentic-ai|エージェント型AI]]がコーディング理解のための多肢選択問題を確実に生成できることを示しています——成功率は概念の整合で**98.6%**、フィードバックの質で**79.9%**に達し、AIが検証可能な次元で最も強く、教授上の判断の次元で最も弱いことを示唆します。これはより広く[[automated-question-generation|自動問題生成]]につながります。
- **各選択肢に付されたフィードバック。** [[cassano-llm-mcq-video-transcripts-2026|Cassano et al.（2026）]]は、生成プロンプトにItem-Writing Flawsのチェックリストを埋め込み、自己完結した幹、正解1つ、誤答3つ、そして各選択肢への短いフィードバックを返す多肢選択項目を構築しています。
- **構成ではなく改良。** 同じ研究で、7名の教員が自分の[[online-teaching-and-learning|MOOC]]動画から取った257項目を判定し、準備時間が最大80%減ると見積もり、自分たちの役割をゼロから構成することではなく、使える草稿を改良することだと述べています。

- **易しすぎる生成問題集は形成的な情報を与えない。** 10週間の導入において、AIが生成した練習問題の約70%はすべての学生が正答しました（p = 1.0）。そのため15分から20分ごとに実施された低リスクの小テストは好評でしたが、教授を適応化するための識別情報はほとんど含んでいませんでした（[[student-llm-use-ai-question-difficulty-data-science-2026|An & Wang（2026）]]）。
- **自動エッセイ採点：** マルチエージェントのフレームワーク（例えばMASS）は、[[automated-essay-scoring|エッセイ採点]]において単体の[[llm|LLM]]よりも一貫性を改善しますが、マルチエージェントによる採点決定の[[explainable-ai|解釈可能性]]は未解決の課題です。
- **形成的採点のパイプライン：** [[cotal-formative-assessment-scoring-2026|CoTAL]]は、Chain-of-Thoughtプロンプティングを[[active-learning|アクティブラーニング]]とEvidence-Centered Designと結合し、人間がループに入る[[prompt-engineering|プロンプトエンジニアリング]]によって汎化可能な形成的評価の採点を生み出します。
- **高頻度の[[automated-assessment|自動採点される評価]]：** [[automated-formative-assessments-a-level-sciences|Aレベル理科における自動形成的評価]]は、高頻度で自動採点される形成的評価が[[learning-gains|学習成果]]に与える影響を調べます。[[science-education|理科]]における短答式自動採点のスコーピングレビュー（2017年〜2024年初頭）は、この形成的短答式のユースケースが実際に牽引力を持つ分野であることを確認しています。BERT系モデルは2021年まで自動採点を支配し、その後~2022年からより大きな[[llm|LLM]]のプロンプティングに移り、ドメイン拡張・[[rubrics|rubric-aware]]・Chain-of-Thoughtのモデルが最も良好な成績を収めました — しかしレビューが求める包括的な評価と、未解決の[[bias-mitigation|公平性]]と説明可能性のギャップは、そうしたシステムを媒介されない[[summative-assessment|総括的]]・高リスクな利用に拡張することに警鐘を鳴らしています（[[auto-marking-short-answer-science-2026|Morley et al.（2026）]]）。

- **ゲーミフィケーションされた小テストは、教えることなく楽しめることがある。** 34名の音楽学の[[undergraduate-education|学部生]]は、従来のチュートリアル指導との比較で適応的なAI小テストを最も低く評価し（5点満点でM = 2.74）、推奨するかどうかで21対13に分かれましたが、推奨は話題の理解（3.81対3.62、p = 0.420）ではなく、アプリの使用感（今後の利用3.52対1.54）を追っていました（[[lee-ai-music-quiz-disciplinary-thinking-2026|Lee et al.（2026）]]）。

## AIが生成するフィードバック
知識ベースの研究の大きな部分が、AIが生成する形成的フィードバックを調べています。

- **遂行の問題：** [[ai-feedback-enactment-workflow-2026|Making AI-Generated Feedback Matter]]（学生13,037人、リソース51,296件）は、フィードバックの価値が学生がそれを*遂行*するかどうかにかかっていることを示しています — 学生がAIフィードバックの提案を選択・評価・適用する**遂行されたフィードバック**条件は、単純に指示されるだけのフィードバックを上回りました。
- **ルーブリックが基準を担うとき、AIフィードバックは専門家の教員に匹敵し得る。** 出典を見ない状態で47の大学のプロジェクトグループにランダム化された実験で、共同構築された0〜30のルーブリックと模範解答を与えられたLLMは、専門家のフィードバックに対し非劣性があり*かつ*同等でした（+0.23, 90% CI [−0.46, 0.91]）— 校正したのはモデルではなくルーブリックでした（[[ai-generated-feedback-higher-ed|Grion et al.（2026）]]）。
- **フィードバックは情報の伝達ではない：** [[care-full-feedback-genai|The care-full craft of feedback]]は、フィードバックは情報伝達ではなく倫理的で関係的な実践だと論じます — フィードバックがフィードバックとして成立するのは、学生がそれに意味を見出し行動するときに限られ、量産された「AIの粗製品」を、人間が用意するコメント集による手抜きと対比させます。
- **配列されたフィードバックは裏目に出ることがある：** [[sequenced-ai-feedback-learning|配列されたAIフィードバック]]（励まし → ヒント → 正解、自律性を促すよう設計されたもの）は、ランダム化実験（N=199）において[[student-engagement|動機づけ]]と肯定的な印象を高めたにもかかわらず、実際には学習を**害しました** — フィードバック設計についての教訓的な知見です。
- **学習者中心のツール：** [[learner-centered-feedback-ai|PolyFeed]]は、MLによる提案モデルと[[teacher-role|教員]]の実践を結合し、教員がAIフィードバックの提案をどう採用し適応させるかを示しています。[[ai-internal-feedback-evaluative-judgments|AIに支えられた内的フィードバック]]は、学部生が[[evaluative-judgment|評価的判断]]を発達させる助けとなります。
- **ルーブリック誘導のプロンプティングと役割を意識したフィードバック：** [[yasar-llms-iterative-pedagogical-design-2026|Yaşar et al.（2026）]]は、反復的なルーブリックの共同精緻化 — 成績記述子を明確にし、学習の暗黙の指標を明示的に受け入れること — が、学生の設計課題におけるLLMと人間の一致を54.75%から81.25%へと高めたことを示しました（Cronbach's Alphaは0.393から0.798へ上昇）。最も大きな改善は認知的に負荷の高い「反復と省察」のカテゴリで見られました。教員・査読者・研究費審査員の役割で同じモデルにプロンプティングすると異なる評価的フィードバックが生じ、改訂後のLLMは成績の閾値の適用において一部の人間の評価者よりも一貫していました — これは、人間がループに入る監督を不可欠としつつ、ルーブリック誘導型LLMを形成的フィードバック環境における校正と共同設計の相手として位置づけるものです。
- **一致の数値は方向を隠している。モデルは中間カテゴリへと寄り得る。** 会話に基づく評価の中で対話のターンをタグ付けするLLM評価者は、155件のイベントのうち52.2%で人間のコーディングと一致しましたが、評価者よりもhedgedなPARTIAL_CORRECTラベルを多く使用し（評価者41.3%に対し53.5%）、評価者が一つもフラグを立てなかったターンの5.4%にIRRELEVANTとフラグを立てました（[[llm-multi-agent-conversation-assessment-2025|Hou et al., 2025]]）。
- **AIフィードバックは参加を維持し、規模で成果を押し上げる：** [[gpt4-feedback-student-activation-2026|Geschwind et al.（2026）]]の学部生の演習にわたる1学期のフィールド実験は、個別のGPT-4形成的フィードバック（Hattie & Timperleyの3次元すべて — Feed-Back、Feed-Up、Feed-Forward — にわたるもの）が、8つの自由記述課題全体で最も高い参加を維持し、学生の回答を長くし、最も強い内容面の学習成果を生んだことを見出しました — 質の高い文章によるピアフィードバックが実際に受け取られたときにはピアの成果がAIに並んだことから、この効果は信頼でき一貫したAIによる提供によって駆動されたものです。
- **フィードバックの未来：** [[feedback-futures-genai|Feedback Futures]]は特集号を総括し、問いは[[generative-ai|生成AI]]がフィードバックを生み出せるか*どうか*ではなく、学習を支えるフィードバックをどう設計するかであると論じ、この分野に反復して現れる緊張を蒸留しています。

- **形成的フィードバックの大半は瞬間的であり、持続可能ではない。** 37件の真正評価研究のスコーピングレビューでは、23件が即時の改善のための形成的フィードバックを用いましたが、学生が将来の文脈に[[transfer-of-learning|持ち越す]]持続可能なフィードバックを用いたのは4件のみでした — 現在のAIフィードバックツールが再生産している反応的なパターンです（[[zhan-boud-du-authentic-assessment-scoping-review-2025|Zhan, Boud & Du（2025）]]）。
- **自由記述の[[quantitative-research|量的]]問題のための診断優先のフィードバック：** [[yin-arthur-ai-teaching-assistant-engineering-econ-2026|Arthur（Yin et al. 2026）]]は、Engineering Economicsの計算式問題に対してリアルタイムで個別化された形成的フィードバックを届けます。これは、手書きで非構造的な解法が以前はAIによる支援を阻んでいた領域です。問題ごとの[[machine-learning|XGBoost]]基盤が、学生が提出した数値の答えからルーブリックでラベル付けされた誤りの可能性を診断し（平均適合率0.81、再現率0.79）、対話方式の仕組みは予測の確信度が低いときにのみ中間解答を要求します — フィードバックの正確性と収集の効率を両立させます。
- **LLM形成的フィードバックの規模と限界（体系的な証拠）：** 42件の実証研究（2023〜2025年）のPRISMA準拠の[[meta-analysis-systematic-review|システマティックレビュー]]は、LLMが教員の負担を減らし、規模で迅速かつ個別化されたフィードバックを届けられること — とりわけ大規模な[[higher-ed|高等教育]]のコホートにおいて — を見出しましたが、そのフィードバックは時にあまりに一般的であるか割り当てられた成績と不整合であり、より長く、[[multilingual-learning|多言語的]]で、繊細な課題では信頼性が低下し、形成的AIフィードバックは教育者の監督の下で展開するのが最善であることを裏づけています（[[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz and Wyrwa (2026)]]）。
- **適応性は分離可能な要素であり、装飾ではない：** [[ai-feedback-adaptivity-children-plans-2026|Sukjaitham, Schaaf, Brod & Breitwieser（2026）]]は、ほとんどのLLMフィードバック研究が前提としていることを直接検証する因果テストを提供し、GPT-4の反応条件づけフィードバックを、構造・語調・長さ・[[motivation|動機づけ]]の言い回しを揃えた専門家執筆の一般的な助言（5次元の品質ルーブリックで検証、κ = .76〜1.00）と対比させました。事前登録された被験者内実験で、155人のドイツ人5〜6年生（M = 12.08歳）が6つの「もし〜なら」の計画を改訂したところ、計画の品質は適応的フィードバックの下で中央値**2 → 5**、一般的な助言の下で**2 → 3**へと上昇しました（被験者内 V = 10,440, p < .001, r = .86；条件×時間の交互作用の推定値 = 1.68, SE = 0.14, p < .001、事前の支援差はなし）。子どもは適応的フィードバックをより役立つ（r = .67）と同時により動機づける（r = .74）と評価し、試行レベルでの知覚が改訂の改善幅を予測しました — これにより[[technology-acceptance-model|知覚された有用性]]は情動的な副産物ではなく、経路の一部となります。対照群自体が十分に設計されていたため、この研究は「フィードバック対なし」ではなく、質の高い非条件づけ助言を*超えた*付加価値を示しています。一般的な助言は本物だが限定的な代替物であり、それ自身の中央値で頭打ちになります。計画は中核的な[[self-regulated-learning|自己調整学習]]戦略であり明示的な品質基準を持つため、テストケースとして機能し、偶発性 — 静的な支援と[[scaffolding|足場かけ]]を区別する特性 — を一文の反応の上で直接測定可能にします。著者らは適応性を、学習者の具体的な反応へのフィードバック内容の反応条件づけ適応と狭く定義し、会話的な相互作用性、語調、安定した特性としての[[adaptive-learning|適応的学習]]と区別しています。
- **知覚された有用性は実行可能性を追う：** [[mendonca-llm-feedback-perceived-usefulness-programming-2026|Mendonça et al.（2026）]]は、144人の[[cs-education|プログラミング]]の学生に893件のLLM生成フィードバック事例を5次元で、237件の統合レポートを6次元で評価させ、領域・課題・測定手段を一定に保ちながら教育段階だけを変えました。評価は全体を通じて好意的で、個別回答については学生レベルの平均が4.24から4.43、レポートについては4.11から4.38でしたが、実行可能性と有用性は他の次元が高い中で最も低い評価を受け、それでも実行可能性と知覚された正確性が、知覚された有用性の分散の76%を説明するモデルにおいて最大の相対的重み（32.6%と29.0%）を担い、動機づけと[[personalized-learning|個別化]]が利用意向のレポートレベルモデルで53%の説明率を牽引しました。実行可能性は[[feedback|フィードバック]]研究が最も提供が難しいと扱う次元であるため、このパターンはフィードバックに適用された[[technology-acceptance-model|技術受容]]として読めます。有用性は、フィードバックがどれだけ磨かれているかではなく、学習者が行動に移せるかを追います。

- **オフラインでの一致は実際の性能を誇張する：** [[ai-assisted-instructor-supervised-grading-feedback|Cruz et al.（2026）]]のGPT-4oフィードバックのパイプラインは、362件の提出物のうち83%で教員の評点を0.5点以内で再現しましたが、偶然を補正した一致は中程度にすぎず（ICC(2,1) = 0.49）、過去の答案ではr = 0.92から、教員監督下の実際の利用では0.57へと低下しました。
- **改訂への道筋では理解が実行可能性を上回る：** [[automated-scoring-learning-diagnosis-mechanism-2026|YaoとFan（2026）]]は、課題レベルの診断と提案を分離し、独立した改訂の前に書面による解釈シート（言い換え、影響の説明、不確実性の同定、改訂計画）を学生に与え、構造化された教員の検討、再評価、省察を行いました。2つのそのままの学級における3つの作文サイクル（学生96人、サイクルレベルの観測288件）を通じて、フィードバックの理解が改訂の品質と最も強い関連を持ち（r = 0.501、実行可能性の0.480、診断の正確さの0.445を上回る）、診断群は作文で5.92点の伸びを示し対照群の3.58点を上回りました（Hedges' g = 1.12）。これは、テコの力が診断の実行可能性だけでなく、学生の診断の理解にあることを示しています。

## カリキュラムに根ざし教育者がループに入る設計
[[ai-learning-tools-engineering-education-needs|LearnLens]]は、AI形成的評価における3つの根強い問題に取り組みます。**誤りを認識する評価**（表層的な誤りではなく繊細な推論の誤りを捉えること）、**トピックに連鎖した記憶の連鎖**（ノイズの多い類似性ベースの[[rag|RAG（検索拡張生成）]]を、構造化された[[curriculum-design|カリキュラム]]に根ざした検索で置き換えること）、そして**教育者がループに入る**設計（完全な自動化ではなく教員のカスタマイズと監督）です。これは[[human-in-the-loop-ai|ヒューマン・イン・ザ・ループ]]におけるより広い緊張、すなわち専門家の検証を伴う規模化された自動化に結びつきます。

[[hoppe-teachers-diagnostic-skills-ai-formative-assessment-2026|Hoppe, Loibl & Leuders（2026）]]は、道具が生の観察ではなくそれ自身の主張を生み出すとき、「教育者がループに入る」が何を意味するかを鋭くします。その概念的分析は、AIが生成する診断的推論が質的に異なる証拠であると論じます。なぜならそれらはすでにアルゴリズムによる解釈の産物だからであり、そのため教員には著者らが**メタ診断**と呼ぶさらなる層、すなわち推論を意識的に受け入れ・棄却・修正し、自分自身の文脈的知識と統合する層が必要です。このためのDiaCoMフレームワークを特定することは、AIが生成する推論を状況特性として、受け入れ・棄却・修正の決定を診断的行動として扱い、教員に必要な人物特性を、AIシステムが実際にどう動くかについての知識を含むように拡張します。現在のシステムが主に課題の正答率や所要時間などの成績データに依拠しているため、動機づけの状態と教室の力学はほぼ欠落したままであり、この論文は責任ある省察的主体として教員を — ダッシュボードではなく — 据え続け、アルゴリズムによる主張を判断することを[[educational-development|専門職能開発]]の目標として位置づけます。

推論が学生の成果物ではなく教員自身の誤概念についてであるとき、この競りは両方向に走る。ETQ-AI は診断的質問紙に、[[meta-analysis-systematic-review|メタ分析]]の証拠を引用するよう促した Gemini の層を組み合わせ、教員が言い返せるようにする。その判断はベンチマーク項目の 96.8% で専門家パネルの判断と一致し、教員はそれらの返答を、静的な執筆者のコメントよりも明瞭で実行可能だと評価した（[[etq-ai-conversational-teacher-training-2026|Miranda & Calvani（2026）]]）。

AIの役割を達成水準に合わせることは関連する設計上の一手です。教員志望の理科の教員は、ChatGPTを低達成者の「Patient Tutor（忍耐強いチューター）」、中達成者の「Personal Coach（個人的なコーチ）」、高達成者の「Intellectual Sparring Partner（知的討論の相手）」として記述し、難しい内容の最終的な説明は教員が担い続けました（[[instructor-ai-roles-chatgpt-formative-assessment-2026|Ratniyom et al., 2026]]）。

## 設計上のトレードオフ
| 次元 | AIの適合性 | 人間の要件 |
|-----------|----------------|-------------------|
| 事実的正確さ | 高 | 低 |
| 概念の整合 | 高 | 中 |
| 誤答の選択肢の品質 | 低 | 高 |
| フィードバックの深さ | 低 | 高 |
| ルーブリックの一貫性 | 中 | 中 |

## 評価、フィードバック、学習
AI教育における形成的評価は、学習のプロセスそのものと結びついています。

- **フィードバックのループ：** [[feedback|フィードバックのループ]]は、形成的評価が学習に情報を与える機構です。AIチューターと適応的システムは、こうしたループを規模で閉じます。
- **自己調整学習：** 学生が進捗を監視し調整するとき、形成的フィードバックは[[self-regulated-learning|自己調整学習]]を支えます。AIフィードバックは[[ai-internal-feedback-evaluative-judgments|評価的判断]]を涵養すべきであり、それを置き換えるべきではありません。
- **自動採点が届くのはサイクルの一部の段階であり、すべてではない：** [[chen-automated-scoring-interpreting-self-regulated-learning-2026|Chen & Liu（2026）]]は14週間の準実験を行い、46人の通訳を学ぶ学生が毎週、即時の評点・書き起こし・印付きの誤り・参考となる解釈を返す自動採点システムに解釈案を提出し、対照群は学級全体への教員のフィードバックのみを受け取りました。自動群は全体としてより大きく改善しました（d = 1.03）が、その伸びは欠陥が分解可能で、信号が信頼でき、尺度が敏感であったところにとどまりました。言語的な正確さと論理的な一貫性は向上した一方、情報の忠実性（人間の評価者との一致 r = 0.12）と伝達の流暢さは動きませんでした。[[self-regulated-learning|自己調整学習]]も対応する形で不均一で、実行と監視は評点の伸びと相関し（r = 0.42）、計画と情緒的動機づけは尺度の中点付近に留まり、何人かの学生は低い評点の後に原因を分析するのではなく関与を先送りしました。このシステムはサイクルの遂行段階に届いたのであり、それに先立つ計画段階には届かなかったのです。
- **自動診断から生成された練習へ：** [[zhu-adaptive-teaching-assistance-genai-big-data-2026|Zhu, Luo & Li（2026）]]は、音声と評点の整合、誤りの定量化、Proximal Policy Optimization層を、[[music-education|音楽教育]]のための一つの閉じたループに組み込み、リズムの誤りの信号（再現率91.2%、特異度98.4%）を報酬に変えて生成された練習トラックを導き、120人の学部音楽専攻生による12週間の準実験を通じて、システム群を有利にする有意な群×時間の交互作用（beta = 0.52）を報告しました。著者らはこれを技術的な実現可能性として位置づけ、実際上の読み取りは評価ではなくトリアージです。適合率89.7%ということは、フラグを立てられたリズムの誤りおよそ10件に1件は誤警報であることを意味し、研究の専門家評価者は音楽的表現の支援を最も弱い領域と評価したため、自動化されたループは技術的な訓練に適し、表現的な判断は教員に残ります。
- **スキャフォールディング：** [[scaffolding|足場かけ]]と形成的評価は協働します — AIはその場その場のヒントと促しを提供できますが、配列されたフィードバックの研究は過剰な構造化に警鐘を鳴らしています。
形成的なシステムは、その二人の受け手を一つの判定に潰してはならない。前期の[[physics-education|物理学]]の配備では、授業前チェック、授業内投票、練習ラウンド、小テストがすべて、単一の[[misconceptions|誤概念]]カタログに対して報告された。学生のループ（状況に応じたヒント、個人の誤概念プロファイル、試験準備の見通し）は、授業のループから分けられていた。後者は、次の授業の前に、クラス全体の誤概念ごとの有病率、自信があるが誤っている人数、クラスター化された最もうまく説明できない点を浮かび上がらせた（[[benslama-depthstem-misconception-anchored-physics-2026|Benslama, 2026]]）。授業前チェックは正しさではなく完了で評定された。その仕事は診断だからである。また練習のデータは、練習を誠実に保つため、設計上教員から見えないままにされた。

- **ルーブリックの品質はモデルの選択以上に自動採点の一致を動かす。** 1,200件のLinux/bashの試験回答において、[[automated-grading-linux-bash-examinations-large-language-models|Alonso-Carracedo et al.（2026）]]は、完全なルーブリックと解答例を加えることがすべてのモデルの性能を高めたことを見出しました（最良はGemini 3.0 Pro、人間の上限0.949に対しICC(3,1) = 0.888）。一方、課題の認知的レベルが上がるにつれて一致は単調に低下しました。

- **AIが生成したルーブリックは許容幅内でのみ人間の採点に一致した。** 4つのAIルーブリックは308件のプログラミング回答にわたり人間のベースラインと±5ポイントの範囲でプールされた同等性を満たしました（相関0.948〜0.973）が、5つのルーブリック×課題の組み合わせではそれを超え、GPT-4.1/4oは構造化されたルーブリックで体系的に厳しく採点しました（自由形式の−0.66に対し−4.46）（[[harmogen-ai-assessment-rubric-generation|Mendonça et al., 2026]]）。
- **妥当性と品質：** AIが生成する形成的設問とフィードバックの[[ai-feedback-quality|品質]]と[[assessment-validity|妥当性]]は評価されなければなりません。[[ai-ed-evaluation|AI教育の評価（AI ed evaluation）]]がその方法を提供します。

- **AI採点は妥当性への新たな脅威を加える。** AI採点者は、科学的な推論ではなく言語的な流暢さのような構成に関係ない特徴を報酬し得るため、約100人の指導者による討議から蒸留されたStanford/ETSのホワイトトペーパーは、一度きりの産出を認定するのではなく、継続的で文脈に富んだ証拠を積み上げるべきだと論じています（[[responsible-assessment-ai-era-stanford-2026|McGee et al.（2026）]]）。

- **脆弱な課題は残し、双子を加える。** [[roe-assessment-twins-2026|Roe, Perkins & Giray（2026）]]は、持ち帰りのエッセイと研究レポートが実質的な形成的価値を担っており学習のために保持されるべきで、同じ成果を評価し信頼できる総括的な証拠を供給する第二の課題と対にすべきだと論じています。
- **テクノロジーに支えられた形成的評価は、道具ではなくシステムの性質である。** [[bulut-technology-supported-formative-assessment-2026|Bulut（2026）]]は、それを技術的な能力、教授学的な調整、学習者の主体性、人間の判断の共同の産物として定義し、その価値は自動化ではなく、証拠—フィードバック—省察—行動のサイクルを持続させることにあると論じます。

- **成果物が過程の代わりに立たないように評価を設計する：** [[huda-formative-assessment-cognitive-offloading-2026|Huda & Syafira（2026）]]は、ある学部の科目の形成的評価を、3回の草稿、それぞれについての5分間の録音された弁明、そして学生自身の以前の推論との比較を中心に組み直した。彼らが報告するのは1クラス30名での実現可能性であり、測定された効果ではない。原則は移植可能である。[[cognitive-offloading|オフロード]]がリスクであるとき、学習の証拠は、モデルが学生の代わりに生み出せない過程でなければならない。

- **訂正を成績に組み込む。** [[fudge-teaching-machine-learning-electrical-engineering-2025|Fudge et al.（2025）]]は、再提出ごとに10%の減点で宿題の反復提出を認め、書面と口頭の訂正試験（100%まで採点される）を当初の中間試験と平均します。これはフィードバックの介入ではなく採点方針の機構です。訂正を試みることを、大規模なクラスで前提科目に多くの学生が遅れているコースにおいて点に値させます。

## リスク：評価の監視化
形成的評価のシステムは、学習支援の道具から行動監視のインフラへと移行し得ます。適応的な個別指導を可能にするのと同じデータの流れは、[[governance|aIガバナンス]]が弱ければ懲罰的な追跡も可能にします。これは[[privacy|プライバシー]]や[[well-being|学生のウェルビーイング]]と結びつき、学習を監視するのではなく支える形成的システムを支持します。

監視のための設計をせずに観察可能性を設計することはできます。それは、学習についての擁護可能な判断のために評価が実際に生み出すエビデンスであり、倫理ではなく実現可能性で費用を払う設計上の優先事項として扱われます（[[assessment-feedback-trilemma-model-2026|Pedlow et al.（2026）]]）。

## 実践への含意
- **設問の型をAIの信頼性に合わせる：** 検証可能な次元（概念の整合、正しさ）にはAIを用い、教授上の次元（誤答の選択肢の品質、フィードバックの深さ）では人間の判断を保つ。
- **提供だけでなく遂行のために設計する：** AIフィードバックは学生がそれを選択・評価・適用するときにしか助けにならない — 遂行を支えるワークフローを構造化する。
- **フィードバックの量よりも設計が重要：** 配列された、あるいは過剰に構造化されたフィードバックは裏目に出ることがある。学生の意味形成と自律性を支えるフィードバックを優先する。
- **教育者をループに入れ続ける：** カリキュラムに根ざし教育者がループに入るシステムは、関連性を高めノイズを減らす。
- **品質と妥当性を評価する：** AIが生成する設問とフィードバックを、生成速度だけでなく品質・妥当性・[[equity-in-ai-education|公平性]]について評価する。
- **形成的評価をツールキットではなく哲学として扱う。** [[mesny-innovative-assessment-grading-management-2026|Mesny, Roberge-Maltais & Galy（2026）]]は、高等教育のより広い文献を「学習のための評価」パラダイムに統合し、形成的で継続的で個別化された[[feedback|フィードバック]]を、単なるツールキットではなく包括的な哲学として位置づけます — 形成的な目的と[[summative-assessment|総括的]]な目的を両立させ、[[agency|学生の主体性]]、自己調整、[[metacognition|メタ認知的]]スキルを前景化します。彼らは、この哲学を実現できる5つの相互に強め合う実践（[[authentic-assessment|真正評価]]、自己評価と[[peer-assessment|ピア評価]]、再評価、[[mastery-learning|基準に基づく採点]]、ungrading）を同定しつつ、それらの受容が高等教育の領域間でいかに入り組んでいるかを指摘しています。

- **継続的な評価は形成的記録そのものを再枠づける。** AIM-CAI参照アーキテクチャ（実装ではなく立場表明論文）は、一回ごとの評価を主要な証拠基盤として置き換える6層のインフラを提案します。すなわち複数の基盤にまたがる証拠の生成、出典の文脈を保つ直列化、AIによる媒介を受けた意味的な翻訳、心理測定的な解釈、縦断的な力量のプロファイル、連合的なガバナンスです。その変更表は変化を明確に述べています。課題ごとのフィードバックは、助言と省察を支える縦断的なフィードバックになり、成績は進化する力量のプロファイルになり、資格は透明な発達の記録になります。ガバナンス層はこの論文の主張です — 名前を付けられた7つの緊張（相互運用性対地域の自律性、プライバシー対有用性、学習者の主体性対予測的な自動化、監視対支援など）がそれぞれリスクと対応に対応づけられ、統治されない継続的な推論が支配的な文化規範を特権化するという警告とともに提示されます。新規性の主張は統合的です。構成要素は存在します。貢献はアーキテクチャとガバナンスの地図です。（[[mcnamara-aim-cai-continuous-assessment-2026|McNamara and Hasnine (2026)]]）

## よくある誤解
- **「生成された練習用の設問は有用な形成的シグナルを与える。」** **易しい生成設問のバンクは形成的シグナルを一切与えません**。**10週間の展開**では、**AIが生成した練習用設問のおよそ70%が、すべての学生によって正答されました**。全員が通るバンクは、誰が何を必要としているかについて何の情報も運びません。
- **「設問生成の信頼性は形式を問わず一様である。」** AIシステムは様々な様式にわたって形成的設問を生成しますが、**信頼性は型によって異なります**。多肢選択もその一つです。生成された設問を形式を越えて交換可能として扱うことは、生成がどこで信頼できるかを見えなくします。
- **「学生にAIフィードバックを与えれば遂行が生じる。」** **遂行の問題**は、フィードバックの質とは別に記録されています。フィードバックを受け取ることと、それに基づいて行動することは別の段階であり、形成的評価が成功するか失敗するかは第二の段階にあります。
