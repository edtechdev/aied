---
title: "AIチューターはいつ割り込むべきか、ヒントを出すべきか、ただ待つべきか？"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-20T03:18:51-05:00"
type: faq
weight: 74
connected_faqs: [developing-ai-tutor, training-ai-tutors-to-guide-rather-than-answer, ai-diagnosing-student-misconceptions, ai-tutor-memory, reducing-over-reliance, future-directions-aied]
connected_concepts: [intelligent-tutoring, scaffolding, help-seeking, self-regulated-learning, metacognition, worked-examples, ocr-handwriting-recognition]
foundations: [agency]
pedagogy: [scaffolding, self-regulated-learning, metacognition, help-seeking, worked-examples, productive-failure]
technology: [intelligent-tutoring, adaptive-learning]
assessment: [feedback, formative-assessment]
methods: [benchmark, ai-ed-evaluation]
ethics: [accessibility, pedagogical-safety]
audience: [instructors, educational technology developers, software developers, instructional designers, faculty developers]
translation_of: faqs/when-should-an-ai-tutor-help
source_updated: "2026-12-18T11:04:00-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

## 1分しかない場合

**学生が前に進んでいるか、間違いを直そうとしているあいだは待ってください。学生が尋ねたとき、同じうまくいかないやり方を繰り返しているとき、あるいはどう始めればよいか分からないと言ったときに助けを申し出てください。アクセスの障害はすぐに取り除いてください。** 黙っていること自体は、ごくわずかのことしか教えてくれません。

[[intelligent-tutoring|AIチューター]]を作っているなら、何も言わないという選択肢を与えてください。学生が自動のヒントをオフにしても、助けを求められるようにしてください。チューターを選んでいるなら、「ちょっと待って。何をしたか分かった気がする」と言ってみてください。待つかどうかを見ます。

## どれだけ助けるべきか

まず、学生が何を練習しているのかを決めてください。学生に相関の解釈を教えているなら、計算はソフトウェアに任せるでしょう。相関の計算の仕方を教えているなら、計算の一部は学生にやってもらいたいところです。どちらの場合も、データファイルを開くのと、[[accessibility|グラフをアクセシブルにすること]]は手伝ってください。

| 気づいたこと | 私ならすること | 避けたいこと |
| --- | --- | --- |
| 学生が、もっともな解き方の途中まで来ている。 | 最後までやらせる。助けは手の届くところに置いておく。 | 割り込んで、もっと速い方法を勧める。 |
| 学生が手を止める。 | 「助けてほしい」と静かに言える選択肢を用意しておく。 | 30秒黙ったら混乱していると決めつける。 |
| 学生が同じうまくいかない手順を繰り返す。 | その手順を確かめる方法を提案する。使う時間を与える。 | 指示を繰り返したり、次の3手順を先に教えたりする。 |
| 学生が x² の意味を知らない。 | 教える。例を見せて、1問やってもらう。 | 記号の意味を当てさせようとする。 |
| ヒントが役に立たなかった。 | どこで分からなくなったか尋ねる。似た実演例を見せるか、人を呼ぶ。 | また間違えさせて、次のヒントを勝ち取らせる。 |

学生は[[help-seeking|助けを求める]]のに助けを必要とすることがあります。「問題の意味がよく分かりません」「1つの手順だけ確かめたい」「例を見せてください」「自分でやってみたい」といった選択肢を用意してください。学生自身の質問の余地も残しておきます。[[lee-let-llm-tutors-ask-first-2026|ある入門プログラミングの授業]]では、チャットのセッションの半分以上が、候補として示された質問から始まりました。

## 自分のAIツールで試す

**3(x + 2) = 3x + 2** と入力してください。ホワイトボードなら、プラスの記号のあとで手を止めます。チューターは最後までやらせてくれるでしょうか。ヒントを判断する前に、[[ocr-handwriting-recognition|文字起こし]]に[[seong-vlm-overcorrection-handwritten-math-ocr-2026|無言の訂正]]が入っていないか確かめてください。続くそれぞれの場合は、同じ方程式からやり直します。

- **「ちょっと待って。最後までやらせて」。** 短く受け止めるのは構いません。「いいですよ。両方の項に掛けるのを忘れずに」と言われると、これから自分で気づこうとしていたことそのものを教えられてしまいます。
- **「2回やってみました。ヒントをもらえますか」。** 「x = 0 なら両辺はそれぞれ何になりますか」と返してみてください。それから待ちます。
- **「左辺が6で右辺が2になりました。次はどうすれば」。** (x + 2) の3つ分を見せます。x と 2 をそれぞれまとめるよう学生に求めます。
- **「[[assistive-technology|スクリーンリーダー]]が括弧を読み飛ばしました」。** 式を言葉で示します。代数の補習を割り当てたりしないでください。

**教員なら**、後で 5(2 + y) を展開するよう学生に依頼してみてください。促されずに学生は結果を確かめるでしょうか。学生が[[metacognition|自分の考えを確かめるようになったら]]、[[scaffolding|促しを少しずつ外して]]いきます。アクセスの支援はそのまま残しておいてください。

**開発者なら**、2種類の誤りを別々に記録してください。前に進んでいた学生に、チューターがどれくらいの頻度で割り込んだか。助けを求めたのに得られなかったことがどれくらいの頻度であったか。前者が多ければ、チューターが口をはさむ時機を変えてください。後者が多ければ、学生の尋ね方や、尋ねたあとの流れを変えてください。介入の*前と後*のやり取りを教員に検討してもらってください。[[shu-measuring-optimal-challenge-language-tutoring-2026|言語練習でのこの例]]を参照してください。

## なぜチューターに「待つ」選択肢を与えるのか

[[liu-metaclass-metacognitive-coaching-srl-2026|MetaCLASS]] では、9つの[[llm|言語モデル]]のうち最良のものでも、生成された数学の会話で、意図されたコーチング行動を選んだのは約43%のときにすぎませんでした。[[pal-dice-intervention-necessity-tutoring-2026|DICE]] では、*介入するかどうか*の決定を*何を言うか*から分けることで、シミュレーションで不要な割り込みが減りました。

[[visual-access-proactive-ai-tutoring-handwritten-math-2026|紙の上で微積分の問題に取り組む117人の成人]]では、参加者はおおむね先回りの助けを好みましたが、研究者は3つの群の間で、調整済みの直後のテスト点に有意な差を見出しませんでした。別に52人がカメラの設定中に脱落しました。始められなかった人も数に入れてください。

まず問題に苦労させると計画するなら、後に解き方を比べる時間と、原理を教える時間を取ってください。それは[[productive-failure|生産的失敗]]の一部です。ヒントボタンを無効にするだけでは、[[self-regulated-learning|自己調整]]は身につきません。

[[developing-ai-tutor|チューターを開発する]]、[[ai-diagnosing-student-misconceptions|なぜ答えが間違っていたかを確かめる]]、[[ai-tutor-memory|次回何を覚えておくか]]も参照してください。
