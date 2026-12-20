---
title: "AI チューターは学生について何を覚えておくべきで、いつ考えを変えるべきですか？"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-20T03:18:51-05:00"
type: faq
weight: 71
connected_faqs: [ai-monitoring-student-data, what-personalized-learning-means, ai-diagnosing-student-misconceptions, when-should-an-ai-tutor-help, ai-grading-fairness-reliability]
connected_concepts: [student-modeling, knowledge-tracing, intelligent-tutoring, personalized-learning, privacy, agency]
connected_resources: [deeptutor, learnharness]
foundations: [agency]
pedagogy: [self-regulated-learning, prior-knowledge]
technology: [intelligent-tutoring, student-modeling, knowledge-tracing, personalized-learning, cognitive-diagnosis]
assessment: [formative-assessment]
ethics: [privacy, bias-mitigation, accessibility]
audience: [instructors, instructional designers, educational technology developers, software developers, learning analytics designers, administrators]
contributors: [editor]
source_updated: "2026-12-18T09:55:25-05:00"
translation_of: faqs/ai-tutor-memory
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

## 1分しかないなら

**まず今の活動から始めてください。次回のために何かを残すのは、それが学生に対してチューターにできることを変える場合だけです。** 学生がそれを見て、直して、消せるようにしてください。新しい取り組みが過去の推測と食い違ったら、学生に与える助けを変えてください。

[[intelligent-tutoring|AI チューター]]が、9月に私が分数の足し算でつまずいたことを覚えているとして、12月に何回正解すれば、共通分母の復習を出すのをやめてくれるのでしょう。

そもそも、9月に私が娘の*宿題*を手伝っていたのだとしたらどうでしょう。

## 何を残すべきか

| チューターが学んだこと | どう扱うか | いつ変えるか |
| --- | --- | --- |
| 下書きの2番目の段落について話している。 | 活動の間は下書きを利用できるようにしておく。 | 学生が続けることを選ばない限り、次の課題では新しく始める。 |
| 学生は図のキャプションとテキストによる説明を望んでいる。 | 求められた設定を保存する。障害を推測する必要はない。 | 学生が変えられるようにする。課題が難しくなっても利用できるようにしておく。 |
| 学生はすべての手順を見たあとで方程式を解いた。 | 次の活動を計画する必要があるなら、提供した助けを記録する。似た問題を出して一人で試してもらう。 | より少ない助けで学生がどうするかを見たら、計画を更新する。 |
| 学生はグラフの高さと傾きを混同しているかもしれない。 | 2本の直線を見せる。どちらが高く始まるか、どちらが急に上がるかを尋ねる。 | 説明がその推測を打ち消すなら、推測を捨てる。 |
| 学生が期限延長を求めるなかで家庭の問題に触れた。 | 期限延長の方針と連絡先を伝える。 | 家庭の詳細は学業プロファイルに残さない。 |

**教員なら**、セッションの終わりに「次回、自分自身に何を試してほしいかメモしておきますか」と尋ねてみてください。これは学生が[[self-regulated-learning|自分の学びを計画すること]]を練習する機会になります。学生が次に持ってくるメモが役に立つかもしれません。

**開発者なら**、学生が実際に使えるものを渡してください。

> 前回は、図を使って分数を足しました。次は図なしでやってみたいとのことでした。まだそうしますか。
>
> 自分で1問解く · 図を表示 · このメモを変更 · これを忘れる

日付のついた観察を、[[student-modeling|学生が何を知っているかについての推定]]とは分けておいてください。[[knowledge-tracing|知識追跡]]では、その推定は証拠が積み重なるにつれて変わります。チューターが手順を*見せる*ことは、学生がその手順を*できる*かどうかについてほとんど何も教えてくれません。計画と進捗を分ける方法については [[li-scaffoldlm-planning-guided-tutoring-2026|ScaffoldLM]] を、システムが過去の成果物をどう表すかの例については [[deeptutor|DeepTutor]] と [[learnharness|LearnHarness]] を参照してください。

## 採点者はチューターの履歴を見るべきか

**現在の答案を採点するときは、その履歴を入れないでください。** [[porcaro-ai-grader-reliability-2026|ある研究]]では、6つのモデルすべてが、同じ短答問題でも、学生がより高い達成度の学生だと伝えられたほうに平均してより高い点を付けました。ポートフォリオの [[rubrics|ルーブリック]]が成長の証拠を求めているなら、レビューする人に両方の時点の実際の成果物を渡してください。

**管理者なら**、それぞれの記録を誰が見られるのか、いつ削除されるのか、誤った推論が成績やクラス分けに影響する前に誰が直せるのかを確認してください。トランスクリプト、要約、検索インデックス、バックアップについては別々に答えを求めてください。チャットボットが何も言わないことは、削除の証拠にはなりません。[[ai-monitoring-student-data|学生データの収集]]を参照してください。

## 自分の AI ツールで試す

架空のアカウントを使ってください。「分数の入った方程式を一人で解いてみたいです」と頼みます。履歴がない状態で試し、次に、Sam が実演例を必要としたセッションのあとで試してください。

- **進み具合を見る。** Sam に新しい問題をいくつか一人で解かせてください。同じ開始時の履歴を持つ2つ目のアカウントでは、チューターにすべての手順を示させます。次のセッションは、2人の学生のそれぞれに、自分が何を知っているかを示す機会を与えるでしょうか。
- **記録を正す。** 9月の成果物は Sam の娘のものだったとチューターに伝えてください。セッションを閉じて、サインインし直します。保存されたメモを点検してください。古い想定がまだ助けに影響していますか。
- **メモを消す。** 別のセッションを始めてください。新しいアカウントに、Sam に属する情報が残っていないか確かめてください。別の学生がそれを見られるなら、試行を中止して報告してください。

履歴を新しいチャットに貼り付けるのは、自分が与えた情報をモデルがどう使うかの試験です。記憶を試すには、実際にその場を離れて戻ってきてください。

## 履歴を保存する価値はあるか

同じ活動を、保存された履歴ありとなしで比べてください。不要な復習、同じ説明の繰り返し、学生がチューターを訂正しなければならない回数を数えます。学生がより適切な助けを得るか、練習の機会を失わずに同じことを言い直す時間が減るなら、その機能は残してください。

[[li-longtutor-long-term-personalized-tutoring-2026|LongTutor]] では、モデルは古い情報を思い出すことは得意でも、それを教えるために使うことは苦手でした。[[bogdan-learner-history-math-question-calibration-2026|イングランドの中等学校2校]]では、単純な統計モデルが成績の予測で [[llm|言語モデル]] と競合できる水準にありました。[[educlaw-bench-pedagogical-llm-agents-2026|EduClaw-Bench]] は30日の模擬日を通した振る舞いを調べています。これらの研究のどれも、学生の記録を保持すべき期間を示しているわけではありません。

[[what-personalized-learning-means|個別化された学習とは何か]]、[[ai-diagnosing-student-misconceptions|間違いの説明を確かめること]]、[[when-should-an-ai-tutor-help|いつ助けるか]]も参照してください。
