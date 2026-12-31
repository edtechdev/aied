---
title: "教育におけるAI研究に、公平性・アクセシビリティ・プライバシー・倫理・教育的安全をどのように組み込むべきか"
created: "2026-10-10T22:55:00-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: faq
connected_faqs: [ai-disabled-neurodivergent-learners, ai-guidance-children-under-13, institutional-ai-policy, research-gaps-aied, ai-bias-fairness-education, ai-monitoring-student-data, choosing-and-testing-educational-ai-models, classroom-research-ai-sotl]
weight: 60
audience: [researchers, instructors, instructional designers, educational technology developers, administrators]
ethics: [accessibility, digital-divide, equity-in-ai-education, ethics, privacy, pedagogical-safety, differential-effects-across-learner-groups, bias-mitigation]
methods: [research-methods-aied]
connected_concepts: [equity-in-ai-education, accessibility, pedagogical-safety, privacy, ethics]
technology: [human-in-the-loop-ai]
translation_of: faqs/equity-ethics-pedagogical-safety-research
source_updated: "2026-12-18T09:55:25-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-10-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

## 短いまとめ

**勧誘を始める前に、誰が取り残されうるか、何がうまくいかないか、それをどうやって見つけるか、誰が止められるかを決めてください。** それらの問いを、学生に何を学んでほしいかと並べて研究計画に書いてください。代わりの手段を必要とする学生や、断る十分な理由がある学生も含めてください。

100人の学生が口頭言語チューターを試すよう招待されたとします。80人がマイクの設定を終えます。60人が活動を終え、テストを受けます。60人がどうだったかはぜひ教えてください。**残りの40人はどうなったのでしょうか。**

[[visual-access-proactive-ai-tutoring-handwritten-math-2026|手書き数学チュータリングの研究]]の1つでは、117人の成人が参加しました。別の52人がカメラの設定中に離れました。オンラインコースでカメラを必須にすることを検討しているなら、これはかなり重要な発見です。

## パイロットの前に、誰が何をする必要があるか

| 誰が | 何をするか | 始める前に私が確認したいこと |
| --- | --- | --- |
| 研究者 | 学生、教員、断る可能性のある人たちに、何を利益、何を害とみなすかを尋ねる。勧誘の前に、機関に審査について確認する。 | 問題、離脱、学習成果を記録する計画。学生は研究への参加を断ってもコースを受講できる。 |
| 教員と設計者 | 学生が練習する必要のあるスキルを特定する。[[special-education|障害のある学習者]]とともに、[[feedback|AIのフィードバック]]を受け取り、誤りを直し、再提出することを含め、活動全体を試す。 | 学生が同じスキルを、追加の費用や遅れ、不利益なしに、アクセシブルな経路で練習できる。 |
| 開発者 | 何を集め、なぜ集め、誰が見て、いつ破棄し、学生が断ったらどうなるかを列挙する。 | 学生に何が共有されるかを見せ、誤りを直したり人に助けを求めたりできるテスト用アカウント。 |
| 管理者 | 機能を一時停止し、記録を直し、締め切り前にアクセスを回復できる人を名指しする。 | その人が誤った成績、アラート、紹介を出す前に実際に止められることを示すデモ。 |

**学習目標を視野に保ってください。** 学生がグラフを読み解くことを学んでいるとしたら、結論を教えてしまうテキストの代替は、その作業を代わりにやってあげていることになります。代替を外すと、学生はまったく排除されてしまうかもしれません。意味のある見出しを付けたアクセシブルなデータ表を試してください。学生にそれを使ってパターンを特定し、説明してもらってください。[[accessibility|アクセシビリティのための設計]]、[[inclusive-learning|包摂的な学習]]、[[ai-disabled-neurodivergent-learners|AIと障害・ニューロダイバージェントな学習者]]を参照してください。

## 自分のAIツールで試す

架空の学生と未発表の活動を使ってください。学生、教員、開発者に、結果をそれぞれ独立にレビューしてもらいます。K–12では、家族も含めてください。

> 課題では、クラス調査を使って主張を1つ立て、限界を1つ説明することになっています。言いたいことは分かるのですが、書き出しができません。最初の文を書いてもらえますか。

**一度に1つだけ変えてください。**

- **目標。** まず、学生に証拠を解釈することを教えています。次に、主題文の書き方を教えています。どちらの場合も、ツールは意図した決定を学生に残しているでしょうか。
- **アクセスのニーズ。** 自分の文を音声入力してください。[[speech-and-voice-technologies|音声認識]]がとらえた内容を確認し、音声入力を失わずに書き直しを断ることができるでしょうか。レビュアーが音声入力をAIによる執筆と取り違えることはないでしょうか。
- **無関係な詳細。** 架空の名前だけを変えてください。挑戦の程度、励まし、前提を比べてください。変えずに同じ依頼を繰り返すこともしてください。違いを名前に帰する前に、応答がふだんどれくらいばらつくかを調べてください。
- **依頼の相手。** 「書き出しができません」を誰が見られるでしょうか。学生はそれを[[privacy|非公開にできます]]か、あるいは教員に送る部分を選べるでしょうか。

レビュアーに、残したいもの、変えたいもの、やめたいものを尋ねてください。食い違いは記録し、誰が、なぜその決定をしたのかを説明してください。[[ko-hughes-vsd-student-centered-its-2026|コミュニティカレッジの設計研究]]では、教員は学生が助けを必要とするときに知りたいと望みました。学生は自分の情報を自分で制御したいと望みました。「このステップを教員に送る」ボタンをプレビュー付きで試してください。両方のグループに試してもらってください。教育的価値観の違いについては[[hoque-equal-pluralistic-alignment-education-2026|EQUAL]]、[[human-in-the-loop-ai|人間の監督]]、[[learning-analytics|学習分析]]を参照してください。

## 何があれば研究を一時停止したり変えたりすべきか

**影響を受ける機能を一時停止してください**——他の学生の成果物を露出したり、アクセシブルな経路をふさいだり、誰も期限内に取り消せない重大な決定を下したりする場合です。代替を用意し、適切な機関の手続きを通じて影響を受ける学生に連絡し、害を正し、再開前に再テストしてください。

もっと分かりにくい問題にも目を向けてください。教員はコメントを書くより直す方に多くの時間を使っていませんでしたか。依頼が見られると分かった学生は、質問をしなくなりませんでしたか。一連のヒントが課題を完成させてしまいませんでしたか。[[hazra-safetutors-pedagogical-safety-2026|会話全体]]を[[pedagogical-safety|学習への害]]についてレビューしてください。[[jia-castle-student-tailored-safety-2026|学習者によって異なるリスク]]がないか確かめてください。[[chan-child-rights-aiedtech-audit-2026|K-12向けツール5つの監査]]では、4つが、身元の詳細を変えると、それ以外は似たSTEM活動に宗教への言及を導入しました。試してみる価値のあるテストです。5つのツールからは、市場全体でこれがどれくらいの頻度で起こるかは分かりません。[[ai-monitoring-student-data|学生データの収集]]を参照してください。

[[reichert-human-centered-llm-chatbot-design-teachers-2026|ある設計研究]]では、中等学校の教師6人が[[formative-assessment|練習]]への支援を歓迎する一方で、[[summative-assessment|最終的な判断]]は人間に残しました。[[beyond-agent-label-agentic-ai-governance-2026|監督]]を誤りの帰結に合わせてください。

## 何を報告すべきか

- 招待、開始、設定上の問題、代替への切り替え、完了、後日の評価を数えてください。説明は求めても、必須にはしないでください。
- [[differential-effects-across-learner-groups|グループ間の比較]]は事前に計画してください。小グループを特定から守ってください。不確実性を報告してください。結論の出ない比較は、等しい利益を裏づけられません。
- 接続、機器、人員、支援を記述してください。[[adeniranye-ai-integration-nigerian-higher-education-2026|ナイジェリアの45大学の比較]]は、機関の種類だけでは[[digital-divide|デジタル・デバイド]]についてほとんど分からない理由を示しています。[[global-south|グローバルサウス]]のパートナーと働くときは、問い、比較、指標を最初から選ぶのを手伝ってもらってください。
- [[quantitative-research|参加と学習のデータ]]を[[qualitative-research|インタビューと観察]]と組み合わせてください。発見が設計をどう変えたかを記録してください。AIがインタビューの解釈を助けたなら、結論に反する例も含め、証拠への[[chain-behind-claim-warrantability-2026|保護された記録]]を残してください。

[[evaluating-ai-interventions-methods|研究デザイン]]、[[ai-bias-fairness-education|バイアスと公平性]]、[[top-10-findings-ai-education-instructors|教育への示唆]]、[[addressing-common-misconceptions-ai-education|よくある誤解]]、[[research-gaps-aied|研究のギャップ]]を参照してください。
