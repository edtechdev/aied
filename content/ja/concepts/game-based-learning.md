---
title: ゲームに基づく学習
created: "2026-10-10T22:31:13-04:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
pedagogy: [active-learning, game-based-learning, motivation, student-engagement]
technology: [educational-robotics]
confidence: high
translation_of: concepts/game-based-learning
source_updated: "2026-12-18T06:33:13-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-10"
    agent: hermes-agent
connected_concepts: [educational-robotics, student-engagement, motivation, self-determination-theory, active-learning, simulation, project-based-learning, computational-thinking, cs-education, pedagogy, virtual-and-augmented-reality]
connected_articles: [karampa-students-game-designers-ai-literacy-2026, ai-game-based-learning-systematic-review-2026, game-based-gamified-robotics-education-review-2026, remind-robot-mediated-roleplay-antibullying-2026, motibo-digital-storytelling-robots-motivation-2026, bots-blocks-project-based-robotics-education-2026, white-wu-robotics-ai-education-2026, genai-motivation-engagement-2026, nasa-tlx-workload-gamified-ai-2026, arcs-motivational-ergonomics-gamified-ai-2026, xie-genai-mystery-game-legal-education-2026, hengsawat-ai-game-based-learning-computational-thinking-2026, kumar-picprompt-game-prompt-engineering-k12-2026, flor-unda-machine-learning-serious-games-review-2026, ashley-standards-to-simulation-genai-game-design-2026, du-conversational-ai-spoken-english-2026, yan-design-application-enhanced-serious-game-2026, huang-gamified-movement-assessment-feedback-university-2026, mcgiff-udgames-verifying-grammar-user-llm-2026]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **ゲームに基づく学習（GBL）** — ゲームの機構、課題、そして進行が教育的内容を運ぶところの、学習の媒体および文脈としてのゲーム自身（デジタルまたは物理的）の利用です。[[learners|学習者]]は*遊ぶことを通じて*学びます。関連して、**ゲーミフィケーション**はゲーム設計の要素（ポイント、バッジ、レベル、リーダーボード）を、それらを完全なゲームに変えることなく、ゲーム以外の学習活動に適用します。AIと[[educational-robotics|ロボット工学]]の教育においては、両方のアプローチが技術的な内容を魅力的で動機づけるものにするために用いられています。

## 検討すべき問い

- ゲームに基づく学習は、ゲーム自身を学習の媒体として用います — あなたは*遊ぶことを通じて*学びます。ゲーミフィケーションは、非ゲームの活動にポイント、バッジ、レベルを重ねるだけです。この二つは、短期的な関与に対してよりも、本物の学習への効果において、どれほど違うと思われますか。
- 比較的なレビューは、ゲームに基づく学習が非公式の場でより広く見られる一方、ゲーミフィケーションが公式な教室を支配し、プロジェクトに基づく学習を好んだことを見出しました。なぜそれぞれのアプローチは異なる居場所を見つけたのでしょうか — そしてそれはそれぞれがどこで最もよく機能するかについて何を教えるでしょうか。
- ゲーミフィケーションは自己決定理論 — [[agency|自律性]]、能力感、関係性 — に基づいています。動機づけがそれらの欲求を満たすことについてのものだとしたら、なぜポイントとバッジのシステムは、それが知覚された努力と注意をどう形づくるかによって、成功したり失敗したりするのでしょうか。
- [[research-methods-aied|研究]]は、ゲーム的でAIに支援された設計の動機づけ上の便益は、ゲーミフィケーション単独ではなく、それらが知覚された作業量と注意をどう形づくるかにかかっていることを示唆しています。ゲームやバッジが、実際には学習を改善しないまま関与を高めたのを — あるいはその逆を — いつ目にしたでしょうか。

## はじめに

GBLは[[motivation|動機づけ]]、[[student-engagement|学生の関与]]、そして[[active-learning|アクティブラーニング]]の理論に基づいています。ゲームは内発的な動機づけ、即時の[[feedback|フィードバック]]、そして本物の問題の文脈を提供します。これはとりわけ[[simulation|シミュレーション]]、[[project-based-learning|プロジェクト基盤型学習]]、そして[[educational-robotics|教育におけるロボット]]と重なります。GBLはとりわけ[[educational-robotics|教育におけるロボット]]、[[computational-thinking|計算論的思考]]、そして[[cs-education|cS教育]]に関連があります。そこではゲームが抽象的な技術的な概念を具体的で楽しいものにできるからです。

## GBLは知識ベースの研究の中でどう現れるか

- **ロボット工学の教育：** ロボット工学の教育におけるゲームに基づく学習とゲーミフィケーションの[[game-based-gamified-robotics-education-review-2026|比較的なシステマティックレビュー]]は、GBLが非公式の場でより広く見られる一方、ゲーミフィケーションが公式な教室を支配し、[[project-based-learning|プロジェクトに基づく学習]]を好んだことを見出しました。
- **ロボットが媒介するゲーム：** [[remind-robot-mediated-roleplay-antibullying-2026|REMind]]はいじめへの介入のためのロボットが媒介する役割演技のゲームであり、[[motibo-digital-storytelling-robots-motivation-2026|MotiBo]]は対話的な[[storytelling-in-education|デジタル・ストーリーテリング]]を用いて動機づけを高めます。
- **シミュレーションゲームにおけるAIの[[conversational-ai|対話エージェント]]：** Wenzel, Geiger, Liening（2026）は、認知的なもの、動機づけ上のもの、[[affective-computing|情動的な]]もの、そして[[sociocultural-learning|社会文化的]]な関与にわたる理論駆動のメタ要求から、デジタルのゲームに基づく学習におけるAI対話エージェントのための — 四つの設計原理と十五の設計特徴からなる — CAIS-GBLフレームワークを導き出しました。それには[[equity-in-ai-education|設計による公平性]]の立場が取られています。彼らが具体化したエージェント（Lara）は、ビジネスのシミュレーションゲームにおいて、認知的なものと[[community-of-inquiry|社会的なプレゼンス]]、そして[[self-regulated-learning|自己調整学習]]の支援について好意的に受け取られ、シミュレーションゲームにありがちな、限られた[[formative-assessment|形成的な]]フィードバックと構造化された[[reflection|省察]]の欠如という隙間に対応しました。

- **AI-GBLの効果：** AIに支援されたゲームに基づく学習の55研究を対象とする[[meta-analysis-systematic-review|メタ分析]]は、知識、内発的な動機づけ、そして情動的な関与に正の効果があることを見出しましたが、高品質の基準を満たした研究は4件（7%）のみで、[[rct|ランダム化比較試験]]も4件（7%）のみでした（[[ai-game-based-learning-systematic-review-2026|Kaşarcı & Yurt, 2026]]）。効果は、AIの機構を定められた[[learning-theories|学習理論]]と整合させることにかかっていました。

- **学習されたモデルがループを閉じることはほとんどなく、きれいな試験は有意差なしだった。** ゲームにおける機械学習の49研究のPRISMAレビューは、ほとんどのモデルがプレイを予測するだけであることを見出しました——31のうち学習者レベルで検証されたのは5つ、学習された方策を用いたのは2つでした。そしてその最大のランダム化試験は、ゲームの進行を高めたものの（5.60 対 4.49 レベル）、[[learning-gains|学習の伸び]]は高めませんでした（6.60 対 6.87 点、p = 0.67）（[[flor-unda-machine-learning-serious-games-review-2026|Flor-Unda ら (2026)]]）。

- **[[generative-ai|生成 AI]]はゲームの遊び手ではなく作者である：** [[xie-genai-mystery-game-legal-education-2026|Xie ら (2026)]]は、モデルにオフラインのミステリー役割演技ゲームのための 7 人の登場人物と物語素材を起草させ、そのゲームは 42 名ずつの無作為化比較試験で同じ[[teacher-role|教員]]の講義を上回りました（部分 *η*² = 0.566）。学生は AI を一度も使っていないため、効果は形式に属します。

- **遊び手としてではなく、ゲームの設計者としての学生：** [[karampa-students-game-designers-ai-literacy-2026|Karampa ら (2026)]]は、8〜12 歳の小学生 22 名に、誤情報をテーマにした拡張現実の脱出ボードゲームを設計させ、[[project-based-learning|プロジェクトに基づく学習]]に[[design-thinking|デザイン思考]]と Room2Educ8 の脱出室フレームワークを重ねました。20 項目の DigComp 3.0 質問紙による総合的な[[ai-literacy|AI リテラシー]]は、5 点尺度で 3.684 から 4.309 へ上昇し（t(21) = −21.086、p < .001）、5 つの能力領域すべてが向上しました。クラスは AI プロンプトとともに 11 の提案を生み出し、それらを 1 つの構築可能なゲームに統合しました。[[self-report-measures|自己報告]]、1 クラス、対照群なしです。

- **AI を対話コーチと難易度エンジンに分ける。** [[secondary-education|後期中等教育]]の計算論的思考のための AI 強化 Roblox 環境は、2〜3 文に制限され答えを与えない GPT-4 のノンプレイヤーキャラクターと、解答までの時間と誤り率から難易度を設定するルールベースのエンジンを組み合わせました（[[hengsawat-ai-game-based-learning-computational-thinking-2026|Hengsawat, Junruang & Kanjug, 2026]]）。

- **ゲーム内チャットボットを備えた脱出室。** 2 か月の構築期間で、[[k-12|K-12]] のサイバーセキュリティを対象としたブラウザベースの 3D 脱出室が作られ、学生が質問できるロボットとして GPT-4o のパネルが埋め込まれました。教員は 2 回目のイテレーションに加わり、パズルの連鎖にあった抜け道を塞ぎました（[[na-yang-escape-room-cybersecurity-2026|Na & Yang (2026)]]）。


- **生成の単位は、ゲームではなく標準でありうる。** Ashley (2026)はStandards-to-Simulationフレームワークを提案します。Perplexity AIが州の資格認定対策マニュアルを取り込み、コンピテンシーと知識の深さの水準にタグ付けされた項目の草稿を出力し、Gemini Notebookが検証済みのセットを学習ノート、2声のポッドキャスト、動画スクリプトとして再構築し、その資産がKahoot、Genially、あるいは複合現実のシナリオへと書き出されます（[[ashley-standards-to-simulation-genai-game-design-2026|Ashley, 2026]]）。主張は遊びではなく制作についてです——教員の時間は項目の作成から検証へと移り、各項目は資格認定のブループリントに追跡可能なまま保たれます。これはコホートも成果測定もない概念的な枠組みであり、できあがったゲームが静的な復習マニュアルよりもよく教えるかについては何も述べていません。

推測のラウンドは、プロンプトを書くだけでは学べないことを教えられます。[[kumar-picprompt-game-prompt-engineering-k12-2026|Kumar, Lim, Sotelo, and Driscoll (2026)]]は PicPrompt を構築しました。これは、1 人のプレイヤーが書いたプロンプトをテキストから画像を生成するモデルが描画し、同じ卓の残りの参加者が元のプロンプトを推測したうえで最も近い試行に投票するゲームで、非公式の学習の場において 2〜9 学年の 22 名の学生を対象に実施されました。プロンプトを書いて画像を見ることは因果関係を教えますが、他人のプロンプトを画像から推測する場面では、読み手の解釈が書き手の意図とは一致しないことが明らかになります。それこそが、語の選択と具体性を重要にするものです。自己評価によるプロンプト作成の知識は 4 点尺度で 2.23 から 2.73 へ動き（p = .118、d = 0.35）、プロンプトを書いたことが一度もない者の割合は 22 名中 8 名から 1 名へ下がりました。

## ゲーミフィケーション

**ゲーミフィケーション**とは、利用者を動機づけ関与させるために、ゲーム設計の要素（ポイント、バッジ、レベル、リーダーボード、課題、進捗バー）を非ゲームの文脈に適用することです。学習がゲーム*を通じて*起こるゲームに基づく学習とは異なり、ゲーミフィケーションは既存の学習活動にゲームの機構を重ね、それを完全なゲームには変えません。それは教育において動機づけ、[[student-engagement|学生の関与]]、そして持続を高めるために用いられ、公式な教室の設定で広く適用されています。

ゲーミフィケーションは動機づけの理論、とりわけ[[self-determination-theory|自己決定理論]]（自律性、能力感、関係性を支えるもの）と行動変化のフレームワークに基づいています。それはロボット工学のような応用領域で[[project-based-learning|プロジェクト基盤型学習]]と特に強い相乗効果を示しています。知識ベースの研究においては次の通りです。

- **ロボット工学の教育：** 比較的なレビューは、ゲーミフィケーションがロボット工学の教育において公式な教室を支配したこと（p < .001）と、[[project-based-learning|プロジェクトに基づく学習]]を強く好んだこと（p = .009）を見出し、一方ゲームに基づく学習は非公式の場でより一般的でした。
- **関与と動機づけ：** ゲーミフィケーションは知識ベース全体で、AI、[[cs-education|プログラミング]]、そして[[stem-education|STEM]]の学習の文脈における学習者の関与と動機づけを高めるために用いられています。[[genai-motivation-engagement-2026|生成AI、動機づけ、そして関与]]の研究は、ゲーム的な要素がAIとどう組み合わさって学習者の興味を持続させるかを調べます。2026年の二つの研究は、ゲーム化された条件とAIに支援された条件を従来の指導と比較することでこれを展開しています。[[nasa-tlx-workload-gamified-ai-2026|NASA-TLXの研究]]は、従来の、ゲーム化された、そしてAIに支援された学習の条件にわたって知覚された作業量を測定し、[[arcs-motivational-ergonomics-gamified-ai-2026|ARCSの研究]]は、ゲーム化されAIに支援された学習における動機づけの「人間工学」を、[[professional-training|職場での訓練]]への含意とともに検討しました。両者は合わせて、ゲーム的でAIに支援された設計の動機づけ上の便益は、ゲーミフィケーション単独ではなく、それらが[[motivation|知覚された努力]]、作業量、そして注意（例えばARCSの注意・関連性の次元）をどう形づくるかにかかっていることを明らかにします。

GBLとゲーミフィケーションは合わせて、[[educational-robotics|教育におけるロボット]]、[[student-engagement|学生の関与]]、[[motivation|動機づけ]]、[[self-determination-theory|自己決定理論]]、[[active-learning|アクティブラーニング]]、[[simulation|シミュレーション]]、[[project-based-learning|プロジェクト基盤型学習]]、そして[[computational-thinking|計算論的思考]]につながります。

## よくある誤解

**教員向け**

- 学生が楽しんでいるかどうかではなく、そのゲームが学生に何を反復させているかを問うてください。適切な操作の反復こそが学習の仕組みであり、楽しさはその反復を耐えられるものにするものです。
- 動機づけの結果と知識の結果は別々の主張として扱い、内発的な動機づけの上昇を学習の証拠として報告させないでください。
- 正の統合結果を根拠に一つのタイトルを採用する前に、レビュー自身の品質基準に照らして質を確認してください。その基準を満たしたのは研究のわずか 7% でした。

**開発者向け**

- 学習成果は関与や情動とは別々に測定できる設計とし、両方を公表してください。
- 生産的な練習を先に作り、ゲーム層は後から重ねてください。弱い練習の上にゲーム層を重ねても、もともと不足していなかった部分を自動化しただけです。

**研究者向け**

- 分野の研究数ではなく設計の質を高めてください。高品質率が 7% であることが、結論できる範囲を縛る制約になっています。

- **シミュレーション内の対話型フィードバックは、外在的負荷を下げずに本質的負荷を高める。** **234 名の学生**が参加した 5 週間のビジネスシミュレーションゲームにおいて、GPT-4o ベースのフィードバックチャットボットを定期的に利用した学生は、アクセス権を持ちながら利用しなかった学生（β = −.468, p < .001）よりも、また静的フィードバックの統制群（β = −.253, p = .028）よりも、**本質的[[cognitive-load-theory|認知負荷]]が有意に高い**と報告しました。**外在的負荷にはいずれの指定でも効果が見られませんでした**（F(1, 219) = 0.499, p = .481）。両方の負荷は**5 週間を通じて低下**しており（外在的負荷 β = −.388, p < .001）、これは関与ではなく認知負荷の上で測定された新奇性効果です（[[wenzel-conversational-ai-feedback-cognitive-load-game-2026|Wenzel, Geiger and Liening, 2026]]）。設計上の要点は、そのフィードバックが 19 の具体的な指標にわたって[[personalized-learning|パーソナライゼーション]]、シグナリング、セグメンティング、フィードフォワードの構造を担っていたことであり、チャットボットという表層だけが処置なのではありません。

## 実践への含意

**「AI が支援するゲームベース学習には確かなエビデンス基盤がある。」** この主張を支える統合知見は、規模が大きいと同時に中身が薄いものです。**55 件の研究を対象としたシステマティックレビュー**は、知識、内発的な動機づけ、情動的な関与への肯定的な効果を見出していますが、**高品質の基準を満たしたのは 4 件（7%）だけ**でした。研究の 93% がレビュー自身の品質基準を下回る文献から取り出されたプール済みの肯定的効果は、文献が付随した仮説であって、設計の根拠にできる知見ではありません。

**「動機づけと知識への肯定的な効果は互いを強め合う。」** 両者は別々に計測されており、より広い文献では別々の時間軸で現れます。[[student-engagement|関与と達成]]は異なるタイムラインで動くため、内発的な動機づけを高めたゲームが示したのは一つの成果だけです。動機づけの結果を知識の結果の裏づけとして扱うことは、二つの部分からなる知見を、設計が支えられる以上に強い知見へと膨らませることになります。

**「ゲームが学生を引き込めば、学習は楽しさから導かれる。」** 楽しさは、ゲームが反復を耐えられるものにするための伝達手段であり、学習の仕組みそのものではありません。生産的な練習を増やさずに関与だけを増やしたゲームは、もともと不足していなかった部分を増やしただけです。
