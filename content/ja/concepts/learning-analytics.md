---
title: ラーニングアナリティクス
created: "2026-10-10T22:38:09-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
pedagogy: [student-engagement]
technology: [knowledge-tracing, student-modeling, edtech-platform]
assessment: [feedback, formative-assessment]
ethics: [privacy]
page_kind: [evaluation]
confidence: high
connected_faqs: [asynchronous-online-courses-ai]
methods: [ai-ed-evaluation]
translation_of: concepts/learning-analytics
source_updated: "2026-12-20T02:50:44-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [automation-bias, explainable-ai, knowledge-tracing, student-modeling, formative-assessment, privacy, edtech-platform, student-engagement, ai-ed-evaluation, feedback, higher-ed, k-12, llm, simulating-students, self-report-measures, recommender-systems-and-learning-paths, student-support-and-success, sensor-and-gaze-analytics]
connected_articles: [radmehr-clicksight-clickstream-learning-strategies-2026, taufer-human-ai-interaction-haidl-2026, ai-integrated-math-argumentation-teacher-noticing-2026, factria-responsible-institutional-analytics-2026, ai-supported-lecturer-decision-making-2026, villegas-ch-federated-explainable-learning-analytics-2026, llm-interaction-depth-task-quality-recall-2026, learning-analytics-to-educational-interventions-2026, claassen-learning-analytics-genai-learning-design-2026, at-risk-students-ml-prediction, engagement-intensity-learner-modeling, misiejuk-cognitive-offloading-prompting-2026, teaching-feedback-classification-benchmark, wordstream-glass-learning-analytics, trace-course-grade-prediction-2026, student-llm-interaction-taxonomy-review-2026, sc2r-counterfactual-recourse-educational-2026, bayesian-cognitive-diagnosis-personalized-learning-paths, distilling-self-explaining-lm-learning-analytics-2026, lopez-pernas-llm-appropriate-student-support-2026, llm-agents-collaborative-problem-solving-simulation-2026, astra-multi-agent-tutoring-benchmark-2026, determinants-chatgpt-use-higher-education-2026, mejia-domenzain-ml-findings-teachers-blended-2026, pradeesh-outcome-knowledge-tracing-affinity-2026, an-goel-self-directed-modeling-2026, schuetze-knowledge-tracing-forgetting-2026, zhang-ml-student-progress-programming-2026, learning-paths-patterns-learning-design-2026, pulla-parsons-problem-tool-2026, a4l-analytics-pipeline, league-ethical-governance-student-data-2026, learning-analytics-genai-secondary-writing-2026, edtech-privacy-deferral-2026, synthetic-educational-data-structural-fidelity-2026, akcapinar-ai-cheating-risk-lms-prediction-2026, thomas-breaking-learning-system-wall-2026, liu-course-integrated-ai-tutoring-rct-2026, kim-ai-embodied-learning-review-2026, liu-teaching-analytics-dashboard-2026, wang-yi-semantic-learning-analytics-moral-reasoning-2026, reding-discussion-boards-tam-ai-analytics-2026, wyszynski-genai-user-input-engineering-statics-2026, konca-digital-traces-critical-online-reasoning-2026, lluch-learning-analytics-self-regulation-2026, martinez-martinez-valuable-resources-feature-selection-2026, glandorf-discoagent-context-operationalization-2026, boujmiraz-student-performance-prediction-review-2026, borchers-writer-relative-pace-srl-writing-2026, peng-collaborative-learning-analytics-dashboards-2026, yucepur-student-facing-learning-analytics-indicators-2026, alj-bouayad-explainable-ai-lightgbm-shap-2026, singh-digital-solidification-learning-analytics-south-africa-2026, bucalon-applying-generative-learning-analytics-cycle-2026, polat-predicting-student-outcomes-open-high-2026, boulhrir-education-mapping-adaptive-learning-learning-2026, harrington-user-wants-needs-resistance-postdigital-2026, omarbekova-temporal-attention-hybrid-deep-learning-2026, yang-machine-learning-predictive-school-management-2026, ovtsarenko-forecast-student-dropout-risk-technical-2026, xu-evaluating-21st-century-competencies-postsecondary-2026, ren-fine-grained-causal-effect-estimation-2026, cohn-multimodal-methods-mmla-review-2026, sivenas-yolo-detector-baselines-scb-2026]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **ラーニングアナリティクス**——学習とその最適化を理解する目的のための、[[learners|学習者]]とその文脈に関するデータの測定、収集、分析、報告です。AI はラーニングアナリティクスを、記述的なダッシュボードから予測的・処方的なシステムへと変革しました。

## 検討すべき問い

- 多くの人は、学習データをより多く集めれば自動的に教育が改善すると仮定します。このページは、アナリティクスが介入へとフィードバックされるときにのみ意味を持つ、と論じます——さもなければ、それらは学習を変えることなく単に記述し、旗を立てるだけです。あなたは、何の行動にもつながらなかったデータ収集をどこかで見たことがあるでしょうか。
- あるダッシュボードが、ある学生が「危険にある」と告げたと想像してください——それは予測です。それを、教師や機関が実際に実行できる真正に実行可能な助言から切り分けるものは何でしょうか。このページは、予測だけでは十分でないと示唆しています。
- このページは、AI がラーニングアナリティクスを、何が起きたかの記述から、何が起きるかの予測、次に何をすべきかの処方へと動かしたと述べています。この 3 つの世代のうち、あなたはどれを経験し、他には何が欠けていたでしょうか。
- ある研究では、3 つの異なる AI モデルが同じ学生データに対して著しく異なる支援計画を生み出し、アナリティクス指標と推奨された助けとの間の関連はほとんど弱いものでした。これは、AI の助言を額面通りに信用することについて何を示唆するでしょうか。
- ラーニングアナリティクスはプライバシーの緊張の中にあります。データがより細かければ、より明らかになり——そして介入もより強力になります。あなたやあなたの学生について何が収集されるかの線をどこに引くでしょうか。そして、それを決めるのは誰でしょうか。

## はじめに

## AI によって強化されたアナリティクス

- **予測的アナリティクス:** 学習者の相互作用データに対する[[machine-learning|機械学習]]が成果を予測します——[[at-risk-students-ml-prediction|危険にある学生の特定]]から[[knowledge-tracing|知識状態の推定]]まで。
- **検証は予測と同じくらい重要です。** [[schuetze-knowledge-tracing-forgetting-2026|Schuetze, Yan, and Carvalho (2025)]]は、予測的な知識状態モデル（BKT、BKT-with-Forgetting、AFM）が、完全なセッション履歴に遡及的に適合されるときには正確に見えるのに、**時間に基づく交差検証**——まさにアナリティクスが実際に展開される仕方である、先行するセッションから次のセッションを予測する方法——のもとでは、学習者のパフォーマンスを過大評価し、間隔／忘却の動態を見落とし、練習条件の順序を誤りうることを示しています。アナリティクスへの教訓——遡及的適合は[[longitudinal-research|縦断]]データ上の貧しい前方予測妥当性を隠しうるため、指標とダッシュボードのモデルはウォーク・フォワードで検証されるべきです。
- **推定の背後にある項目と属性の対応関係を検証してください。** 項目を属性に結び付ける Q 行列は仮定であり、データではありません。918 項目の分析的思考課題のうち 14 項目で棄却された項目は、修正後、見せかけの知識状態パターンを 14.2% から 3.8% へ削減しました——したがって習熟度のアナリティクスは、予測的な適合だけでなく Q 行列も監査すべきです（[[bayesian-cognitive-diagnosis-personalized-learning-paths|Feng & Huang, 2026]]）。
- **[[curriculum-design|カリキュラム]]に根差した予測的アナリティクス:** [[pradeesh-outcome-knowledge-tracing-affinity-2026|Pradeesh et al. (2026)]]は、成果基盤型教育（Outcome-Based Education）の中で LMS の相互作用と達成度データから直接コース成果を追跡し、OBE 親和性マッピング（コースとプログラム成果の関係）を用いて概念間の結びつきを構造化し、記憶拡張ネットワークを用いて成果を横断する影響をモデル化することで、知識状態を推定します。実在の大学の工学データで 89.81% の AUC に達し、DKT、DKVMN、EKT、SimpleKT を上回りましたが、汎用的な ASSISTments データでは同等（優位ではない）に留まりました。
- **行動の時間枠を伴う解釈可能な進捗予測:** [[zhang-ml-student-progress-programming-2026|Zhang, Jeffries & Koprinska (2025)]]は、大規模なオンライン[[cs-education|プログラミング]]コースで、内容との相互作用ログの特徴からモジュール単位の学生の進捗を予測します。ブラックボックスと同等の精度（85–91%）を持つガラスボックスの決定木を用い、モジュールの締切の 7～8 日前まで「未提出」のドロップアウト結果に旗を立てます——生のリスクの旗ではなく、[[teacher-role|介入]]のための明示的でリアルタイムな時間枠です——そして、関与から離れたが危険にある者、関与から離れたが成功した者、関与し高い達成をする者、という探索的な類型も示しています。
- **この分野の予測文献が実際に含んでいるもの。** 2017年から2024年の間に発表された72件の研究を対象とする[[meta-analysis-systematic-review|PRISMA]]レビューは、この分野が成績ではなくカテゴリを主に予測していること、機械学習が深層学習より約3倍多く報告されていること、そして31回の言及があるランダムフォレストと30回の決定木が最も一般的なモデルであることを見出しました（[[boujmiraz-student-performance-prediction-review-2026|Boujmiraz, Darhmaoui and Drissi el Maliani, 2026]]）。8件の研究がOULADを、5件がUCIの記録を用い、データセットの74%超が4,000件未満の事例しか持たないため、データセットを横断して勝つアルゴリズムは存在せず、機関を横断する一般化は検証されないままです。

- **承認は関与のパターンを予測しません。** GAI 支援のプログラミング科目における学習者向けアナリティクスツールの痕跡データは、27 人の学生を深い探求者、自己志向の探求者、仲間志向の探求者、そして最終段階の限定的探求者のプロファイルに分けましたが、アシスタントに対する好意的な知覚はそれらのプロファイル間で有意に異なりませんでした（[[sun-gai-learning-analytics-behaviors-2026|Sun et al. (2026)]]）。

- **機関を横断する連合的で解釈可能なリスクモデリング（2026）。** [[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch et al. (2026)]]は、連合学習を通じて複数の（シミュレートされた）機関にわたりマルチタスク（成績＋ドロップアウト）モデルを訓練することで、リスクモデリングを単一機関の予測を超えて拡張します。これにより生の学生データは各機関から出ることはありません。統制された異質性（ラベルの偏り、クラスの不均衡、時間的ドリフト、構造的な欠測）のもとで、モデルは順位付けの精度（OULAD AUC 0.918）と構造的に安定した特徴量重要度の順位を保ちますが、確率的な較正はドリフトします——順位付けのパフォーマンスと確率の信頼性が乖離します。早期警戒システムにとってこれは、敷居に基づく介入には機関ごとの較正が必要かもしれないという注意であり、アナリティクスを識別力、較正、頑健性、解釈可能性を同時に評価せよという論拠です。
- **合成データの検証は、プライバシーを保つアナリティクスの前提です。** 4 つの年次学習習慣コホート（18 週間にわたり 117〜120 人の学習者）の合成版に対する構造的確認は、4 コホートのうち 2 つで分割記述子が密接に一致した一方、週ごとの変動は例外なく 2.6 倍から 4.9 倍低く（実コホートの 0.399〜0.539 に対し変動係数 0.086〜0.152）、25 件の検証依頼にわたり合成の予備データで得られた発見のうち実データで確認されたのは 36% のみでした（[[synthetic-educational-data-structural-fidelity-2026|Inoue & Yasutake (2026)]]）。
- **信号はカタログの小さな一片にあり、どの一片かを選ぶのは選択器である。** コースの最終段階で 286.91 の平均リソースのうち 20 を保持すると、四方向の成果の正確さが初期の約 50% から後期の約 70% へ上がりました——ただし遺伝的探索がそれを選んだ場合に限ります。5 つの選択器による投票のアンサンブルは、初期と最終段階で全リソースのベースラインを少なくとも 2% 下回りました。遺伝的選択器はそのベースラインを 5% から 10% 上回り、投票の選択器を最大 8% 上回りました（[[martinez-martinez-valuable-resources-feature-selection-2026|Martínez-Martínez、Montoliu、Remolar（2026）]]）。中核の `oucontent` 教材がどちらの選択でも支配的でしたが、投票の選択器はその約半分をそこから引き、20 種類のリソースのうち 10 種類しか使っていません——したがって、どのリソースが「重要」かは選択手法の出力であり、コースの性質ではありません。
- **関与のアナリティクス:** [[student-engagement|関与の測定]]と[[engagement-intensity-learner-modeling|強度のモデル化]]が、学生が AI システムとどう相互作用するかを定量化します。
- **完了率は関与の崩壊を隠しうる。** グループ単位で無作為化された[[higher-ed|大学]]の試験では、コース統合型の[[intelligent-tutoring|AI 家庭教師]]が宿題の提出を変えなかった一方で、プラットフォームへの参加は急落しました。ページ閲覧は 0.37 標準偏差、活動日は 0.51 の低下です。したがって重要だったアナリティクスのシグナルは、平坦なままの完了率ではなく、ツールが置き換えた活動でした（[[liu-course-integrated-ai-tutoring-rct-2026|Liu et al. (2026)]]）。
- **フィードバックのアナリティクス:** [[teaching-feedback-classification-benchmark|フィードバックの分類]]と[[ai-feedback-quality|質の評価]]が、学生が受け取るフィードバックを分析します。
- **教授についての証拠としてのフィードバック。** [[rag|検索拡張]]のパイプラインが、4 つのコホートからの 6,072 件の採点フィードバックをカリキュラムに整合した誤りのパターンに変え、人間のレビュー者との一致率は記録の 89.1% で、専門家が設計した分類体系の 74.7% を上回りました。教授チームはそのパターンを用いてコースの改訂を提案しました（[[hua-curriculum-aligned-feedback-rag-2026|Hua et al., 2026]]）。
- **ネットワーク分析:** [[misiejuk-cognitive-offloading-prompting-2026|共起ネットワーク分析]]と[[epistemic-emotions-collaborative-problem-solving|認識論的ネットワーク分析]]が、相互作用のパターンを明らかにします。
- **プライバシーの緊張:** アナリティクスがより細かく AI 駆動になるにつれて、[[privacy|プライバシー]]の懸念は増大します。
- **学生データのためのガバナンス見直しの枠組み。** LEAGUE は 6 つの柱——合法性、[[equity-in-ai-education|公平性]]、主体性、ガバナンス、有用性、設計による倫理——を提案し、FERPA と GDPR の遵守を床とし、モデルがドリフトするにつれ定期的な再評価を推奨しています（[[league-ethical-governance-student-data-2026|Varadaraju & Vijayakumar (2026)]]）。

センサーと視線のアナリティクスは、同じ学習者モデルに供給する第二の計器群であり、視線追跡、EEG、皮膚電気活動、心拍を用いて注意、関与、[[cognitive-load-theory|認知的負荷]]を推定します（[[sensor-and-gaze-analytics|センサーと視線分析]]）。その妥当性と同意の問題は痕跡データのものより急峻です。測定が生体計測であり、身体から心理状態への一歩が解釈だからです。

**コースの並行性をモデル化してください。列だけではありません。** TRACE は学期内のすべてのコースに同じ位置符号化を与え、コースと成績を結合して予測することで、成績予測の誤差を 0.1339 MAE に削減しました——10 年分の機関データにおいて、成績のみのトランスフォーマーからの 46.4% の削減です（[[trace-course-grade-prediction-2026|Savala (2026)]]）。

**相互作用のデータは、モデリングの問題である前に表現の問題です。** [[taufer-human-ai-interaction-haidl-2026|Taufer et al. (2026)]]は、人間と AI の各交換を、要求を動機づけた計算、要求、応答、利用者のフィードバック、そして後に続く実行を運ぶ一つの構造化された記録として扱い、孤立したプロンプトとしては扱いません。35 人の学生による展開での 140 の学生と課題の対では、相互作用の数だけでは正常に実行されたセルと r = 0.12 でしか相関せず、同じ呼び出しでも周囲の状態に応じて誤りの回復、次のステップ、概念の確認、検証になりえました。アクセスを持ちながら相互作用がまったく生じなかった 37 の対もあり、ログにおける AI 利用の不在は必要の不在として読めません。

## ラーニングアナリティクスのサイクル

ラーニングアナリティクスは、正典的には、学習者の活動がデータを生み、それが尺度と指標に処理され、**介入**へと翻訳され、そして介入が学習者活動へフィードバックして輪を閉じる、というサイクルとして枠づけられます。介入の段階こそが、アナリティクスを単なる監視や予測から区別するものです。それがなければ、アナリティクスは記述し旗を立てるだけで、学習を変えることはありません。このサイクルは、AI ツール（ダッシュボード、フィードバック生成器、処方的な推薦器）がパイプラインのどこに位置し、どの段階を自動化するかを理解するための組織的な枠組みです。

**指標の前の段階——どのトレースが構成概念を操作化するかの決定——は委任できるが、判定は委任できない。** [[agentic-ai|LLM エージェント]]の DiscoAgent は、学習環境とそのログを閲覧し、課題要件、足場かけ、インターフェース上の制約を文書化したうえで、構成概念のリストに対して指標の仕様と Python 実装を書き出す（[[glandorf-discoagent-context-operationalization-2026|Glandorf et al. (2026)]]）。6 つの文脈、1,064 名の学習者を通じて、専門家が精選した文脈質問の 92.6% に正しく回答し、専門家は 72 の指標のうち 86% を構成概念に関連すると判定し、その 53% は主に構成概念によって駆動されていた。限界は文脈的というより証拠的である。関連指標の 58% が証拠の忠実性への懸念を引き起こし、その多くはトレースのフィルタが狭すぎるか広すぎることであり、10 名の専門家は構成概念に関する判断（3.2 から 3.1）よりも生成されたコード（セッションの尺度で 3.6 から 4.2）を信頼した。

同じコースのデータと同じ三つの仕様を与えられた二つのコーディングエージェントは、それぞれ動作するダッシュボードを作り上げ、どちらも、どの仕様も要求していなかったリスクの列——On Track、Monitor、At Risk——を加えました。その列は六つの CSV ファイルを統合するコードの中で作られたため、あらゆるグラフに先行し、インターフェースのレビューがその閾値を定めた規則に出会うことはありません（[[bakharia-hidden-inference-agentic-dashboards-2026|Bakharia, 2026]]）。

学習者向けダッシュボードは、その到達範囲と同じ程度にしか優れていません。香港の第 9 学年の[[writing-education|執筆]]研究では、プロンプト分類器はマクロ F1 0.757 に達し、46 人の学生の約 3 分の 1 が 3 つの生成 AI 使用ダッシュボードを開き、写し取りと学習志向の[[prompt-engineering|プロンプティング]]におけるグループ差は信頼できるものではありませんでした（[[learning-analytics-genai-secondary-writing-2026|Fong et al. (2026)]]）。

アナリティクスは、学生が課題に取り組む前にその課題を監査できる。STEM分野の[[undergraduate-education|学部生]]26名を対象とした4回のフォーカスグループでは、ディスカッションボードの[[technology-acceptance-model|知覚有用性]]はプラットフォームではなくプロンプトの認知的要求水準に沿って変化しており、それゆえ設計上の対応は、作成途中のプロンプトを分類して修正案を提案する教員向けダッシュボードとなっている（[[reding-discussion-boards-tam-ai-analytics-2026|Reding, Gartner and Nugent, 2026]]）。[[ai-detection|検出]]にはこれと鏡像関係にある盲点がある。5,000件を超えるプロンプトを572問の問題バンクと照合したところ、121件が類似度75の閾値を超え、手作業によるレビューで74件が解答を求めるものと確認されたため、逐語的なコピーは可視化されたが言い換えは可視化されなかった（[[wyszynski-genai-user-input-engineering-statics-2026|Wyszynski, Barry and Dosse, 2026]]）。

[[qualitative-research|質的]]データの頻度符号化は入口であり、判定ではありません。10 人の参加者の研究では、ある教師は頻度符号化を生産的な入り方として読み、他の教師はそれが希だが決定的な回答を覆い隠すと警告しました。そのため設計は、すべての集約ビューを学生の原文のテキストに結び戻しています（[[wordstream-glass-learning-analytics|Nguyen et al. (2026)]]）。

## 記述から介入へ

- **エビデンス基盤はまだ介入のエビデンスではない。** 学生、専門分野、教育者、機関の水準にわたる四つの研究を統合し、[[learning-analytics-genai-learning-design|Rienties, Divjak, and Law (2026)]]は、この分野が横断的、[[self-report-measures|自己申告]]、談話ベース、専門家の判断によるデザインに支配されていることを見出し、因果的な機構とより長期的で分配的な成果を検証する介入研究を求めています。
- **介入の種類は相互に置き換え可能ではありません。** 39件の実験的・準実験的研究を対象としたPRISMAレビューは、[[self-regulated-learning|自己調整]]と知識の成果に結びついたプロンプト、注意の過程に結びついたキュー、行動的エンゲージメントに結びついたナッジを見いだしました。したがって、介入はそれが狙う成果に合わせて選ぶべきです（[[rako-prompts-cues-nudges-systematic-review-2026|Rako, Šimić and Rienties, 2026]]）。

**ランダム化された促しの設計が因果の錨を与えます。** ASSISTments におけるランダム化された促しの実験では、[[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|Lim, Heffernan & Sales (2025)]]が、プラットフォームに不慣れな教師に対し、課題を作成した後に課題レポートを見るようランダムに促しました。
330 人の教師の分析サンプル（統制 156、促し 174、付加価値については 281）のうち、最初の課題レポートを見ることは次の課題の完了を有意に高め（Anderson-Rubin F = 4.092, p = 0.044）、全体で少なくとも 2 パーセントポイントでした。
44 人未満のクラスでは利得は少なくとも 24.5 パーセントポイントでした（AR F = 7.475, p = 0.007）。一方、121,890 件の課題のうちレポートが閲覧されたのは 54.0% にとどまり、開始と付加価値の成果は動きませんでした。同じプラットフォームのデータは、この分野で最大の閉ループの評定事例も運んでいます。[[johnson-student-ratings-automatically-generated-questions-2025|Johnson et al. (2025)]]は、5,214,211 件の学生と問題のセッションを分析し、低評価（1,000 件あたり 2.00）が生成器の制御する特徴と連動し、学生レベルの分散が問題レベルの分散を支配することを見出しました（BIC 101,572.9 対 123,342.0）。

ラーニングアナリティクスは、ナレッジベースにおいて 3 つの世代を通じて進化してきました。記述的（何が起きたか）、予測的（何が起きるか）、処方的（私たちは何をすべきか）です。AI は処方的な層——[[feedback|教授上の介入]]を直接引き起こすアナリティクス——を可能にします。重要な最前線は**実行可能性のギャップ**です。[[sc2r-counterfactual-recourse-educational-2026|SC2R（Le, Abel & Laforge 2026）]]は、意思決定の支援には予測だけでは不十分であり、反実仮想の recourse（救済経路）は、推奨が意味的に実現可能で機械的に検証可能であるときにのみ、運用上有意味になることを示しています——タイミング、予算、不変性、そして SHACL 検証による可用性によって制約され、単にモデルとして妥当であるだけではなく。これはこの分野をリスクスコアを超えて、機関が実際に実行できる推奨へと動かし、[[human-in-the-loop-ai|人間の監視]]を保ちます。

処方的な層の直接的な実証的検証は、[[lopez-pernas-llm-appropriate-student-support-2026|López-Pernas et al. (2026)]]から来ます。彼らは 3 つの LLM に、4,500 件の[[simulating-students|合成学生]]の小事例に対する支援計画の推奨を依頼しました。

アナリティクスが教室に届く仕方についての補完的で教師中心的な検証は、[[mejia-domenzain-ml-findings-teachers-blended-2026|Mejia-Domenzain et al. (2026)]]から来ます。彼らは、機械学習から導かれた[[self-regulated-learning|自己調整学習]]のプロファイルを 2 つのブレンドされた文脈で教師に伝えるためのラーニングアナリティクスダッシュボード（DashED）を設計しました。100 人の教師による研究は、アナリティクスの*提示*自体が行動への障壁であることを示しています。教師は、より複雑な設計（例えばヒートマップ）がより豊かな洞察を生む場合でも、体系的により単純で伝統的な図表（棒グラフ、円グラフ）を好み、より高い[[visualization|視覚化リテラシー]]がより深く詳細な解釈を予測しました（例えば、より多くの教師が時系列データの傾向を特定しました）。グループの比較については、教師は並置よりも重ね合わせを、明示的な差異の符号化よりも完全な情報を持つプロットを好みました。教師が提案した行動は、プロットの種類ではなく、表現された内容と彼らの[[teacher-role|教員]]層によって形作られました——大学の教師は週次のテストとコース単位の適応を好み、職業訓練の教師は直接的で個別化されたコーチングを提案しました——これは、処方的な段階が、基盤となるモデルと同程度に、アナリティクスがどう視覚化されるかに依ることを際立たせています。彼らの発見は戒告的です。LA 指標と推奨された支援の間の相関はほとんど弱く、同じ学生に対してモデルを横断する推奨は著しく乖離し、支援はしばしば誰が最も必要としているかに関係なく配分されました。著者らは結論します。現在の LLM は、**大規模な学生支援のための処方的モデルとしてはまだ信頼できない**と——これは、処方的な段階が、出来合いの自動化ではなく、検証、[[llm-training-and-fine-tuning|微調整]]、人間の監視を依然として必要とすることを強化するものです。

スコアの次の段階——誰が支援を受け、それが必要なところに配分されたかどうか——は[[student-support-and-success|学生の支援と成功]]に属し、それはこのページの処方的な層が供給する働きかけ、紹介、配分の証拠を担っています。

誠実性に関する成果が同じ予測的な層に入ってきます。[[akcapinar-ai-cheating-risk-lms-prediction-2026|Akçapınar (2026)]]は、学期の最初の 8 週間の[[video-education|Moodle と動画プレーヤー]]の痕跡から AI 支援の不正リスクを予測し、ロジスティック回帰で AUC 0.763 に達し、そのシグナルは試験の最中ではなく試験の前に届くがゆえに使えると論じています。
補完的な研究系列は、アナリティクス自身の*解釈*を標的にします。[[factria-responsible-institutional-analytics-2026|Marques et al. (2026)]]の FACTRIA 枠組みは、指標の背後にあるバイアス要因——パイプライン、制度的、コース、人口統計——を組織化し、[[reflection|省察]]を促すチャットボットが、11 人の関係者が 1 件あたり測った下位要因を 1.41 から 3.45 へ引き上げ（d = 2.15）、彼らを直接的な読みから条件的な読みへと移行させました。

- フィードバックのために集められた痕跡と、評点のために集められた痕跡は、別の行動です。学習者が、ある記録が評価されるかもしれないと知ると、その記録が見せるものを管理するようになるため、ログは学習そのものと同じ程度に、学習の提示を測っていることになります（[[nakamura-observability-authenticity-paradox-stem-assessment-2026|Nakamura, 2026]]）。

[[lluch-learning-analytics-self-regulation-2026|Lluch Molins and Lindín Soriano (2026)]]は、学生が、リスクのある学生についてのアナリティクスに職員や機関が行動を起こすことを、同じ情報を自分自身の意思決定に用いることよりも強く期待していることを見いだしました。これは、自己調整の支援として提示されるアナリティクスにおける期待のずれを示しています。

- **家族に向けたアナリティクスは、独立したステークホルダーの問題である。** 16人の[[secondary-education|中学生]]と10人の[[parents-and-families|養育者]]へのデザインワークショップとインタビューは、習熟度バーが具体的な支援の決定に結びつかない限り養育者にほとんど指針を与えないことを見いだした。一方、学生は養育者の関与が有効になる時を自分で制御したいと考えていた（[[borchers-family-learning-analytics-homework-2026|Borchers et al., 2026]]）。したがって同じ進捗の信号が、一方の家族にとっては監視を、他方にとっては目標の見直しを支える。これは可視化の問題ではなく、実行可能性の問題である。

## 方法とネットワーク分析

ネットワーク手法はラーニングアナリティクスの中核をなす。[[network-analysis|遷移ネットワーク分析（TNA）]]は学習者の行動の時系列（例えば、[[conversational-ai|チャットボット]]が足場かけを行うライティングにおける推敲とチャットのループ）をモデル化し、[[network-analysis|エピステミックネットワーク分析（ENA）]]は活動全体にわたってコード／構成概念がどのように共起するかをマッピングする。両者を組み合わせることで、成果物だけではなく、学習および学習者の[[student-ai-interaction|AIとの相互作用]]の*プロセス*が明らかになる。([[penny-transition-network-analysis-efl-writing-2026|Woollaston et al., 2026]])([[tracing-genai-literacy-interaction-patterns|Chen et al. (2026)]])

- **自己主導型モデル構築におけるクリックストリームのクラスタリング。** [[an-goel-self-directed-modeling-2026|An, Hammock & Goel (2025)]] は、VERA で822個の生態モデルを構築した315名のオンライン学習者のクリックストリームに対して、[[pedagogical-patterns|活動系列]]分析、階層的クラスタリング、マルコフ連鎖モデルを組み合わせ、遷移に基づく9つの細粒度な行動クラスタを、より大きな3つのパターン（Observation、Construction、Exploration）へと集約した。この研究は、系列分析とマルコフ連鎖モデリングを組み合わせることで、人口統計データや文脈データがまったく存在しない場合でも、非構造化された[[self-directed-learning|自己主導型]]課題における意味のある行動を明らかにできることを示している。

- **プールした相関はトレースの予測力を過大評価する。** 424人の大学生のブラウジングセッションを対象とした576のモデル構成において、タスクを横断してプールした相関はタスク内の相関を中央値で0.169上回っており、したがって高いプール相関が順位づけているのは、学生がどのタスクに取り組んでいたかであって、その学生がどれだけうまく遂行したかではない([[konca-digital-traces-critical-online-reasoning-2026|Konca & Mehler (2026)]])。

- **LAとGenAIは学習設計を異なる仕方で方向づける(2026)。** [[claassen-learning-analytics-genai-learning-design-2026|Claassen et al. (2026)]]は、11件の教員フォーカスグループにENAを適用し、学習アナリティクスと[[generative-ai|生成的AI]]が[[learning-design|学習設計]]の意思決定にどのように情報をもたらすかを比較した。LAに関する議論は、文脈情報、コースレベルの設計、創造的な[[problem-solving|問題解決]](エンゲージメントの診断と支援の標的化に用いるLA)に集中した一方、GenAIに関する議論は[[assessment|アセスメント設計]]と学生の[[self-determination-theory|自己決定]]を支える設計(アイデア創出とアセスメント開発に用いるGenAI)に集中した。文脈と[[creativity|創造性]]は両者において中心的であった——これは、アナリティクスが[[pedagogy|教育学的]]な文脈と教員の自律性の範囲内でのみ設計に資するという点を改めて示している。
- **構成概念が社会的な場合には発話が融合に勝り、最適な情報源は構成概念ごとに異なる。** モダリティを最大化するのではなく、[[collaborative-learning|協調的]]モデリングのセグメントについて5つの特徴量構成を比較したLAK26の研究は、テキストのみの埋め込みが全体として最も強力であることを見いだした(平均ROC AUC 0.650、95% CI 0.615〜0.685)。これに対し、テキスト+ログは0.613、テキスト+ログに文脈ウィンドウを加えたものは0.623であった。ログ単独では0.526であり、社会的な構成概念に対してはほぼ偶然水準であったが、リフレクションの検出を改善した唯一の情報源でもあった(0.5862)。一方、プランニングは環境の痕跡ではなく周囲の発話に依存していた。特徴量の選択は構成概念についての主張であり、予算上の決定ではない([[zhang-llm-detection-ssrl-collaborative-modeling-2026|Zhang et al., 2026]])。
- **行動の痕跡は認知状態の測定ではない——特に特別な支援を必要とする学習者においてはなおさらである。** [[vasileiou-ai-cognitive-scaffolding-executive-functioning-sen-2026|Vasileiou et al. (2026)]]は、インタラクションの痕跡(課題遂行時間、繰り返される誤り、[[help-seeking|ヘルプシーキング]]、不規則な進捗)が、学習者がどこで支援を必要としているかを教師が特定する助けにはなるとしても、内的状態を透過的に示す測定ではないと警告する。応答の遅さは、慎重な思考、言語処理、注意散漫、アクセスしにくい設計、技術的な困難を反映している可能性がある。「アルゴリズムは行動データのみから実行機能の欠損や診断上の状態を推論すべきではない」——アナリティクスは、専門的なアセスメントと学習者との対話の中における一つの情報源として用いる場合に限り正当化される。

- **執筆ペースは局所的に構造化されている。** 経過時間の指標は通常、時間を総時間やセッション平均にまとめてしまい、連続するエピソードが互いにどれだけ似ているかを隠します。407 人の中等教育の学習者による 3,360 件の執筆エピソードでは、隣接するエピソードは、学習者ごとのランダム順序の基準より書き手相対ペースが 8.3% 近く、信号は 4 番目のエピソードまでに薄れましたが、プロセスの順序とセッション内の位置を調整しても残りました。時間の信号は、1 つの遅いエピソードではなく、最近の短い連続として読むことができます（[[borchers-writer-relative-pace-srl-writing-2026|Borchers ら（2026）]]）。

- **デザインアナリティクス:痕跡ではなく計画された活動系列をマイニングする(2026年)。** [[learning-paths-patterns-learning-design-2026|Divjak、Svetec、Horvat(2026)]]は、オープンな学習設計ツール上で計画された554コース・29,064件の教授学習活動について、その*設計された*系列にマルコフ連鎖と系列パターンマイニングを適用した。遷移行列の最大値はAssessmentからDiscussionへの遷移(0.332)であり、Practice(0.317)とAcquisition(0.292)では自己遷移が支配的で、最も強い連続規則はAcquisition→Assessment→Practice→Practice(信頼度0.743、リフト1.449)、一方最頻の4ステップ経路はAcquisition、Practice、Practice、Assessment(120回)であった。DiscussionとAssessmentが最も到達しやすい類型であり、Productionは最も遠く散発的であった。本研究は、ラーニングアナリティクスが必ずしもLMSの痕跡から始める必要はないことを想起させる。設計時のデータは、学生が一人も現れる前にコースの教育学的文法を明らかにしうる。ただし著者らは、反転授業、探究ベース、あるいは[[project-based-learning|プロジェクトベース]]の設計との類似は、その意図の証拠ではないと強調している。

- **自己説明型蒸留LLM(2026年):** 2段階のパイプラインが、ブラックボックスの学習アナリティクス推定器とその事後解釈を、個人レベルの推定値と自然言語による説明の両方を返す小型のオープンウェイト[[llm|LLM]]へと蒸留する。忠実性優先の監査は、生成された語りが、それが記述するアトリビューションと一致しているかを評価する。[[simulation|シミュレーション]]では、オラクルとなるメンターを用いた場合にほぼ無損失の復元(r > .90)が示され、アナリティクスにとってより透明で導入可能な道筋を提供する([[distilling-self-explaining-lm-learning-analytics-2026|Pan et al., 2026]])。

- **LAに基づく教育介入の促進要因(2026)。** [[learning-analytics-to-educational-interventions-2026|Svetec, Divjak & Kadoić (2026)]]は、Delphi + AHP + SNAP を用いて、信頼できるLAに基づく教育介入の7つの促進要因を特定し、優先順位を付けた。すなわち、[[governance|制度的]]戦略的方向性、教育的およびその他の[[research-methods-aied|研究]]基盤、利用可能な資源、教育的支援、倫理とデータガバナンス、ステークホルダーの関与、品質保証である。制度的戦略的方向性が最も上位に位置し(他の促進要因への影響力も最も大きかった)、利用可能な資源が2番目であった。[[trust|信頼性]](倫理的遵守、透明で偏りのないアルゴリズム、教育的妥当性)は、それがなければLAに基づく介入が意味をなさない前提条件として位置づけられている。
- **LLMとの対話の深さは課題の質を予測するが再生は予測しない(2026)。** [[llm-interaction-depth-task-quality-recall-2026|Tsiligkiris (2026)]]は、ターン単位のLLM会話テレメトリ(Depth/Volume/Pacing)を[[learning-gains|学習成果]]と結びつけた。説明を求める「深さ」は、独立に採点された課題の質(β = 6.27)を予測したが、即時再生は予測しなかった——これは精緻化による理解と想起による記憶の固定化との間の解離であり、LAにおいて[[llm|LLM]]との相互作用をどのように測定・評価するかに対して示唆を与える。

- **共通の相互作用単位が欠けている。** 33件の研究による46の分類を通じて共有されるメタ特性は存在せず、類似したラベルが異なる現象を指している。そこで本レビューは、目標志向で境界のあるやりとりである*相互作用エピソード*を、対話とスキル習得とを関連づける単位として提案している([[student-llm-interaction-taxonomy-review-2026|Borchers, Jansen & Weidlich (2026)]])。
- **学習アナリティクスのための協調的言説のシミュレーション。** [[llm-agents-collaborative-problem-solving-simulation-2026|Fang (2026)]] は、ファインチューニングされた参加者固有のLLMエージェントを用いて協調的問題解決の対話を再現し、Epistemic Network Analysis によって検証した(ENA距離 0.17、置換検定 p = 0.65)。この手法は学習アナリティクス研究者に対し、新たに人間データを収集することなく、相互作用のダイナミクス、ターンテイキング、主題コードの軌跡を研究するための真正な協調的言説を生成する、スケーラブルな方法を提供する。
- **オープンで再現可能なデータとトレース対応アナリティクス。** [[astra-multi-agent-tutoring-benchmark-2026|ASTRA]] は、協調的プログラミングにおける相互作用と参加の均衡を分析するために、トレース対応スキーマ(N=540;360セッション;1,440エピソード)を備えた合成[[benchmark|ベンチマーク]]を公開している。この研究領域において、ログおよびトレースのデータは[[self-report-measures|自己報告]]の自然な対抗軸である。同一の構成概念が、一度は質問によって、もう一度は観察によってと、二度測定されることが多く、両者は必ずしも一致しない。これとは別に、SHAP分析を伴う探索的MLフレームワークが、大学生の学業目的でのChatGPT利用意向と最も強く関連する学習関連の構成概念を特定し、[[explainable-ai|解釈可能性]]を重視した([[determinants-chatgpt-use-higher-education-2026|Verma et al., 2026]])。
- **再利用可能なアナリティクス基盤、ただし内部でのみ検証(2026年)。** [[a4l-analytics-pipeline|Bai et al. (2026)]] は、コードではなく設定値を変更することで、Georgia Tech の3つのAIアシスタントに関する既発表の知見を再現したが、この主張は既存の単一機関データセットの再分析に基づいており、唯一の機能拡張は内部の者によって行われた。

## つながり

ラーニングアナリティクスは[[knowledge-tracing|知識追跡]]（中核的な分析）、[[formative-assessment|形成的評価]]（アナリティクス駆動の評価）、[[student-modeling|学生モデリング]]（アナリティクスが埋める学習者の表現）、[[privacy|プライバシー]]（[[ethics|倫理]]的な制約）、そして[[edtech-platform|EdTech プラットフォーム]]（アナリティクスが展開される場）と結びついています。処方的なアナリティクスがますます[[simulating-students|シミュレートされた学習者]]で評価されるようになるため——統制された検証で合成の学生コホートが実在のコホートを代替する場面——ラーニングアナリティクスは学生シミュレーションとも結びついています。それは[[learning-environments-as-systems|システムとしての学習環境]]が引き出す伝統の一つであり、それが閉じるループは、その立場が一つ上の水準と整合させることを求めるループです。

- **ダッシュボードが可視にするものが、教師が何に基づいて行動するかを決めます。** [[ai-supported-lecturer-decision-making-2026|Köroğlu et al. (2026)]]は 27 件の実証研究（2016–2025）をレビューし、8 つの意思決定類型にわたる AI 支援の講師の意思決定についての社会技術的な分類法を構築しました。教授的、カリキュラム、評価、フィードバック、学習環境、感情的、管理的、倫理的です。ラーニングアナリティクスダッシュボードが最も頻繁に報告されたシステムであり、符号化は、行動的なテキストとログデータが知らせられる教授的、フィードバック、評価の意思決定への支援の集中を示し、感情的、倫理的、カリキュラム、学習環境の意思決定はほとんど支援されませんでした。著者らはこれを、能力の限界ではなく注意の効果として読みます。システムが行動的な学生データを可視にし実行可能にしたため、動機づけ、[[metacognition|メタ認知]]、感情、環境への関心は、データが講師に検討を招いた範囲の外に落ちました。
- **AI の分析を教室の談話に変えること自体が、教師の技能である。** 四つの中等[[math-education|数学]]の授業で、一人の教師の 47 回の全体での編成が、学生の根拠を選び順序づけることでダッシュボードの出力を集合的な議論に変え、研究は反復して現れる四つの型を名指しています（[[ai-integrated-math-argumentation-teacher-noticing-2026|Lee, Park, and Lee (2026)]]）。

- **教師の負荷を軽くするアナリティクスは、学習者の負荷を軽くするアナリティクスではありません。** [[embodied-learning|身体化された学習]]における AI の 23 研究のレビューでは、40 の役割タグの 62.5% が、動き、軌道、成果物を評価するセンシングの役割でした——本来は教師に落ちていた仕事です——そして著者らは、教師の作業負荷の減少を学習者の負荷の減少として読むべきではないと警告します。その理由は、この種の符号化がそもそも示せるものの限界にあります。システムが果たす機能を記録しても、それが学習者に与える効果については何も言えないため、役割の頻度は、そのシステムが認知をオフロードしたのか深めたのかを決められません（[[kim-ai-embodied-learning-review-2026|Kim and Han (2026)]]）。

過程レベルの計装は、記述的な層のもう一段下です。[[pulla-parsons-problem-tool-2026|Prol et al. (2026)]]は[[open-source|オープンソース]]のパーソンズ問題プラットフォームを拡張し、すべてのブロックの配置、除去、提出を時系列の痕跡として記録し、各提出をブロック単位の正しさの色づけと試行履歴と対にし、そして任意にその痕跡を、反復的に現れる困難のパターンにラベルを付ける[[llm|LLM]]パイプラインに通すようにしました。上級の Java ソフトウェア設計コースの 68 人の学生と入門 Python コースの 36 人にわたり、分析は同じ 3 つの困難——誤った例外の型を選ぶこと、`return` を `throw` の代わりに使うこと、誤った制御フローの順序——を表面化させました。正しさと試行の回数ではこれを露呈できません。それらは配置が正しかった*かどうか*に答えるのであって、*過程が何であったか*に答えるわけではないからです。AI は学生の採点者ではなく[[teacher-role|教員]]の解釈者として働き、その産出は成績ではなく、あるクラスの困難についての検討可能な仮説として枠づけられています。

- **学習システムの壁——ログデータはプラットフォームを横断して一般化しません。** MATHia、i-Ready、IXL は、そもそも「試行」「ヒント」のような基本的な構成概念さえそれぞれ異なる仕方で定義しているため、モデルはそれらの間で移せません。進行中の対応策は動画の側からこの問題に攻めをかけます。Gemini のパイプラインが、チュータリングの画面録画を、ネイティブの MATHia ログを正解の基準として整列させた単一の脚本トランスクリプトに蒸留します。動画が単一のストリームでは回復しないものを回復するもの——[[scaffolding|ホワイトボードの足場かけ]]、外部ツールにおける静かな電卓の作業、そしてネイティブのログが「無活動」に還元してしまう画面外の文脈です。未解決の課題は、時間的なアンカリング、時計のドリフト、プラットフォームの出来事を他の学習過程から切り離すことに残っています。（[[thomas-breaking-learning-system-wall-2026|Thomas (2026)]]）
- **相互作用のログは、定数のベースラインに負けることがある。** 16,851 件の LLM チューターのやり取りからの学期単位の特徴量は、課題のスコアの中央値予測子を 0.114 ポイント上回っただけで、その区間はゼロをまたぎ、誤差の 62.1% が最下位の四分位にありました（[[llm-tutoring-interaction-predictive-value-2026|Dong et al. (2026)]]）。

ダッシュボードと早期警報のシステムは[[automation-bias|自動化バイアス]]のリスクを集中させます。旗は判断を主張し、人はそれが検査されたからではなく存在するから受け入れうるのです。

[[multimodal|マルチモーダル]]な指標を一定に保ち、ナラティブな説明だけを加えると、教員養成課程の学生の解釈（η² = 0.166）と意味構築（η² = 0.220）が高まりましたが、実行可能な変容は動きませんでした。ボトルネックはデータではなく、解釈の層でした（[[liu-teaching-analytics-dashboard-2026|Liu ら（2026年）]]）。

**教師が学生の作業を変えられるとき、ダッシュボードは実践を変える。** 3人の中等数学の教師が、同じ課題に対して同じ対話型ダッシュボードを使い、毎回同じ順序をたどった——提出物を監視し、介入し、省察を促す——が、その目的は異なっていた。集合的な検証、学生主導の試行、教師主導の検証である（[[rohana-touma-dashboard-formative-assessment-mathematics-2027|Rohana-Touma & Olsher, 2027]]）。彼らの実践を通常のアナリティクスから分けたのは編集可能性だった。教師は学生の提出物を変更し、正方形らしさを示すはずの図に長方形を加え、それを投影して戻し、学生の推論の表示を、クラスが答えなければならない反例に変えることができた。推論を可視化するだけのアナリティクス層は、介入を教師が即興でできること次第にしてしまう。

## 実践への含意

- 教員は、危険にあるという旗に基づいて行動する前に、どのルールがその旗を生み出したかを問うことができます。コーディングエージェントがあらゆるチャートの前に旗を差し込み、レビューは閾値に届かないままだったからです。
- 管理者は、訓練後に収集されたデータでの進捗モデルの精度を確認するよう求めることができます。遡及的な適合は、来学期を予測しなければならないダッシュボードを実際以上に良く見せるからです。
- 教員は、パーセントに基づく要約を、それが数えるコメントからワンクリックの距離に置いておくことができます。度数表は、まれだが結果に大きく響く回答を覆い隠すからです。
- 教授設計者は、教師が画面上で提出物を変更し、反例として返せるようにできます。推論を表示するだけのダッシュボードは、介入を即興に委ねてしまうからです。
- 管理者は、較正を確認したうえで機関ごとに早期警報の閾値を設定できます。連合リスクモデルは順位を保ったまま確率推定がドリフトし、単一の固定されたカットオフは通用しないからです。
- 管理者は、ダッシュボードを購入する前にアナリティクス戦略を定められます。信頼できる介入を可能にする要因の中では、資源よりも機関の方向づけが上位に位置づけられていたからです。

## よくある誤解

- **「知識状態の推定は、その妥当性をデータから受け継ぐ。」** **項目と属性を結びつけるQ行列は仮定であり、データではない**：**分析対象918項目のうち14項目**で対応関係が棄却されたということは、マッピング自体に裁定が必要だったことを意味する。マッピングの検証は形式的な手続きではなく、一つの工程である。
- **名前付きの学習方略に照らしてクリックストリームを読み取るLLM。** [[radmehr-clicksight-clickstream-learning-strategies-2026|Radmehr et al. (2026)]]は、学習者の痕跡の中から方略の証拠を特定し、遵守の度合いを判断し、その判断の根拠となる行動を引用する[[llm|LLM]]パイプラインを構築し、より難しいシミュレーションにおいて総合品質0.735に到達した(フラットなベースラインは0.704)。
- **「分析にはクリックストリームの痕跡が必要である。」** Outcome-Based Educationの枠内でも、OBEアフィニティマッピングを用いて**LMSのインタラクションデータと到達度データからコース成果を直接トレースする**ことで知識状態を推定できる。機関の記録が信号を供給するのである。
- **「行動ウィンドウがなくても予測は有用である。」** 進捗予測は、**解釈可能であり、行動ウィンドウと組み合わされている**ときに最も使いやすい。[[zhang-ml-student-progress-programming-2026|Zhang, Jeffries, and Koprinska (2025)]]はモジュール単位の成果を予測しており、これは生のスコアとは異なり、指導者が行動に移せる形式である。

セマンティック分析は、カテゴリが採点できるほど厳密に定義されている場合にのみ、推論を採点できる。学生90名を対象とした5時間のAI倫理モジュールでは、人間のコーダーが1,094の意味単位についてKrippendorff α = 0.82に達し、ヒューマン・イン・ザ・ループ分類器は17の課題・解決カテゴリ全体でmacro-F1 = 0.83 [0.78, 0.87]に達したが、最小のカテゴリでは0.68まで低下した（[[wang-yi-semantic-learning-analytics-moral-reasoning-2026|Wang & Yi (2026)]]）。単一群の事前事後デザインでは、観察された向上を当該モジュールに帰属させることはできない。
