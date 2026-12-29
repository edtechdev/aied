---
title: 口语考评
created: "2026-09-23T08:35:38-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_faqs: [redesign-assessment-ai-era, ai-feedback-at-scale, evidence-against-ai-detectors-education]
type: concept
connected_resources: [code-viva]
foundations: [critical-thinking]
pedagogy: [scaffolding, metacognition]
technology: [generative-ai, llm, speech-and-voice-technologies]
assessment: [assessment, assessment-validity, authentic-assessment, automated-assessment, ai-detection, academic-integrity]
ethics: [trust]
audience: [instructors, administrators]
level: [higher ed]
confidence: medium
translation_of: concepts/oral-assessment
source_updated: "2026-12-15T07:57:47-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, assessment, authentic-assessment, assessment-validity, academic-integrity, automated-assessment, ai-detection, speech-and-voice-technologies, multimodal, anxiety-and-stress, feedback, higher-ed, speaking-and-presentation]
connected_articles: [ai-second-language-listening-speaking-assessment-2025, corbin-ai-glasses-wearable-ai-assessment-2026, fenton-oral-exams-ai-authentic-assessment-2025, asynchronous-oral-assessment-2026, ai-supported-oral-assessment-tvet-2026, aivaluate-anxiety-assessment-2026, code-review-genai-cs1, multimodal-embodied-cognition-oral-explanations-2026, socratic-tests-conversational-assessment, tool-invariant-framework-agentic-ai, ai-standardized-patient-scaffolding-medical-2026, pgr-students-genai-uses-qualitative-2026, computing-assessment-genai-workshop-report-2026, assessment-feedback-trilemma-model-2026, onodipe-enhance-not-replace-ai-classroom-2026, deng-certification-consultation-university-teaching-2026, webb-davies-voice-first-written-assessment-2026, challen-conversational-assessment-chat-exams-2026, kilby-dialogue-as-assessment-ai-2026, scaria-evalyaks-instruction-tuning-datasets-lora-2026, samadi-interactive-oral-assessments-scale-2026, sarne-submitted-code-author-explanation-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **[[assessment|口语考评]]** — [[learners|学习者]]必须用口头方式解释、辩护或展示理解的考评，现场或录制皆可：口试、口答考试、答辩、代码评审面试、临床问诊。由于交流是实时的，且问题无须事先知晓，这种形式以一种带回家的[[authentic-assessment|真实性任务]]无法做到的方式，抵抗了用生成文本替代理解的做法。它同时也带有一种独特的[[assessment-validity|效度]]问题：口试在测量知识之外也测量流利度与自信，因此它证明什么，高度取决于设计、谁在提问，以及学习者的言语如何被当作证据。

## 值得思考的问题

- 口试在 AI 时代被推崇，理由是机器不能坐在房间里替你答题。然而论证这一点的语料中并不包含任何口试对笔试的随机试验。在把这一论证当作已定论之前，你需要看到什么？
- 同一批研究报告了[[anxiety-and-stress|焦虑]]降低的两种不同机制：消除[[teacher-role|教师]]的现场观察，以及通过练习熟悉形式。这两种机制指向不同的设计。哪一种适合你的情境，你又会相信哪一种可以推广？
- 纯语音评分可能把言语流利误当作概念理解。如果一个学习者手势做对了却说出错误的词，或者说出正确的词却不理解，你的考评到底在测量什么？
- 本语料中的每一种口试设计都撞上同一堵墙：师资与场地时间。如果约束是一学期 28 个接触小时、15 名学生，诚实的答案是更少的需辩护作业、更大的教学团队，还是另一种形式？

## 引言

口语考评是最古老的考评形式之一，而在上个世纪的大部分时间里也是最不时髦的之一：难以规模化，难以标准化，难以在申诉程序中辩护。[[generative-ai|生成式 AI]] 扭转了它的命运。当一份书面提交可以由模型按需产出，成品所承载的考评价值就崩塌了，注意力转向对人的考评。一个必须当场、实时口头回答陌生问题的学习者，至少是可证明地到场并在思考。

这种扭转如今在研究语料中可见，但并不均衡。有些工作把口试当作对[[academic-integrity|学术诚信]]的政策答案，有些设计[[automated-assessment|自动化]]系统以规模化地交付或评分口头表现，还有些追问言语本身能显示什么、不能显示什么。下文关联的各页面对口试究竟证明了多少意见不一。合起来读，它们支持的是一个比通常为口试所作的主张更窄、更可辩护的说法。

这里讨论的对象是考评形式。教人把话说好——排练、教练、演示设计、辩论——是另一个问题，有它自己的证据，落在[[speaking-and-presentation|口语表达与演示]]页上。两者相遇之处是答辩：口语考评同时也是一场表演，学生带来的焦虑正是排练研究所测量的那种焦虑。

## 现场表现能证明什么

[[fenton-oral-exams-ai-authentic-assessment-2025|Fenton（2025）]]提出了这一论证的最强形式。借助[[authentic-assessment|真实性考评]]的文献，该论文为口试所作的论证建立在其互动性之上：问题可以直到开考那一刻才公布，追问可以即兴提出，而学习者无法为一个没见过的题目排练答案。这一形式也阻挡了死记硬背，因为回忆是通过解释而非复现来检验的。该论文是《Educational Researcher》上的综述与立场文章，不是实证研究，结尾给出的是十三条编号的实施建议，而不是结果改善的证据。

这些建议正是该形式效度被决定之处。Luzyanin 引用结构化口试文献，以支撑四项控制：每名考生从每个难度层级抽到数量相同的题目、强制的时间与题目分配、实时的[[rubrics|评分规则]]打分，以及事先向学生完整说明结构。其目的在于阻止外表、口音或基线[[anxiety-and-stress|焦虑]]移动分数，从而让口试成为一种过程证据工具，而不是人格测验。这些控制是借来的设计，并未提供证据表明结构化口试能对该学科作出更好的判断（[[luzyanin-beyond-burette-practical-assessment-analytical-chemistry-2026|Luzyanin，2026]]）。

诚信主张的诚实版本，比它常被陈述的样子更窄。口试让替代更难隐藏；语料并未显示它们减少了 AI 的使用。在[[code-review-genai-cs1|CS1 口头代码评审研究]]中，每周 15 分钟的访谈承载每次作业 70% 的分数，而粘贴字符数与总字符数之比在三个学期中仍从 61.0% 上升到 68.1%（p < 0.0001），考试成绩只发生了统计上不显著的 2% 变动。90% 的学生说评审激励他们更好地理解自己的代码，65% 的人说评审帮助他们避免过度依赖 AI，但可测量的行为并没有跟上。口试改变了什么能被隐藏，而没有改变学生做了什么。

这一保障的有限版本出现在 Webb-Davies、Ratner 与 Bassett 的考评模型中：只有当评分者无法在受观察的[[critical-thinking|推理]]基线与最终提交物之间重建出可信的关联时，才触发一次口试。作者明确指出这不是一次例行口试：它问的是某个立场如何发展而来，或证据为何被选取，而被确认为属实的解释不受任何处罚。该设计使口语考评稀见到足以规模化，同时承认这项判断本身无法被自动化（[[webb-davies-voice-first-written-assessment-2026|Webb-Davies 等人，2026]]）。

**可答复性让现场表现有了可供评分的东西。** Kilby 的四种善——理由的可见性、对反驳的采纳、在质疑下的修订，以及对一个能够抵抗的案例的应用——把“听起来像是理解了”变成标准，而他有意把可答复性置于雄辩之上（[[kilby-dialogue-as-assessment-ai-2026|Kilby，2026]]）。他并不主张这种形式比它所取代的书面形式偏见更少；他论证的是，在制品不再能做到的地方，它让推理变得可观察。

## 语料实际覆盖的设计空间

语料中的形式在自动化程度与同步性上跨度很大，各自解决问题的不同部分。

**现场、人工、同步。** 由[[aivaluate-anxiety-assessment-2026|一项针对三十五名大学预科学生的口试研究]]所考察的口试是基线：同一位教师、同样的问题，一次面对面交付，一次由 AI 系统中介。博士答辩出现在[[pgr-students-genai-uses-qualitative-2026|一项针对十五名研究生的质性研究]]中，参与者论证应把考评权重向它倾斜，理由是论文更容易伪造，而答辩必须本人到场。作者只部分接受这一推理，因为答辩本身并不天然能抵挡 AI 辅助。

**录制与异步。** [[asynchronous-oral-assessment-2026|异步口试]]用限时、不可重录的摄像头回答取代了房间，准备约三十秒、作答两到三分钟。在报告的试点中，分数超过了面对面选择题测验：期中中位数 92.5 对 70（p < .001），期末中位数 94.2 对 86.4（p = .002），跨格式相关性仅为中等。作者明确把差异归因于形式而非学习，而该设计承载课程总分的 7.5%。

**自动化交付与评分。** [[ai-supported-oral-assessment-tvet-2026|一套在职业汽车与工程课堂上试用的语音系统]]评估了三十三名学习者，其中二十一人认为实时语音任务感觉真实，无人认为书面[[eportfolio|作品集]]比实时口头作答更适合该任务。相同问题在不同学习者之间的词数相差五到八倍，流利度在封闭题上没有带来准确率优势，在相邻的园艺与乳业试验中，初步的智能体评分在 95% 的情况下与人类辅导教师一致。[[socratic-tests-conversational-assessment|一项对话式苏格拉底测验]]采取了相反的设计路线，瞄准概念性提问；其证据是一项九十八名学生的自我报告调查，其中 80.6% 同意 AI 提供了有效的[[scaffolding|脚手架]]，52% 报告压力低于传统考试。两篇论文测量的都是接受度，而非学习。

**AI 作为现场、人工监考口试的后勤脚手架。** 第三种安排保留教师作为考官，用 AI 使配对排练变得可行。在[[onodipe-enhance-not-replace-ai-classroom-2026|Onodipe 等人（2025）的商业统计课程]]中，一对一的 Zoom 现场口试无法在时限内覆盖每一名学生，因此学生在分组室里两两配合，使用一份结构化的 ChatGPT 提示词，覆盖考试可能提出的那类问题，而教师在各个分组之间轮转以探查推理。该论文报告了后勤安排与教师负担的减少，但没有结果比较，因此它是一个待检验的设计，而不是 AI 中介的排练能保住口试所证明之物的证据。它的价值在于针对 Fenton 所指出的排课与接触小时约束，同时既不自动化交付也不自动化评分。

排练形式也属于这份清单：在 AIView 中，31 名计算机专业学生尝试了一场 30 分钟的技术面试，由一个[[agentic-ai|多智能体]]考官读出问题、转录他们的回答，随后按一份评分规则为这次尝试打分。在 14 名有先前面试经验的学生中，练习期间的焦虑低于他们回忆中的面试焦虑（M = 2.26 对 M = 4.10，d = 1.98），而心理努力保持在 2.90，因此这一形式卸下的是威胁，而不是工作量（[[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando（2026）]]）。

**作为辩护而非考试的口头证据。** [[tool-invariant-framework-agentic-ai|一套工具无关的考评框架]]把无 AI 的课堂小测与对剥离注释的 AI 辅助作品的十分钟口头辩护配对，按代码理解、方法理解、术语、解释与验证评分，且无论总分如何，验证为必需项。该设计是论证出来的，而非验证过的；论文自己为十五名学生算出的账是每次作业 2.5 个接触小时，十一场需辩护作业合计约每学期 28 个接触小时。

**全队都必须能作答的辩护。** 在一门 96 小时的软件开发管理课程中，结课口试覆盖生命周期、架构决策、风险管理与产品演进，任何成员都可能被问到任何部分，尽管每人只陈述其中一部分。这条规则在学期开始时宣布，而作者的论证是：宣布本身就在起作用——当任一成员都可能要同时为两者作答时，团队无法把架构交给一名成员、把部署交给另一名成员。归属因而成为设计的条件，而不是辩护恰好揭示出的东西（[[fontela-schenone-ai-tools-software-development-management-2026|Fontela 与 Schenone，2026]]）。

**抽样探查，而非全覆盖。** Deng（2026）提议从学生自己提交的作品中随机抽取一份进行面对面考查，并附加四项可信度条件：不止一名探查者、可录制与可审计的场次、一条申诉路径，以及一位不是认证者的顾问（[[deng-certification-consultation-university-teaching-2026|Deng，2026]]）。该设计是论证出来的而非检验过的，但它通过抽样而非考查全部来绕过接触小时这堵墙。

互动形式决定了一项 AI 中介的口语任务能证明什么。Duolingo English Test 的对话任务在试点中有 713 个，要求的是选择答案而非反应式交谈，评审者认为这使任务的认知要求与该测验声称测量的构念错位（[[ai-second-language-listening-speaking-assessment-2025|Goh & Aryadoust（2025）]]）。

使口试变得稀少的准备成本并非固定不变。一项设计科学研究为每名学生从该学生自己的提交物中生成十个问题，按布鲁姆层级排序，并在交付前由授课教师审阅，其基线是 83 条记录与一项 15 名学生的试点（[[islam-personalized-viva-questions-blooms-taxonomy-2026|Islam 等人（2026）]]）。试点展示的是可行性：问题在使用前经教师编辑，而研究报告并未对其质量做任何独立评定，因此起草成本下降，考评质量仍未经检验。

## 焦虑、偏见，以及这一形式让谁处于不利

口试既以包容为由被推崇（口头答案比书面答案更难购买），又以同样的理由被反对。[[fenton-oral-exams-ai-authentic-assessment-2025|Fenton]]直接列出了这些挑战：排课负担、焦虑，以及沿性别、族裔、语言和作答速度的偏见，外加非匿名评分的影响。与之相对，该论文引用的证据表明，口试可以与笔试一样[[inclusive-learning|包容]]，包括对诵读困难学生而言；而且大多数被报告的焦虑由不熟悉而非形式本身驱动——一项被引研究中的学生在后来的口试中焦虑更低。

Washbourn 论证说，不熟悉这一解释弄错了所涉焦虑的类型。考试焦虑关乎时间压力下的提取，并会随练习与可预期的条件而缓解；而现场辩护的[[anxiety-and-stress|焦虑]]是社会性与评价性的——被观看、当场被追问、无法排练确切的措辞。由于它跟随的是感知到的后果，而不是分数占比，一场只占模块成绩不大份额的口试仍可能读起来像一场试镜，而熟悉程度对此无能为力。对于有焦虑障碍、[[neurodiversity|自闭症]]或其他额外学习需求的学生，她论证说这一形式增加了一道练习无法移除的障碍，而有些人会因此申请替代方案，从而放弃了这场重新设计本意要带来的可迁移技能发展（[[washbourn-avoiding-ai-authentic-assessment-anxiety-2026|Washbourn，2026]]）。

在焦虑真正下降的地方，原因很要紧。在 AI 中介的口试中，[[self-report-measures|自我报告]]的平静度显著高于面对面版本（均值 6.50 对 5.86，t(34) = −1.97，p = .028），[[usability-research|可用性]]评分良好。但面对面条件在帮助学生理解自己的作品上得分显著更高（p = .004）。消除教师的现场观察让学生更平静，也——按他们自己的报告——让他们更少受到启发。

什么算作口头证据，也比看起来更窄。[[multimodal-embodied-cognition-oral-explanations-2026|一项关于口试解释中具身证据的研究]]论证，只给言语评分把言语流利误当作概念知识，并使有语言相关困难的学习者处于不利，因为手势承载了文字稿会丢失的理解。它的演示规模很小：两名工科学生解释统计概念，高置信度的手势集中在特定的想法上，方形与箱形形式约占 54% 到 61%，而手势与言语之间更紧的协调伴随着更连贯的解释。

## 评分、效度与规模问题

三项发现不利于把口试分数读作[[learning-gains|学习增益]]。[[asynchronous-oral-assessment-2026|异步形式研究]]否认其分数优势代表学习增益，并报告教师与模型重新评分的一致性在期中为 ICC 0.73、期末为 0.60，这限定了机器评分能被信任的程度。在[[ai-standardized-patient-scaffolding-medical-2026|一项针对一百名三年级医学生的随机试验]]中，把标准化病人系统与渐进披露的病例材料相比较，期末考试成绩上升（71.8 对 55.6 百分比，Hedges' g = −0.81），OSCE 沟通评分上升（五分量表上的 3.53 对 2.64），而二元诊断准确率在统计上完全相同（84 对 86 百分比，P = 1.000）。只读准确率的人会认为干预无效；只读沟通的人会认为它具有变革性。

决定性约束是师资与硬件，而不是[[pedagogy|教学法]]，语料在算术上异常坦率：十五名学生每学期 28 个接触小时，CS1 设计中一百多人的班级配十一名助教，离线职业部署中一台笔记本供十二名学习者同时使用。这批研究中任何地方都不存在口试对笔试的[[rct|随机试验]]，而每一项测量差异的研究都是无对照组的单机构设计。口试作为对 AI 辅助替代的回应有充分支持，作为学习的改善则支持薄弱。

没有哪种形式在这种权衡中占据固定位置：口语考评的可观察性是一种设计选择，它的可行性代价是项目去分摊而非被动承受的：可行性是一项教育优先事项，而不是侵蚀良好实践的那种约束（[[assessment-feedback-trilemma-model-2026|Pedlow 等人（2026）]]）。

口试的诚信理由也是有时间限制的：[[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin 等人（2026）]] 主张，AI 眼镜与耳机可以在现场口试中传递隐蔽的实时提示，因为可穿戴 AI 不会产生目光转移或可探测的信号，所以互动式口试不再是免疫的。

- **规模上限是设计约束。** 在一场有 73 名[[cs-education|计算机]]教育者参加的研讨会上，口头与互动式考评被报告为可获得的、关于个体理解的最强证据，也是最不可规模化的补救办法；参与者描述的缓解手段是分散与抽样——共享助教池、权重低于[[summative-assessment|期末考试]]的[[peer-assessment|同伴互评]]，以及点名轮换的学生子集（[[computing-assessment-genai-workshop-report-2026|Akbar 等人（2026）]]）。
- **当访谈者提供脚手架时，机器评分变得宽松。** [[challen-conversational-assessment-chat-exams-2026|Challen 与 Zilles（2026）]]把对[[rubrics|量规]]无知的访谈者与一个隐藏的评估者分开；对 40 次作答的盲式重评一致率为 35%，且只两次给出最高等级，而已部署的评估者给出了 20 次。
- 时机属于设计，而不只是形式。在一项单组、十五周的基础学年研究中，54 名处于 CEFR A2 至 B1 的学生每周进行辩论，并在第 1 周、第 4 周和学期末按一份四点的口语论证[[rubrics|评分规则]]评分。两名评分者按 Cohen's kappa 0.82 分别对四个维度评分，各 162 次观察，而各维度的走向出现分化：主张清晰度从 2.10 升至 2.78，证据使用始终未离开 2.14 至 2.20 的区间，逻辑组织则从 2.32 降至 2.05。只举行一次的口试，采样到的只是学期中那个时点恰好正在变化的那些维度（[[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed 等人，2026]]）。

## 对实践的启示

- **授课教师。** 在挑选形式之前，先决定这场口试要认证什么。一项要求学生选择答案的任务测量的是再认，而非反应式交谈，形式应当从构念推导出来，而不是反过来。
- **课程协调人。** 在承诺这一形式之前，先核算师资成本。十五名学生每学期 28 个接触小时，正是让口试保持稀少的算术；真正有用的 AI 用法是削减这一成本的那些——从每名学生自己的提交物生成问题交由讲师审阅——而不是做判断的那些。
- **考官。** 抽样时遵循四项可信度条件：不止一名探查者、可录制与可审计的场次、一条申诉路径，以及一位未参与咨询的认证者。从学生自己的作品中抽样是站得住脚的；全覆盖则不可负担。
- **项目负责人。** 把口试分数当作一个校标问题来处理。教师与模型之间在期中 ICC 0.73、期末 0.60 的一致性，不是一个可以在不做核查的情况下跨班级比较的量表。
- **教师发展工作者。** 与其安抚，不如排练这一形式。辩护所产生的焦虑是社会性与评价性的，因此可预期的条件与多次练习尝试，比一句「这场考试利害不大」的泛泛提醒更有用。

## 证据稀薄之处

这里的几乎每一种设计都是单门课程的试点，样本自选，而各形式不仅在技术上不同，在利害程度上也不同，这就把形式与后果混在了一起。没有任何研究追踪学生走出课程之后，看口试是否改变了他们日后能做的事，也没有任何研究在同一批学生身上用同一构念检验两种形式。偏见是被编目而非被测量的：沿性别、族裔、语言背景与残障的挑战是从实践中命名的，本批研究中没有任何一项报告其中任何一项的效应量。确实存在的信度数字来自一项异步试点与一项职业试验，两者都没有报告跨任务、跨评分者与跨场次的概化研究，而那正是用于认证的分数所需要的设计。

## 常见误解

- **"口试无法规模化。"** 在[[code-review-genai-cs1|CS1 口头代码评审研究]]中，**每周 15 分钟的访谈承载了每次作业 70% 的分数**，而粘贴字符数与总字符数之比仍然提供了信息。代价是真实的，而该设计在课程规模上是可以实施的。
- **"口试比笔试更宽松。"** 在报告的试点中，分数**超过了面对面选择题测验：期中中位数 92.5 对 70（p < .001），期末中位数 94.2 对 86.4（p = .002）**。口试并不是那个宽松的选项。
- **"模拟的会面与渐进披露病例等价。"** 在[[ai-standardized-patient-scaffolding-medical-2026|一项针对一百名三年级医学生的随机试验]]中，标准化病人系统被**与渐进披露的病例材料相比较**，这是对等价性的直接检验，而不是对它的假定。
