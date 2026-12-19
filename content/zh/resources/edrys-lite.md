---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: resource
summary: "一个开源、基于浏览器的远程实验室课堂：学生通过链接加入，在工位上共享真实设备，并在房间中协作，配有本地开发服务器，可让 AI 智能体搭建实验，并让辅导智能体在学生实验过程中答疑。"
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

**edrys-Lite** 是一个完全在浏览器中运行的远程实验室课堂。[[teacher-role|教师]]用一个 `lab.yml` 文件把课程写出来，在其中为房间、工位和模块命名；学生打开链接，而在工位上的那个人通过点对点连接，把真实设备——一块 Arduino、一台机器人、一件串口仪器——分享给房间里的所有人。服务器上无需安装任何东西，没有数据库，也不需要账号：身份是在浏览器中生成的一对密钥，课堂状态用 CRDT 同步，因此两名学生编辑同一段代码时不会互相覆盖。

如果网络屏蔽了 WebRTC，课堂可以退回到 WebSocket 中继，这也是机构唯一可能需要自行运行的基础设施。

## 你可以用它做什么

**工位**是附着于硬件的浏览器标签页。**房间**把学生分组，可以移动、拆分成小组，也可以锁定，使只有教师能在房间之间调动人员。**模块**是一个面板——编辑器、终端、串口绘图器、视频画面、测验——模块之间通过一套小型实时 API 通信，因此工位的测量结果可以出现在学生的图表里，学生的代码也可以在工位的板子上运行。项目自带模块库和实验模板：为弗莱贝格工业大学（TU Bergakademie Freiberg）一门课程准备的嵌入式系统、ROS2 机器人、一个 Web Serial 入门模板、一个 Arduino Alvik 模板。

这使得它成为一个用于“确实有硬件但数量不够”的课堂的[[virtual-labs|远程实验室]]，而不是一个[[simulation|模拟]]器。设备仍是真实的；搬到线上的是实验台、排队和房间。

### 两个[[pedagogical-agent|智能体]]

项目在 2026 年末加入了一层 AI 功能，两个智能体的设计刻意不对称。

**教师智能体**运行在本地开发服务器（`edrys-dev`）中，就是你自己的编码智能体——Claude Code 或 Copilot——通过 MCP 连接。它在停靠在实时课堂旁边的聊天面板里编辑 `lab.yml` 和你的模块，并且能读取正在运行的课堂：房间、用户、哪个模块发送了什么消息，以及你自己代码报出的错误。一个没有接到任何人的“执行”按钮，会以一条始终没有到达的消息的形式暴露出来，而不必靠配置去猜。

**辅导智能体**通过课堂栏上的一个按钮提供给学生。它用学生自己的语言回答关于实验的问题，给提示而不是答案，读取当前的 `lab.yml` 以及该学生所在房间中模块共享的内容。实验文件旁边的 `tutor.md` 用来引导它——“任务 2 是关于延时值的，不要给出具体数字”——而学生始终不会拿到这个文件。

每个问题都会启动一个独立进程，其中没有工具、没有 MCP 服务器、也没有你的任何设置，运行在一个空文件夹里，因此学生无法通过辅导智能体接触到你的文件或 shell。对于没有单一“禁用工具”开关的智能体，服务器会逐个禁用工具，并丢弃任何仍然使用了工具的答复。速率限制按每名学生每小时和每门课分别生效，聊天在浏览器与教师标签页之间加密，并且会告知学生：回答问题的是 AI，教师可以阅读对话。

## 适用对象

已有设备却无法让每个人都上机的课程：嵌入式系统、机器人、控制与仪器仪表，以及学校层面同样的问题——一台 Arduino 要服务整个班级。它也面向想做实验模块而不是做平台的开发者：模块就是普通的 Web Components，课程文件是一份简短的 YAML 文档。

## 说明

该软件在 Mozilla Public License 2.0 下免费。**智能体并不是同一意义上的免费**：每个问题都会在智能体所登录的账户上消耗额度，而在个人 Claude 或 [[generative-ai|ChatGPT]] 套餐上回答一个班级的问题可能违反其条款，因此一门课最好准备 API 密钥。辅导智能体需要 Node.js 20 或更高版本，以及本地的一个编码智能体，这意味着教师的机器也是课堂的一部分——学生活动期间那个标签页必须保持打开。

这些限制都很坦诚。辅导智能体看不到学生的屏幕或终端，所以它会请学生粘贴输出。`tutor.md` 不是秘密仓库，因为执着的学生有可能说服辅导智能体把它复述出来。两个智能体都会出错，项目自己也这么说：先以学生身份在另一个浏览器里试一遍实验，智能体写的任何代码在工位上运行之前先读一遍，并在最初的几次课上留意学生提出的问题。

平台本身在一篇会议章节中有描述——Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8)。该章节不是开放获取，因此以上内容均来自项目自身的文档、代码仓库和博客；其摘要描述了同样的架构——以 WebRTC 作为传输、以 Yjs 管理分布式状态、以可扩展性和韧性论证无服务器设计，以及把模块共享作为 OER。

## 为什么它与虚拟实验室、远程实验室并列

它是文献反复描述、却很少真正建成的那种安排的具体实现：真实设备、远程访问、多名学生共用一套装置、没有需要维护的服务器。它也和实验台一样承载[[pedagogy|教学法]]——设计工作落在课程文件和任务里，而不是平台里——这正是远程实验室[[meta-analysis-systematic-review|范围综述]]所指出的缺口。它还把 [[llm|LLM]] 辅助放在文献最薄弱的地方，即实验课内部而非旁边，并明确区分了负责构建的智能体和负责帮助的智能体。
