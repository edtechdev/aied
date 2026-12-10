---
title: "Knowledge Spaces（知識空間）"
type: resource
summary: "コース教材を Knowledge Space Theory の知識グラフ、適応的評価、個別化された指導計画に変える、MIT ライセンスの無料 Claude Code Agent Skills 10 種の一式です。"
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

**Knowledge Spaces** は、ヴァンダービルト大学データサイエンス研究所による 10 個の Claude Code Agent Skills の一式で、コース自身の教材に対して Knowledge Space Theory のパイプライン全体を実装します。シラバス、教科書、標準文書のいずれかを渡すと、スキルが原子的な知識項目を抽出し、前提関係を提案し、実行可能な知識状態を構築し、その構造を使って適応的な評価と授業計画を行います。出力は JSON の [[knowledge-graph|知識グラフ]] です。

## できること

スキルは 4 つのフェーズで整理されています。領域分析では項目を抽出し学習目標を分解します。構造構築では前提関係を組み立て、実行可能な状態、フリンジ、学習経路を列挙します。適用では BLIM または PoLIM による適応的評価、個別化された教材の生成、ジャストインタイムの講義計画を扱います。保守では[[curriculum-design|カリキュラム]]が変わったときに構造を更新します。検証スキルは、構造が使われる前にその数学的・教育的な性質を確認します。このプロジェクトは、Knowledge Space Theory、Competence-Based KST、Formal Concept Analysis、Evidence-Centered Design にパイプラインの基盤を置き、60 件を超える参考文献の書誌を備えています。

## 対象となる人

コースの背後にある前提構造を見たい教員、[[learning-design|インストラクショナルデザイナー]] として [[adaptive-learning|適応的]] な学習経路を組む人、場当たり的なタグ付けではなく原理に基づくモデルを必要とする開発者です。研究者はこのパイプラインで研究用の構造を生成できますが、得られたグラフは検証済みの領域モデルではなく仮説として扱うべきです。

## 注記と注意点

このリポジトリは MIT ライセンスで無料でクローンできますが、単体で動くツールではありません。Claude Code CLI と Python 3.9 以降が必要で、スキルを使うと Anthropic のモデル利用を消費するため、ソフトウェアは無料でも推論は無料ではありません。前提関係を提案するときには Claude が領域の専門家として振る舞い、検証スキルが確認するのは内部的な数学的・教育的性質であって、その関係が特定のカリキュラムにとって正しいかどうかではありません。グラフは教員が確認する必要があります。このプロジェクトは若く、コミットは 3 件、リリースはなく、2026-11-27 に確認した時点でスター 35、フォーク 5 です。また、貢献の手引きには、実際の学生データによる実証的検証と LMS 統合がまだ残る作業として挙げられています。

## 関連する概念

[[adaptive-learning|適応学習]]、[[knowledge-graph|知識グラフ]]、[[assessment|評価]]、[[personalized-learning|パーソナライズド・ラーニング（個別最適化学習）]]、[[learning-analytics|ラーニングアナリティクス]]、[[curriculum-design|カリキュラムデザイン]]、[[intelligent-tutoring|知的個別指導]]
