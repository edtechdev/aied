---
title: "LearnCard"
created: "2026-12-13T15:00:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一套面向 W3C Verifiable Credentials 的开源钱包、SDK 与网络，配有用于颁发徽章的 CLI 和代理技能，以及一个 MCP 连接器，可让 Claude 或 ChatGPT 读取学习者的凭证，并把会话摘要存回为可验证记录。"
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
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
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

*本页是英文页面的机器翻译，尚未经母语者审校。*

**LearnCard** 是 Learning Economy Foundation 的一次开源尝试，要做一种由学习者而非机构持有、并支持[[lifelong-learning|终身学习]]的[[learner-identity|终身学习记录]]：一个覆盖 Web、iOS 和 Android 的钱包应用，外加一套用于颁发 W3C Verifiable Credentials（通常是 Open Badges 3.0）的 SDK 和网络，使在一个系统中领取的徽章能在另一个系统中验证，而无需联系颁发方。

## 你可以用它做什么

**给任何有电子邮件地址的人颁发凭证。** 流程是颁发方 → 凭证 → 持有方 → 验证方。`send()` 可投递到一个个人资料、一个 DID，或通过 Universal Inbox 投递到邮箱或手机号，后者会给收件人一个领取链接；领取后，凭证以加密形式存放在持有方掌控的 DID 之下。颁发方可以标记凭证的状态，但无法触及持有方手中的那份数据。

**让 AI 助手看到学习者真实的记录。** 位于 `https://mcp.learncard.ai/` 的 MCP 连接器让 Claude（Pro 及以上）或 ChatGPT（Plus 及以上）在获得同意后读取学习者的凭证，使辅导可以建立在当事人确实做过的事情之上——并把会话摘要存回为一份可验证凭证。学习者在连接时批准访问，也可以随时断开。

**从代理出发来构建。** `npx @learncard/cli skill install` 会把一个 LearnCard 技能写入 Claude Code、Cursor 或 Codex 项目，文档还发布 `llms.txt`、`llms-full.txt` 以及任意页面的 `.md` 版本。CLI 每条命令返回一行 JSON，没有 `--write` 就拒绝写入，而给代理的指引毫不含糊：留在 `--network staging` 上，绝不提示，绝不打印 seed。

**只用[[open-source|开源]]部分，不用托管部分。** 钱包、SDK 和网络组件都在同一个 MIT 仓库里；姊妹平台 LearnCloud 是一项托管的 LER 服务。

## 适用对象

想要可携带微证书的注册管理人员、项目设计者和[[edtech-platform|平台]]团队；在学习记录之上构建辅导工具或仪表盘的开发者；以及希望用一个钱包贯通学校、社团和雇主的学习者。

## 说明与注意事项

面向 AI 的功能依托付费的聊天订阅层级，而连接器只有在学习者授权时才会读取钱包。在生产环境颁发是真实世界的动作：代理文档说一次发送无法撤回，而某个文件夹 `.env` 里的 seed 就是颁发方的全部权限，所以 CLI 的“先上 staging”规则并非虚礼。数字徽章长期存在采用率偏低的问题，而一种标准格式解决的是验证问题，不是有没有人去验证的问题。

同一个基金会还运营 LearnCloud、ScoutPass（World Scouting 的钱包，据称首周颁发了 70,000 多枚徽章）、与 LEGO Foundation 合作的 SuperSkills!、Metaversity、Skills Bridge 以及 Internet of Education。

## 关联概念

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
