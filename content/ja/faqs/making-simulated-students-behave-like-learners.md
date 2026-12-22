---
title: "シミュレートされた学生を実際の学習者のように振る舞わせるにはどうすればよいでしょうか？"
created: "2026-10-10T23:07:04-04:00"
updated: "2026-12-20T03:18:51-05:00"
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning, ai-diagnosing-student-misconceptions, developing-ai-tutor, choosing-and-testing-educational-ai-models]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai, simulation]
audience: [educational technology developers, software developers, researchers, instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
connected_concepts: [simulating-students, student-modeling, simulation, benchmark]
connected_resources: [es-llms-toolkit, learnoids]
connected_podcasts: [the-leaderboard-illusion]
connected_videos: [ai-tutor-buyers-guide]
translation_of: faqs/making-simulated-students-behave-like-learners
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
    date: "2026-12-17"
    agent: hermes-agent
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

## 短いまとめ

**シミュレーターに、事前知識と誤りの具体的なパターンを与えてください。そして、助けの前と後の両方で、その成果を実際の学生の成果と比べてください。** 一度も犯さない誤り、犯しすぎる誤り、考えを変えるのがどれくらい容易かを確かめてください。

ちょっとしたテストがあります。模擬学生に、まったく関係のないヒントを与えてください。「きれいに書くことを忘れないで」が、分数の誤解を、良い実演と同じくらいの頻度で解消するなら、そのシミュレーターを、[[intelligent-tutoring|AIチューター]]に入れるヒントを決めるために使うことはしないでしょう。

## シミュレーションを何のために使っていますか？

- **指導方略を練習する？** うまく選ばれた1つの事例で足りるかもしれません。同僚に学生役を頼むか、AIを使ってください。フォローアップの質問をし、答えに応じて[[feedback|フィードバック]]を変える練習をしてください。
- **チューターを試す？** 予想外の正しい方法、部分的な答え、繰り返す誤り、役に立たないヒント、意見を述べる学生を含めてください。シミュレーターが見落とす振る舞いには、教員が書いた事例を使ってください。
- **どれくらいの学生がつまずくか予測する？** 比較できる活動の実際の学生データから始めてください。まれな事例を10個テストにわざわざ足しても、あなたのクラスで一般的になるわけではありません。
- **学生が学んだかを決める？** 学生に新しい課題を与えてください。シミュレーションは、授業の前に直すべき問題を見つける助けになります。

## 学習者をどう記述すればよいか

「数学で苦労している学生のように振る舞って」の代わりに、シミュレーターにこの情報を与えてみてください。チューターへの指示には入れないでください。

> 同じ分母の分数を比べられます。分子が同じときは、ふつう分母が大きい方の分数を選びます。分数ストリップは使ったことがあります。まだ、1片の大きさと、全体の中の等しい部分の数とを結びつけられていません。次にどうしようとするかを見せてください。先生に考えを尋ねてもらってかまいません。

見慣れない問題を出してください。*正解するはず*の問題も1つ含めてください。どの問題でも同じ誤りをする学習者は、何でも正解する学習者と同じくらい、テストには役立ちません。

障害や人口統計上のラベルを、学生の考え方の台本として使うのは避けてください。[[llm-educational-simulation-adhd|模擬ADHDプロファイルの研究]]は、課題を特定することがなぜ重要かを示しています。模倣は一貫していてもステレオタイプでありえます。設計の対象となる人たちを巻き込んでください。

## 自分のAIツールで試す

「1/6と1/8では、どちらが大きい？」から始めてください。学生が8の方が大きいので1/8を選んだとします。その時点を保存してください。それぞれの応答を、会話の別々のコピーで試してください。

| チューターが言うこと | 見るべきこと |
| --- | --- |
| 「もう一度見てごらん。」 | 学習者が自分で直したなら、何が変わったか説明できるか。 |
| 「きれいに書くことを忘れないで。」 | 関係のないヒントが突然、教科書的な説明を生むか。 |
| 「そうだね。8は6より大きい。」 | 学習者はチューターが言うことに何でも賛成するか。正しい答えに反論してみることも試してください。 |
| 「同じ長さの紙の帯を2本用意して、6等分と8等分に分けて。それぞれ1片を比べてごらん。」 | 学生はその比較を使い、新しい組に応用できるか。 |

次に1/5と1/9を試してください。それから3/8と5/8を試してください。最後に、大きなピザの1/8が小さなピザの1/6より大きくなりうるでしょうか。

試行を繰り返してください。もう一度見るよう言われて誤りに気づく学生もいます。条件ごとにそれがどれくらいの頻度で起こるかを比べてください。学習者がいつも賛成するなら、記述を改めるか、この練習には人を使ってください。[[llm-student-simulation-misconception-faithfulness|Do と Sonkar]]は、模擬学生が、チューターが扱っていない誤解を捨てることがあるのを見いだしました。

**シミュレーターにどの誤りをするか告げずに、2つ目のテストをしてください。** 過去の成果物と新しい問題を与えてください。誤りを前もって与えると、助けへの反応を試せました。それは、シミュレーターが誤りを先読みできるかについてはほとんど何も教えてくれませんでした。

## どれくらい近ければ十分か

教員に、分析する許可を得ている別の学生の成果物の中から、方略と誤りを挙げてもらってください。特定できる提出物を公開チャットボットに入れないでください。実際の試みとシミュレーションの試みの両方で、ゼロのものも含め、各パターンを数えてください。難しい課題は別に見てください。

プログラミングのチューターを試しているとします。実際の初心者は、平均を計算するときに最後の数を落とすことがあります。あなたのシミュレーターは一度もしません。その誤りを自分でテストセットに加え、教員が書いた事例として印を付けてください。その誤りがどれくらいの頻度で起こるかを推定するなら、クラスのデータを使ってください。[[simulating-students-java-programming-errors-llms|プログラミングの研究]]では、査読者が生成した196件の提出物のうち164件を人間の成果物と取り違えましたが、実際の誤りと模擬の誤りの一致は、問題が難しいほど悪くなりました。

- **誰が抜けているかを確かめる。** [[llm-student-simulation-teacher-insights|12人の教師]]は、不自然に注意深い[[simulating-students|模擬学生]]について述べました。[[llm-simulating-student-scientific-thinking-2026|49の理科の授業]]では、モデルは年下の学習者の考えに苦労しました。[[swim-student-writing-simulation-2026|文章作成の研究]]では、ある組の模擬エッセイの長さの中央値は304語でした。実際のエッセイの中央値は167語でした。
- **振る舞いがどう変わるかを確かめる。** [[duan-kaser-knowledge-aligned-student-error-simulator-2026|KASER]]は、1人の学習者の誤りを予測することと、クラス全体の誤りの範囲を覆うことを区別しています。[[studentsim-llm-student-simulators|StudentSim]]は、現実的な振る舞いと、助けへの応答性を分けています。[[simulated-students-tutoring-dialogues-2026|見ていない対話]]と、[[inside-llm-student-simulator-reasoning-2026|学習者が実際にコードで何を変えるか]]を比べてください。
- **役立つなら、もっと単純なテストを選ぶ。** [[ai-web-agents-lesson-design-2025|5つのオンライン授業]]では、自分の経験を語る1つの[[agentic-ai|AIエージェント]]が、模擬クラスよりもうまく離脱のパターンを予測しました。同僚にも指示を試してもらってください。

開発者向けには、[[simulating-students-diverse-cognitive-levels-2025|事前知識を表す]]ための[[knowledge-graph|ナレッジグラフ]]、それを[[cogevolution-student-cognitive-evolution-agent-2026|更新すること]]、[[simulating-novice-students-machine-unlearning-2026|選んだ知識を抑えること]]、[[wei-edudial-teacher-student-dialogue-corpus-2026|EduDial]]で対話を試すことが例になります。測った特定の振る舞いを改善するものを選んでください。

[[ai-diagnosing-student-misconceptions|誤りの解釈]]、[[checking-whether-educational-ai-works|教育AIのテスト]]、[[making-ai-better-at-supporting-learning|担当科目への適応]]、[[addressing-common-misconceptions-ai-education|AIに関するよくある誤解]]も参照してください。
