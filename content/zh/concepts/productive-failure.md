---
title: 生产性失败
created: "2026-08-23T08:25:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [cognitive-offloading]
pedagogy: [desirable-difficulties, inquiry-based-learning, learning-theories, metacognition, problem-based-learning, scaffolding]
technology: [generative-ai, learning-analytics]
assessment: [feedback, learning-gains]
confidence: high
translation_of: concepts/productive-failure
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, constructivist, learning-theories, desirable-difficulties, problem-based-learning, case-based-learning, inquiry-based-learning, metacognition, cognitive-offloading, scaffolding, feedback, prior-knowledge, transfer-of-learning, socratic-method, critical-thinking, human-ai-collaboration, hallucination-risk, ai-ed-evaluation, learning-gains, student-engagement]
connected_articles: [kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, rhaimi-productivemath-2025, wang-safety-gap-productive-struggle-2026, lukesova-clue-before-correction-2026, pedagogy-ai-mistakes, bassner-performance-learning-dissociation-ai-programming-2026, shen-ai-skill-formation-2026, cao-one-layer-two-layer-ai-feedback-2026, error-based-instruction-challenge-ai-stem-2026, anke-self-first-ai-music-theory-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **生产性失败（Productive Failure，PF）**——一种扎根于[[constructivist|建构主义理论]]、由 Manu Kapur 发展出的教学方法，它让[[learners|学习者]]接触针对他们**尚未学会**的概念的问题，让他们在获得直接指导*之前*努力生成解法（Kapur, 2008; Kapur & Bielaczyc, 2012）。生产性失败不把失败当作要避免的东西，而把最初的挣扎与错误当作强效催化剂：学习者激活并分化[[prior-knowledge|先备知识]]、暴露[[misconceptions|误解]]，并为从后续指导中更好地学习做好准备——带来更深的理解、更好的保持与增强的[[transfer-of-learning|知识迁移]]。

## 值得思考的问题

- 你可曾因为先在某件事上失败，比被人演示怎么做学到更多？是什么让那次失败"有生产性"，而不只是令人沮丧？
- 本页的核心主张是*顺序*要紧：在指导*之前*努力生成解法会产生更深的学习。你认为在那段挣扎中，大脑里发生了什么，可供后续指导在其上建造？
- 并非所有失败都等值："失误"（mistakes）可能几乎没有诊断价值，而"错误"（errors）揭示真正的误解。区分这两者会如何改变你对一个挣扎中的学习者的回应——或一个 AI 辅导系统应当如何回应？
- "安全差距"（Safety Gap）是学生的 AI 协助表现与其无协助能力之间的偏离。让一个学生*看起来*有能力的帮助，何时实际上掩盖了他们还做不到的事？
- 一个为保全挣扎而保留答案的 AI，可能被感知为不够有用。如果你是学生，你会如何回应一个拒绝给你答案的辅导系统——这种回应会与对你的学习最有利的东西相符吗？
- 在同伴（或 AI）面前怕犯错，会如何关闭本页所描述的那种生产性挣扎？一个允许失败的"安全空间"需要包含什么？

## 引言

生产性失败与其他"从困难中学习"的结构密切相关但彼此有别：[[desirable-difficulties|合意难度]]（Bjork）着眼于在练习中引入合意的挑战；[[problem-based-learning|问题式学习]]与[[inquiry-based-learning|探究式学习]]强调学习者驱动的[[problem-solving|问题解决]]；而从错误中学习（错误纠正学习）强调含错加工与纠正性反馈的价值。生产性失败的独特之处在于其两阶段结构——**指导之前的生成与探索**，然后是**之后的巩固与知识整合**——及其主张：是*顺序*（失败先于指导）产生了学习优势。

## 核心机制

学习者在无认知支持下生成解法，依靠先备知识并产出次优甚至错误的解法。随后他们在巩固阶段把这些尝试与标准解法作比较和对照。这段挣扎：

- **激活并分化先备知识**，使学习者意识到自己的缺口与误解。
- **让学习者为从指导中学习做好准备**——他们知道自己不知道什么，并能把新材料与自己的尝试联系起来。
- **增强知识迁移与持久技能**（[[critical-thinking|批判性思维]]、韧性、沟通），减少对犯错的恐惧，并促进对学习的积极态度。

PF 框架已通过若干相关设计得到扩展，包括**替代性失败（vicarious failure）**、**解法多样性（solution diversity）**与**自适应引导（adaptive guidance）**（Braas et al., 2025; Brand et al., 2025）。案例可以为那次初次尝试提供共享的问题空间，尽管基于案例的证据基础尚未直接检验这一配对（[[case-based-learning|案例式学习]]）。

## 从失误与错误中学习

生产性失败处于一个更宽泛的、以错误为中心的学习理论家族之内，本概念页涵盖这些相关思想：

### 从错误中学习
含错加工能辅助保持与概念转变，尤其在学习者有机会反思并重组其理解时（Kapur, 2008; Schwartz & Martin, 2004）。在 AI 时代，这落实于学习者诊断并纠正自己的错误而非接受直接纠正的系统——例如[[lukesova-clue-before-correction-2026|线索先于纠正]]的任务，其中 AI 给出引导性提示、学习者推断出正确解法，降低[[cognitive-load-theory|认知负荷]]并支持自主修订。对于精细加工式反馈，[[learning-gains|学习增益]]超过仅做核实的反馈所带来的收益（Hattie & Timperley），且反馈的时机很要紧。

**错误本身就是那次受控 AI 辅助编程任务里的课程内容。** [[shen-ai-skill-formation-2026|Shen 与 Tamkin（2026）]]让开发者在一个 GPT-4o 助手的有无条件下学习一个新的 Python 库，无助手组遇到的错误中位数为三次，有助手组为一次（Q1–Q3：2.0–5.0 对 0.0–3.0）。助手消去的正是那些迫使学习者理解协程的库特定错误，例如未被 await 的协程，或把协程对象传到了本该传函数的位置。随后无助手组在一次没有 AI 参与的测验中得分高出 17%，差距在调试上最大、在阅读代码上最小，而把生成的代码重打一遍而不是粘贴，并没有弥补其中任何一点。作者把独立的错误解决读作机制，但他们测量的是关联，而非中介。

### 失误与错误之别
一个有用的区分：**失误**通常是失手或过失（常因粗心或负荷过重），其诊断价值有限，而**错误**反映真正的误解或有缺陷的推理，是更有生产性的学习材料，因为它揭示了一个可被处理的误解。错误分析——识别一个答案*为什么*错——是"从错误中学习"的核心，也是一项关键的[[pedagogy|教学法]]技能（以及[[ai-feedback-quality|AI 反馈]]设计的一个目标）。

### 纠正性反馈的作用
从错误中学习依赖能帮助学习者看清错在哪、为何错的反馈。基于线索与精细加工的反馈（把学习者引向纠正）比直接给出正确答案更有效——这一洞察把[[feedback|反馈]]理论直接与生产性失败设计、以及与[[intelligent-tutoring|AI 辅导系统]]应如何回应学生的错误连在一起。

**线索优先的优势有一个边界：当线索取代了精细加工时，优势便消失。** 在一项针对 302 名学习多媒体原理的美国[[higher-ed|大学生]]的随机比较中，线索优先的设计把答案保留到之后一次失败的尝试。它输给了在首次尝试就给出答案、解释与[[self-regulated-learning|自我调节]]建议的反馈，在 20 分测验中相差 .85 分（SE = .35，p = .044），而两个 AI 组都与教育者撰写的固定反馈持平（[[cao-one-layer-two-layer-ai-feedback-2026|Cao et al. (2026)]]）。落败的一组保留了学习者所需的解释，而线索先于纠正的研究比较的是线索与单纯答案。收益属于精细加工，而不属于保留答案。

## 生产性失败与教育中的 AI

[[research-methods-aied|研究]]中的一个主要主题，是 AI 的有用性与生产性挣扎的保全之间的张力：

- **风险：AI 抹除挣扎。** 过于"有用"、神谕式的 AI 直接提供答案，可以消除图式建构所需的生产性挣扎，造成[[wang-safety-gap-productive-struggle-2026|Wang 与 Shan（2026）]]所称的**安全差距**——学生的 AI 协助表现与其内在的、无协助的能力之间的偏离。这与[[cognitive-offloading|认知卸载]]相关：替代努力的 AI 会侵蚀教育本要建立的那些能力。
- **设计回应：为挣扎搭建脚手架的 AI。** [[kim-ai-productive-failure-adult-2026|Kim 等（2026）]]为支持基于生产性失败的学习的 AI 推导出五条设计原则（[[human-ai-collaboration|人机协作]]、[[usability-research|可用性]]、反思式设计、情感设计、开放知识），强调 AI 应当在提供非指示性支持的同时保全挣扎。[[puech-pedagogical-steering-llm-productive-failure-2025|Puech 等（2025）]]显示[[llm|大语言模型]]辅导系统可以被*引导*遵循生产性失败教学法（保留解法、诱发多次尝试），代价是被感知的有用性下降。CoMeT（Hou et al. 2026）为这一代价定价并定位了中间地带。其渐进升级的辅导系统比"按请求作答"的辅导系统高 0.42 个量表点的挫败感（p < .001），而比"只问问题"的那个低 0.29（p = .011）。在它的会话中检测到苦恼的比例为 8.4%，对比保留答案辅导系统下的 16.0%，且它在 6.1% 的会话中交出了完整答案。一个在明确表示放弃而非在感到沮丧时开启的底线，出自同一设计——没有它，最需要这条要求的学习者会绕过它。
- **保留答案的代价既不是挫败，也不是动机，而只是偏好。** 一项三臂[[rct|RCT]]发现，保留提示的辅导系统在降低挫败感上与无限制的 ChatGPT 相当，且是唯一提升内在动机的臂组，但学生认为给出答案的工具更容易（p = .003）、更有帮助（p = .004）（[[bassner-performance-learning-dissociation-ai-programming-2026|Bassner等人（2026）]]）。
- **AI 作为 PF 设计的工具：** [[rhaimi-productivemath-2025|ProductiveMath]]用[[generative-ai|生成式 AI]]帮助教师创造高质量的 PF 问题——应对"设计生产性失败活动很费力"这一挑战。
- **AI 生成的错误作为挑衅：**[[pedagogy-ai-mistakes|AI 错误的教学法]]刻意把 AI 错误与[[hallucination-risk|幻觉]]用作[[teacher-role|教学]]工具，把错误输出当作认知挑衅，与生产性失败的思路一致。

这使生产性失败成为[[ai-ed-evaluation|评价教育中的 AI]]的一个核心透镜：问题不是 AI 是否有帮助，而是它的帮助方式是否**保全了持久学习赖以建立的那段挣扎**。

**需要研究的错误可以是模型的，而不是学生的。** [[error-based-instruction-challenge-ai-stem-2026|Agastine 与 Badhri Narayanaa（2026）]]让 12 个预先分配的[[physics-education|物理]]课堂中的 480 名学生进行了四次比较 AI 解释的会话：一组使用准确的解释，另一组使用含有植入错误、需要找出并改正的解释。在基线调整之后，错误批判条件在[[ai-literacy|AI 素养]]与概念理解上收获更多；在 459 名学生参加的延迟无 AI 迁移测验上，它保持了约四点五分的课堂层面优势。教学生审计机器的推理，是生产性失败的一种变体，而不要求他们先自己失败。

## 实践启示

- **把工具使用挡在首次尝试之后。** Griffin 与 James 提出在单个[[assessment|评估任务]]内部应用"尝试先于指导"的顺序：学生先凭无辅助的知识起草，然后选择一个工具，再判断要采纳哪些建议，最后确认归属。把草稿变成一个带日期的关卡，使这一顺序成为教师可以检查的东西，而不是一种只能寄望的心态。作者还把范例与标准答案与[[conversational-ai|聊天机器人]]列入同一份清单，主张在学生尝试任务之前发布其中任何一项都会移除起草时的挣扎（[[griffin-silver-platter-productive-struggle-2025|Griffin 与 James，2025]]）。

- **在指导之前为挣扎而设计。** 把学习排序成学生先尝试问题、再巩固——而非传统的先指导。
- **有策略地保留解法。** 用提示、线索与引导性问题（[[socratic-method|苏格拉底式教学法]]）搭建脚手架，让学习者保持认知投入，而不是交出答案。
- **用 AI 搭建脚手架，而非替代。** 选择并配置那些给出非指示性支持、保全生产性挣扎、把错误暴露出来以供[[reflection|反思]]的 AI 工具——而非给答案的工具。这既适用于辅导系统设计（引导大语言模型），也适用于课堂实践。
- **顾及失败的情感一面。**[[affective-computing|情感设计]]、一个供实验的安全空间、以及减少对犯错的恐惧，都是必需的——生产性失败要求学习者愿意挣扎和失败。
- **把错误分析建入学习。** 让学习者诊断他们自己（或 AI 的）答案*为什么*错，使用精细加工／基于线索的反馈，把错误转成学习增益。
- **在教学上区分失误与错误。** 并非所有失败都同等有生产性；要注意错误是否反映了值得处理的误解。

## 与学习增益及其他测量的关联

- **学习增益：** 与传统的"先指导"方法相比，PF 与改善的[[learning-gains|学习]]相关（Kapur, 2008, 2015; Schwartz & Martin, 2004），尤其在迁移与深度理解的测量上。基于线索／精细加工的反馈产生的学习增益显著高于仅做核实的反馈（Hattie & Timperley）。
- **迁移与保持：** PF 的收益在把知识迁移到新问题上最强——一种持久技能的结果，而非短期考试表现。
- **情感与[[motivation|动机性]]结果：** PF 减少对犯错的恐惧、提高[[student-engagement|投入]]，并培养韧性与对学习的积极态度。
- **AI 特有的测量：** 面向 PF 的 AI 研究，依策略保真度（例如[[puech-pedagogical-steering-llm-productive-failure-2025|StratL 的 PF 分数]]、所诱发的解法尝试次数）和教师／学习者感知来评价，与传统学习结果测量并用。

## 与相关概念的关联

生产性失败与[[learning-theories|学习理论]]（建构主义）、[[desirable-difficulties|合意难度]]（珍视学习中的困难）、[[problem-based-learning|问题式学习]]与[[inquiry-based-learning|探究式学习]]（学习者驱动的问题解决）、[[metacognition|元认知]]（对自己尝试的反思）、[[cognitive-offloading|认知卸载]]（AI 抹除挣扎的风险）。它还与[[scaffolding|脚手架]]（保全努力的支持）、[[feedback|反馈]]（精细加工的、纠正性的）、[[prior-knowledge|先备知识]]（激活与分化）、[[transfer-of-learning|迁移]]（持久的结果）以及[[socratic-method|苏格拉底式教学法]]（以提问激发推理）相连。在 AI 时代它是一个核心的评价透镜：AI 的帮助方式是否保全了持久学习赖以建立的那段挣扎？

## 常见误解

- **“保留帮助会挫败学习者并损耗动机。”** 一项三臂[[rct|RCT]]发现，保留提示的辅导者在降低挫败上与不受限的 ChatGPT **相当，在动机上也相当**，代价**只出现在偏好**上。学习者没有那么享受它，也没有因此受损，这意味着偏好数据本来会否决那个奏效的设计。
- **“更多挫败意味着更多学习。”** 渐进升级的辅导者比“按请求作答”的辅导者**高出 0.42 个量表点的挫败感（p < .001），比**最令人挫败的臂低 0.29。生产性的区间是一个中间地带，而不是最大值，因此“合意难度”并不许可无限地把任务变难。
- **“生产性失败意味着教师不应提供帮助。”** 该设计保留的是*答案*，同时提供结构与升级。保留一个提示与保留支持是不同的干预，而这里唯一有证据的是前者。
