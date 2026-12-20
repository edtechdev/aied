---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "W3C の検証可能な資格情報のためのオープンソースのウォレット、SDK、ネットワーク。バッジ発行用の CLI とエージェントスキル、そして Claude や ChatGPT が学習者の資格情報を読み、セッションの要約を検証可能な記録として保存できる MCP コネクターを備えています。"
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "英語ページの自動翻訳です。母語話者による確認はまだ行われていません。"
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*英語ページの自動翻訳です。母語話者による確認はまだ行われていません。*

**LearnCard** は、Learning Economy Foundation による、[[lifelong-learning|生涯学習]]を支える [[learner-identity|持ち運べる学習記録]] のオープンソースの試みで、機関ではなく学習者自身が持つ記録を目指します。ウェブ、iOS、Android のウォレットアプリに加え、W3C の検証可能な資格情報（多くは Open Badges 3.0）を発行するための SDK とネットワークを提供し、あるシステムで受け取ったバッジを発行元に問い合わせることなく別のシステムで検証できます。

## できること

**メールアドレスを持つ誰にでも資格情報を発行する。** 流れは発行元 → 資格情報 → 保持者 → 検証者です。`send()` はプロフィール、DID、またはメールや電話に Universal Inbox 経由で届け、受け取る人に受け取りリンクを渡します。受け取ると、資格情報は保持者が管理する DID の下に暗号化して保存されます。発行元は資格情報の状態を付けられますが、保持者のデータの複製に手を伸ばすことはできません。

**AI アシスタントに学習者の実際の記録を渡す。** `https://mcp.learncard.ai/` の MCP コネクターにより、Claude（Pro 以上）や ChatGPT（Plus 以上）が同意のもとで学習者の資格情報を読めるので、その人が実際に示した成果の上に個別指導を積み上げられます。セッションの要約を検証可能な資格情報として保存することもできます。学習者は接続時にアクセスを承認し、切断もできます。

**エージェントから構築する。** `npx @learncard/cli skill install` は Claude Code、Cursor、Codex のプロジェクトに LearnCard スキルを書き込み、ドキュメントは `llms.txt`、`llms-full.txt`、そして任意のページを `.md` として公開しています。CLI はコマンドごとに JSON を 1 行返し、`--write` なしの書き込みを拒否します。エージェント向けの指針は明確です。`--network staging` から離れない、プロンプトを出さない、シードを表示しない。

**ホスト版を使わずに [[open-source|オープンソース]] の部分を使う。** ウォレット、SDK、ネットワークの各コンポーネントは一つの MIT リポジトリにあり、姉妹プラットフォームの LearnCloud はホスト型の LER サービスです。

## 対象となる人

持ち運べるマイクロ資格情報を求める教務担当者、プログラム設計者、[[edtech-platform|プラットフォーム]] チーム。学習者の記録の上にチューターやダッシュボードを構築する開発者。学校、クラブ、雇用主をまたいで一つのウォレットを持ちたい学習者。

## 注記と注意点

AI 向けの機能は有料のチャット階層に依存しており、コネクターは学習者が許可した場合にのみウォレットを読みます。本番での発行は現実世界の行為です。エージェント向けのドキュメントは、送信は取り消せないと述べており、フォルダの `.env` にあるシードは発行元の権限そのものです。だからこそ CLI の staging 優先のルールは儀式ではありません。デジタルバッジには普及が進まない長い歴史があり、標準形式が解決するのは検証であって、誰かが検証するかどうかではありません。

同じ財団は LearnCloud、ScoutPass（World Scouting のウォレットで、最初の一週間で 70,000 以上のバッジを発行したとされています）、LEGO Foundation との SuperSkills!、Metaversity、Skills Bridge、Internet of Education を運営しています。

## 関連する概念

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
