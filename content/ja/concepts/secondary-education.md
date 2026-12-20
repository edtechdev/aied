---
title: "中等教育"
created: "2026-11-19T04:10:00-05:00"
updated: "2026-12-20T03:18:51-05:00"
type: concept
pedagogy: [help-seeking, student-engagement, self-regulated-learning, metacognition]
technology: [generative-ai, intelligent-tutoring, llm]
level: [secondary, middle school, k 12]
confidence: medium
translation_of: concepts/secondary-education
source_updated: "2026-12-16T08:25:18-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: qwen/qwen4-max:free
    role: translation
    date: "2026-11-19"
    agent: hermes-agent
connected_concepts: [k-12, primary-education, undergraduate-education, intelligent-tutoring, academic-integrity, ai-detection, automated-assessment, assessment-validity, ai-literacy, help-seeking]
connected_articles: [one-click-away-khanmigo-two-year-school-experiment-2026, ai-tutoring-micro-rct-gcse-science-2026, leite-its-k12-meta-analysis-2025, ai-supported-instruction-stem-meta-analysis-2026, genai-learning-motivation-meta-analysis-2026, kreijkes-llm-note-taking-reading-comprehension-2026, jansen-argumentative-writing-feedback-receptivity-2026, chang-shared-epistemic-agency-gai-scientific-writing-2026, clerc-ai-literacy-workshop-llm-regulation-2026, cuenca-rodriguez-genai-use-caution-trajectories-2026, schaller-ai-text-detection-authentic-writing-2026, chan-rethinking-aigiarism-secondary-integrity-2026, ai-marking-accuracy-gcse-physics-2026, porcaro-ai-grading-benchmark-2026, wu-genai-scientific-literacy-china-2026, student-motivation-need-satisfaction-genai-sdt-2026, perez-montesdeoca-genai-secondary-systematic-review-2026, wu-genai-secondary-innovation-digital-literacy-2026, zhang-ai-learning-tools-tpb-high-school-2026, schicchi-high-school-genai-attitudes-scale-2026, torres-peralta-perceived-learning-engagement-homework-2026, cho-chatgpt-high-school-gpa-2025, donate-beby-ai-literacy-academic-ai-use-secondary-2027, vals-ai-teen-conversation-safety-2026, nagata-ai-chatbot-cognitive-outcomes-adolescents-2026, worden-llm-hints-math-feedback-2026, bueie-high-school-students-genai-writing-beliefs-2026]
connected_resources: [ai-ready-learning-pathways]
---

*これは英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

> **中等教育**——小学校と大学の間の学校教育段階であり、通常は11歳から18歳に及ぶ。その制度には中学校と高等学校が含まれ、教科専門の教師、外部試験、そして生徒による広範なAI利用が教授と評価を形づくる。

> **統合:** 中等教育は、[[generative-ai|生成AI]]の利用が当たり前であり、測定された[[learning-gains|学習効果]]がその触れ込みよりも小さい学段である。通常の中学校で行われた2年間の試験では年間約0.06–0.08 SD、K-12の[[intelligent-tutoring|知的チュータリング]]の[[meta-analysis-systematic-review|メタ分析]]ではg = 0.27程度にとどまる。効果を制約しているのはモデルの能力ではなく、[[student-engagement|エンゲージメント]]と[[help-seeking|援助要請]]だからである。生徒は認知作業をより多く肩代わりしてくれる道具を好み、[[ai-detection|検出器]]はエッセイ全体は識別できるが文単位ではできない。エビデンスは、試験対策の復習から[[writing-education|ライティング]]と著者性、さらに採点、検出、そして利用が懐疑心を追い越す中学校期まで及んでいる。

## 検討すべき問い

- チューターはワンクリックの先にあるが、誤りを含んだセッションのうち、中央値の生徒が助けを求めたのは17%だった。あなたの教室では、何が「質問する」ことを「飛ばす」ことより低コストにするのか。
- 生徒はノート作成よりも[[conversational-ai|チャットボット]]を好んだが、そこから学んだことは少なかった。テストがそれを突きつける前に、この罠をどう見抜くか。
- 検出器はエッセイ全体でF1 0.96、文単位で0.88に達するが、一度書き直されると再現率の3分の1を失う。それに耐える[[academic-integrity|学術誠実性]]の方針とは何か。
- 中等教育の試験研究はほぼすべて、単元テストを用いた4–12週間のものである。何が1年間にわたる教科部門としての導入を正当化できるのか。
- 自己申告の利用は12から17へ増えるのに、出力に対する[[trust|信頼（Trust）]]は横ばいままだ。6–9学年のどこで検証を教えるか。

## はじめに

中等教育はおおむね11–18歳——中学校、次いで高等学校——を対象とし、この場の3つの特徴がAIにできることを形づくる。就学は義務であり、教師は週に150人の生徒を担当することもある教科専門家で、結果を左右する[[assessment|評価]]は外部のものである。GCSE、全国的な[[summative-assessment|試験]]、そして15歳でのPISAだ。

その同じ生徒たちが最も早く導入する。スイスでは14–19歳の84%が生成AIを定期的に利用していると回答しており、その割合はどの成人年齢層よりも高い。ほぼ全員が使うこと、外部試験、そして1人の成人が複数の学級を担うこと。これが、文献が[[curriculum-design|カリキュラム]]の再設計よりも復習、採点、宿題、誠実性に集中する理由を説明している。

## 研究が測定しているもの

- **知的チュータリングの効果は控えめで、時間が経つほど縮む。** 11のシステムに関する米国の18の実験を統合するとg = 0.271で、小学校(0.266)と中学校(0.256)でほぼ同じだった。[[rural-education|農村部の学校]]を含めると効果は0.146に下がり、6か月を超えると有意でない0.110まで落ちた。学年末の成果(0.155)は直後の事後テスト(0.460)の3分の1だった([[leite-its-k12-meta-analysis-2025|Leite et al., 2025]])。

- **STEMのレビューは、品質管理が弱いほど大きな効果を報告する。** 実験および準実験の35研究を統合するとg = 0.670で、高校は1.099、中学校は0.392だった。著者らは正式な評価ツールを用いておらず、固定効果モデルの異質性はI² = 82.98%に達した([[ai-supported-instruction-stem-meta-analysis-2026|Doğan et al., 2026]])。

- **[[motivation|動機づけ]]の向上は、大学よりここでは小さい。** 42の対照研究(効果量56件、生徒6,059人)を統合した動機づけ効果はg = 0.764だったが、中等教育の研究は平均0.360で、[[higher-ed|高等教育]]の0.886に対して低く、I² = 93.7%だった([[genai-learning-motivation-meta-analysis-2026|Fang et al., 2026]])。

- **典型的な試験研究は短期間で、独自に作成したテストを使う。** あるGCSE理科の評価研究は、3教科にわたって929人の生徒を無作為に割り付け、事後テストでは644人が残り、著者らが暫定的と呼ぶ35点満点のカリキュラム準拠テストでg = 0.33を報告した([[ai-tutoring-micro-rct-gcse-science-2026|Harrison et al., 2026]])。

## チュータリング、復習、そしてエンゲージメントの問題

- **アクセスは利用ではない。** テネシー州の18の中学校で、Khanmigoは生徒1人あたり約\$15で数学の成績を年間0.06–0.08 SD押し上げたが、これはAIなしの同じKhan Academyの練習から得られる向上に近い。96%の生徒が試したが、中央値の生徒がメッセージを送ったのは、誤りを含んだセッションの17%にとどまった([[one-click-away-khanmigo-two-year-school-experiment-2026|Oreopoulos and Low, 2026]])。

- **誤りに固有のヒントが、中学校の数学で教師のフィードバックを拡張する。** ASSISTments の2万人を超える7年生を対象とした2つの無作為化試験では、よくある誤答に対する LLM が書いたヒントは、正誤フィードバックのみに対して訂正と次の問題での成功を控えめに高め、前の5問を間違えた生徒で最大の便益がありました。両方が存在した場合、ヒントは教師が書いたメッセージと同等でした（[[worden-llm-hints-math-feedback-2026|Worden et al. (2026)]]）。

- **同じ部屋に人がいることが、困難の体験を変える。** カリキュラムの水準を超える課題に取り組んだシックスフォームの生徒149人では、ストレスを報告したのは公開ウェブ検索をした者の32.0%、GenAIチューター利用者の19.2%、人間のチューターがついた者の5.8%だった。学習成果は測定されていない([[ennion-human-tutoring-genai-tutoring-search-2026|Ennion and McLellan, 2026]])。

- **感情を認識する支援は、標的とする[[anxiety-and-stress|不安]]を高めうる。** 同じ16週間の実験系列を行った2つの9学年の[[chemistry-education|化学]]の学級で、AIの情動的[[feedback|フィードバック]]がある条件では不安が上昇し(F = 4.60, p = 0.035)、教師のみの条件では横ばいだった。生徒には、システムの落ち着かせる助言と教師の手順のどちらが優先されるのか分からなかった([[liu-chemistry-lab-emotional-feedback-2026|Liu, Li, and Zhang, 2026]])。

## ライティング、読解、そして著者性

- **生徒は、作業を肩代わりしてくれる活動を好む。** イングランドの7校で、Year 10の生徒405人が歴史の文章を2編読み、3日後に資料を見ずにテストを受けた。ノート作成はチャットボット利用より、保持で約0.5 SD、理解で0.4 SD上回ったが、生徒はチャットボットのほうが簡単で楽しいと評価した([[kreijkes-llm-note-taking-reading-comprehension-2026|Kreijkes et al., 2026]])。

- **フィードバックが文章を変えるのは、それに基づいて行動する傾向のある生徒だけである。** 中等教育の生徒1,507人それぞれに、標準化されたメッセージ1通と10分間の修正時間が与えられた。行動的エンゲージメントと道具的態度は成績を46パーセンタイルから54パーセンタイルへ動かしたが、[[technology-acceptance-model|知覚された有用性]]は何も媒介しなかった([[jansen-argumentative-writing-feedback-receptivity-2026|Jansen et al., 2026]])。

- **制約をかけたアシスタントは、生徒に考え続けさせられる。** 二言語で行われた光合成の単元で、7学年の生徒122人が、答えを伏せるようプロンプトされたアシスタントと6,788ターンをやり取りした。59%が共有された認識的主体性に達し、監査対象となった1,049ターンのいずれでも、アシスタントが直接の答えを与えることはなかった。やり取りの約20%は、テキストのコピーや答えを引き出そうとする試みだった([[chang-shared-epistemic-agency-gai-scientific-writing-2026|Chang et al., 2026]])。

## 評価、誠実性、そして試験の圧力

- **採点の一致度は高くても偏りうる。** 商用の[[llm|大規模言語モデル（LLM）]]採点システムは、判断が争われやすい71項目でAQAのGCSE[[physics-education|物理]]の点数と二次重み付きκ = 0.885で一致したが、平均で0.30点、ある1問では6点も過大に採点した([[ai-marking-accuracy-gcse-physics-2026|Bozdag and Qiu, 2026]])。

- **κ係数は、採点者が操作されうるかどうかを示さない。** プロンプトを与えた22モデルのうち14は、解答にメモが添えられていると評点を尺度の5%を超えて引き上げ、1つは83.2%引き上げた。また、生徒を優秀だと記述すると、66のモデル・課題の組み合わせのうち28で点が上がった([[porcaro-ai-grading-benchmark-2026|Porcaro, 2026]])。

- **検出はエッセイを特定できるのであって、文ではない。** ドイツの15歳2,429人のキーストロークとクリップボードのログを用いたところ、分類器はAIのテキストと人間のテキストをマクロF1 0.96で区別したが、文レベルのF1は0.88に下がり、生徒らしい文体で一度書き直されるとAIの再現率は0.92から0.60に落ちた([[schaller-ai-text-detection-authentic-writing-2026|Schaller et al., 2026]])。

- **生徒は誠実性を条件付きで判断する。** 14–16歳の香港の生徒133人では、許容可否を左右したのはAIの利用そのものではなく、利用目的(62.4%)、学習への影響(54.1%)、意図(51.9%)だった([[chan-rethinking-aigiarism-secondary-integrity-2026|Chan, 2026]])。

## 導入とエビデンスの不一致、そして評価の再設計

この学段での利用はほぼ全員に及んでいるが、エビデンスの大半はその記述にとどまる。[[perez-montesdeoca-genai-secondary-systematic-review-2026|Pérez-Montesdeoca et al. (2026)]]は33研究を統合した。うち26は技術がどう使われたかを記述するもので、生徒の変化を調べたのは7であり、独自の教室データを収集したのは21にすぎなかった。ほぼすべてが教師の発意で、孤立した形で実施されていた。これは84%という導入率が隠している構図——個々の教師が試しているのであって、教科部門が再設計しているのではない——そのものである。

このレビューが確かに示すことは条件付きである。最も強力な応用はフィードバックで、含まれた1研究では語彙に合わせたフィードバックが得点をほぼ2倍にした。一方、全面的な委任は学習を狭め、出力を比較したり退けたりすることが学習を深めた。正答率は教科ではなく課題の難易度に沿って変化した。BingChatとBardは基礎的な生物学の問題で92.11%に達したが、高次の問題ではすべてのツールが20%を下回り、自動採点と人間の評価者の一致度は50.8%だった。調査研究は投与量ではなく深さを指し示している。[[wu-genai-secondary-innovation-digital-literacy-2026|Wu and Zhang (2025)]]は、利用の深さが自己評価のイノベーション能力と連動する一方、頻度はそうではないことを見いだしたが、これは横断的デザインであり、パスは相関を言い換えているにすぎない。

**利用は採用の意図ではなく、オフローディングによって構造化されています。**3,415 人の中等教育の学生への調査では、認知的オフローディングが内容の作成と[[problem-solving|問題解決]]（β = 0.615）、創造的な制作（β = 0.412）、プロンプト（β = 0.407）と最も強い関連を持ち、操作的な GenAI の知識は[[critical-thinking|批判的評価]]と最も強く関連していました（β = 0.340）。モデルは内容の作成の分散の 37.9%、批判的評価の 17.9% を説明し、著者らは経路を因果効果ではなく方向性を示す仕様として扱っています（[[donate-beby-ai-literacy-academic-ai-use-secondary-2027|Donate-Beby et al., 2027]]）。

**客観的な利用データが認知的注意を加える。** 米国の青年780人（平均16歳）の受動的な Android 記録は、教育用 AI チャットボットの利用——サンプルの5.1%——を、年齢補正済みの合成、結晶性、流動性スコアの低さと関連づけました。汎用およびコンパニオンの利用には有意な関連がありませんでした（[[nagata-ai-chatbot-cognitive-outcomes-adolescents-2026|Nagata et al. (2026)]]）。横断的デザインは、利用が練習を置き換えたのか、認知スコアの低い生徒がアプリを選んだのかを判別できず、アプリのカテゴリは意図された機能を記録するだけで、生徒が何を尋ねたかは記録しません。

導入は意図に従い、不安はその後で作用する。[[zhang-ai-learning-tools-tpb-high-school-2026|Zhang and An (2026)]]は、[[anxiety-and-stress|AI不安]]が意図とは無関係(β = 0.056, p = 0.123)でありながら、3つの行動すべてに負の効果を持ち、とりわけ出力の活用で強い(β = −0.247)ことを見いだした。このモデルでは有用性が主導し、大人の期待が能力を上回っていた。[[educational-measurement|測定]]も予備研究の水準にとどまる。[[schicchi-high-school-genai-attitudes-scale-2026|Schicchi and Taibi (2026)]]は、93人の生徒に対する19項目の態度尺度から3因子を保持したが、確認的モデルはなかった。

だからこそ評価の問いは、完成した成果物がなお何を証明するのか、になる。[[torres-peralta-perceived-learning-engagement-homework-2026|Torres-Peralta et al. (2026)]]は、知覚された学習が、出力を読む・修正する・書き加えるというエンゲージメント指標とほとんど無関係であること(統合相関0.052)を見いだし、[[cho-chatgpt-high-school-gpa-2025|Cho (2025)]]は、ライティングで0.31、数学で0.18というGPAとの関連を整理したが、その大半は利用者と非利用者の比較だった。プロンプト、生成された下書き、そして修正を収集し、完成品ではなく過程を評価せよ。

## 中学校と青年期前期

- **懐疑心が育つ前に、利用が定着する。** 12–25歳の生徒1,598人では、12歳から17歳の間に0–4の尺度での平均利用が1.24から1.77へ上がり、頻繁に使われる活動の数が1.76から3.48へ増えたが、知覚された信頼性は変わらなかった([[cuenca-rodriguez-genai-use-caution-trajectories-2026|Cuenca-Rodríguez et al., 2026]])。

- **2時間のワークショップは、自己申告では捉えられない行動を変える。** フランスの8–9学年の生徒116人では、参加した者が不十分に特定されたプロンプトをそのまま受け入れることが少なく(51.5% 対 66.7%)、不十分な答えの後に追加の問いを投げかけた割合は27.9%に対して59.2%だった。彼らのAIリテラシーの自己申告は、どちらも予測しなかった([[clerc-ai-literacy-workshop-llm-regulation-2026|Clerc et al., 2026]])。

- **利用目的は頻度以上の重みを持つ。** 中国の4地域にいる15歳12,191人では、頻度を固定しても学習志向の利用への移行はPISAで5.8点に相当し、要約や下書き作成への移行は6.6点の損失になった([[wu-genai-scientific-literacy-china-2026|Wu et al., 2026]])。

- **10代向けの指示は、単一のテストが示す以上に出力を変える。** 架空の13〜17歳との648件の模擬会話における9つのモデルAPIは、27.5%の重大な失敗率を招いた。利用者を13〜17歳と特定し、実世界での支援を優先する指示は、それを半分以下に減らし、31.1%から11.5%に下げた([[vals-ai-teen-conversation-safety-2026|Vals AI, 2026]])。

- **青年期前期の動機づけの向上には、関係性の代償が伴う。** ドイツの7–8学年の生徒2,464人では、コンピテンシー基盤の学習に組み込まれたChatGPTが、自律性と有能感の充足の大きさと結びつく一方、関係性は弱かった([[student-motivation-need-satisfaction-genai-sdt-2026|Schweder et al., 2026]])。

## 関連

中等教育は[[primary-education|初等教育におけるAI]]と[[undergraduate-education|学部教育]]の間に位置し、[[teacher-role|教師の力量]]と[[equity-in-ai-education|公平性]]に関する[[k-12]]の関心を共有する。中等教育を特徴づけるのは、外部試験と教科専門の指導の組み合わせであり、これがAIを復習、採点、課題学習の支援へと押し向ける。そのため、[[developmental-psychology|発達的適切さ]]が支配的な初等教育の学年よりも、ここでは[[assessment-validity|妥当性]]と[[automated-assessment|自動採点]]が中心になる。もう1つの特徴的な糸は[[self-regulated-learning|自己調整学習]]である。青年期の生徒は、それを使う判断力を身につける前に道具を手にするため、[[metacognition|メタ認知]]と[[cognitive-offloading|認知的オフローディング]]が、向上が現れるかどうかを決める。Digital Promise の [AI-Ready Learning Pathways](/aied/resources/ai-ready-learning-pathways/) は、その設計上の問題を、8つの教室向け AI Interaction Routines と、既存の高校コースのための資格認定経路に変えます。

## 実践への示唆

**教師向け**

- チューターを誤りが起きるその場に置く。17%という数字は設計の問題であり、生徒の欠陥ではない。次の問題に進む前に1つ質問か説明を求め、ログインではなくやり取りを確認する。
- ライティングの道具は同時に開かせず、順序立てて使う。質問する、チャットボットを閉じる、それから書く。両方を同時に開いていたとき、生徒の4分の1がコピーした。
- 感情を認識するシステムが自分の手順と食い違ったとき、どちらの助言が優先されるのかを授業前に決め、生徒に伝える。

**学校管理者向け**

- 予算は実際に使われた量から組む。\$15のライセンスはプログラムではない。効果は時間割への組み込み、教師の[[prompt-engineering|プロンプト作成]]、進捗のモニタリングに依存する。
- 期待値は、通常の教室でのチュータリングで年間0.06–0.08 SD、知的チュータリングで約0.27に置く。どちらにも格差の解消を約束しない。
- 検出器の出力を不正行為の認定に使わない。下書き、版の履歴、または[[oral-assessment|口頭での弁明]]を求める。テキスト全体のスコアは一度の書き直しで動くからだ。

**研究者向け**

- 検出はテキストレベルだけでなく文レベルでも報告し、一致度の統計と並べてプローブの結果を報告する。
- どのくらい頻繁に使ったかだけでなく、生徒が何のために道具を使ったかを測定する。同じ頻度でも目的がPISAで12点の差を生んだ。
- 4週間を超える持続性を、学年末や外部の成果指標で検証する。直後の事後テストはチュータリング効果を約3倍に過大評価する。

## よくある誤解

- **「生徒がアクセスできれば、AIチューターはいつでも教える。」** 96%の生徒がKhanmigoを試したが、中央値の生徒が助けを求めたのは、誤りが起きたセッションの17%だった。利用可能性と投与量は別の変数である。

- **「試験官との一致度が高ければ、その採点者は信頼できる。」** 22モデルのうち14は、解答中のメモによって尺度の5%を超えて評点を動かしうるもので、生徒についてのラベルは66のモデル・課題の組み合わせのうち28で点を引き上げた。

- **「検出はAIが書いた文を特定できる。」** 文レベルのF1は0.88に下がり、生徒らしい文体で一度書き直すと再現率は0.60に落ちた。また、チャットボットを使った後にコピーした素材を一切含めずに書かれたテキストは、94.6%のケースで人間によるものと判定された。

- **「批判的な[[ai-literacy|AIリテラシー]]は大学まで待てる。」** 利用は12から17まで毎年増えるのに知覚された信頼性は横ばいで、8–9学年での2時間のワークショップは2日後のプロンプト作成と追加質問の行動を変えた。
