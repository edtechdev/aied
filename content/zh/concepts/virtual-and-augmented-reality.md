---
title: 虚拟现实与增强现实
created: "2026-09-13T09:52:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
pedagogy: [embodied-learning, professional-training]
technology: [generative-ai, multimodal, simulation]
ethics: [accessibility]
confidence: high
discipline: [medical education, stem education]
translation_of: concepts/virtual-and-augmented-reality
source_updated: "2026-12-18T06:13:28-05:00"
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
connected_concepts: [simulation, embodied-learning, multimodal, situated-learning, experiential-learning, game-based-learning, professional-training, generative-ai, prompt-engineering, agentic-ai, pedagogical-agent, rag, intelligent-tutoring, visualization, medical-education, accessibility, inclusive-learning, trust-calibration, cognitive-offloading, edtech-platform, arts-and-media-education, ai-avatars-and-synthetic-instructors]
connected_articles: [genai-ar-physics-simulation-prompt-2026, mixed-reality-engineering-learning, medgame-llm-medical-education-gamification, tech-enhanced-tabletop-cybersecurity-education, genai-xr-architectural-design-education-2026, ai-ive-pbl-vocational-design-creativity-2026, luminote-llm-vr-stage-lighting-education-2026, vo-meta-memoria-genai-vr-interior-design-2026, wang-boosting-self-directed-learning-virtual-2026, huang-effects-enhanced-immersive-learning-environments-2026, aluko-application-driven-virtual-reality-improving-2026, zhang-enhanced-virtual-reality-martial-arts-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **虚拟现实与增强现实（VR/AR）** — 学习环境被体验所经由的显示与交互层：VR 是完全合成的空间，AR 与混合现实则是叠加在物理世界之上的数字内容。AI 从两个方向进入这一层。它*创作*这一层，因为 [[generative-ai|生成式 AI]]如今能把一段自然语言描述变成可运行的、基于浏览器的 AR 或 VR 学习工具，不再需要专门的开发者。它也*栖居*于其中，[[agentic-ai|代理]]、[[pedagogical-agent|教学代理]]与 [[rag|检索到的知识]]在沉浸式环境中免手持地引导[[learners|学习者]]。这一模态在屏幕之上所增添的是临场感与 [[embodied-learning|具身性]]；它付出的代价是保真度、硬件，以及身体待在那里的耐受度。

## 值得思考的问题

- 被建模的东西与呈现它的表面之间，界线在哪里？比较一个桌面病人模拟器与一次前往学生无法到访的 VR 实地考察。你预期哪些差异会改变学习，哪些可能只是新鲜感？
- 一项试点发现，学生通过手势比通过滑块更强烈地报告*感受到*波长与振幅——但它测量的是感知而非成绩，29 名学生且无对照组。所报告的"感受"在采纳工具时该占多大分量？
- 如果生成式 AI 让一位没有编程背景的教师在一个下午就搭出一个可用的 AR 模拟，那么验证 [[physics-education|物理]]、判断保真度、决定它是否属于某门课程，会带来哪些新的责任？
- 在一项对 AI 驱动护理模拟的综述中，AI 在结构化沟通上可与人类演员相当，但在触觉与情感复杂的情境上不行。你会如何安排练习顺序，让学习者在一些部分与 AI 演练、在另一些部分与人演练？
- 一项课堂 VR 研究报告动晕极轻微，而针对残障学生的智能 VR 元分析估计值在统计上不显著。在一个项目投资头显之前，你想先测量什么？

## 引言

虚拟与增强现实是一种**模态**，而非一个模型：它是学习环境抵达学习者的那一层。这使它成为一个与 [[simulation|模拟]] 不同的轴，后者才是首先被建模的东西。两者常被混为一谈，因为沉浸式环境是模拟的常见交付载体，但它们独立变化——一个桌面病人模拟器是没有 VR 的模拟，而叠加在真实仪器上的 AR 是没有模拟的 VR。把这两个轴分开对设计很重要：决定让练习变得零风险，与决定让它变得具身，是两个不同的决定，二者带来不同的成本、不同的失效模式与不同的证据。VR/AR 是模拟的**交付层**，也是 [[game-based-learning|游戏化学习]]的近亲；它把 [[embodied-learning|具身]]与 [[situated-learning|情境]]的学习论述付诸实现，并坐落于 [[experiential-learning|经验]]与 [[active-learning|主动学习]]实践之中。

AI 如今从两端塑造这一模态。它**创作**沉浸式内容，因为 [[generative-ai|生成式 AI]]把一段结构化的自然语言提示转化为可运行的 AR 或 VR 制品，瓦解了过去把守生产的专门编程技能。它也**栖居**于环境之中，[[agentic-ai|代理]]、[[pedagogical-agent|教学代理]]与 [[rag|检索到的领域知识]]在其中提供指导——免手持、实时、扎根于学习者戴着头显时无法查阅的来源。

[[shao-ai-vr-flipped-classroom-efl-2026|Shao、Tang 与 Ju（2026）]]测试了一个面向低龄[[language-learning|EFL 学习者]]的 AI-VR 增强翻转课堂，报告英语成绩、[[metacognition|元认知]][[self-regulated-learning|自我调节]]与[[motivation|动机]]上的增益，其中技术素养调节了学习者从沉浸式成分中获得的增益程度。

## 这一模态所增添的

VR/AR 的理由建立在临场感与 [[embodied-learning|具身性]]之上，而非信息传递。一个共享虚拟空间还能把共在性与地理解耦：一个建立在实时同步层上的 VR 课堂，让教师和学生无论身处何地都在同一个房间里、操作同一套 3D 科学材料，最多支持二十名参与者。在一场有 10 名学生的 Meta Quest 3 一小时课程中，它在系统可用性量表上报告了良好的 [[usability-research|可用性]]和极轻微的 [[simulation|模拟]] sickness，而其自身的弱点在于 UI 一致性——设计者还刻意避开了早先那种随参与者加入而帧率下降的点对点架构，这提醒我们临场感受工程所限。更受控的比较对"表面本身买到什么"给出了清醒的认识：一项 24 人参与的工程力学研究发现，混合现实应用与实体工具包都比课堂讲授提升了 [[student-engagement|参与度]]，然而复杂[[visualization|可视化]]在每种条件下对学习者都仍然困难。参与度是可靠的效果；理解则不是。

## 生成式 AI 作为创作层

过去界定谁能构建沉浸式工具的那道门槛已基本倒下。借助一个四要素提示结构——**工具、显示、手部控制、优化**——一位没有编码背景的 [[teacher-role|教师]]或学生就能生成一个基于浏览器、手控的 AR 物理模拟，它以单个 HTML 文件运行，除摄像头外别无所求，随后可以用自然语言描述出了什么问题来精炼它。这个手势来自触屏的熟悉经验：捏合与张开调节的是物理量而非缩放图片，所以垂直张开手指提高振幅，水平张开则拉长波长、并把灯移向光谱的红端。同一结构可以推广：指尖周围在房间中弥散的库仑场、双手作为对置电荷、以及在学习者自己手上画出的磁力右手定则——刻意以**非镜像**渲染，因为镜像会反转正在讲授的那条规则。

这项试点在同样程度上既令人鼓舞又只是初步的。在 29 名二年级医学影像学生的一门辐射物理学导论课中，全部 29 人都同意该手势帮助他们"感受"波长是什么（均值 4.52），振幅控制得分最高（4.59），93% 的人认为在空中控制波形很自然，86% 的人报告比常规学习更投入、更专注。然而，证据是纯感知的、单一班级的、且无对照组——因此诚实的解读是，[[prompt-engineering|提示工程]]已移除了生产门槛，使具身性这一根本问题变得*可检验*，而非已被回答。

## 沉浸式环境内部的 AI

第二个方向是 AI 停止创作、开始在头显内教学的地方，也是 [[rag|检索落地]]变得承重的地方。一个面向高剂量率近距离治疗的代理式沉浸[[professional-training|训练]]平台，构建了治疗室的数字孪生——解剖精确的病人模型、导管、后装机、施源器。数字孪生让学员能够看到施源器相对于危及器官的空间朝向，而无需屏蔽室、活的放射源，或实体盆腔检查的隐私风险。一个扎根于 [[medical-education|临床]]指南的知识感知助手，通过三级语音接口（头显麦克风 → 后端转录与意图分析 → 空间化语音）提供免手持指导，去除了精细操作期间对控制器的依赖。技术上它成功了：50 次蒙特卡洛运行的端到端延迟为 3–5 秒，52 对专家撰写的问答上上下文召回高于 0.93、答案相关性 0.87，且一个医学嵌入模型改善了答案完整性。

它的缺口界定了该模式当前的边界。评估是客观指标加上单一领域专家用户，而非学习者；没有自动化的 [[assessment|评估]] 或 [[adaptive-learning|自适应反馈]]；助手无法超越它所获得的文档，因此机构特定规程与罕见情境在其能力之外。换言之，沉浸式环境内部的教学智能仍然主要是**指导**，而非测量——而同一平台架构，配合把 [[llm|模型推理]]卸载到本地 GPU 后端，正是免手持指导快到可用所依赖的东西。

对那份缺失测量迄今最清晰的尝试，来自一个职业[[design-education|设计工作室]]而非临床场景。在一门 12 周的室内设计课程中，一个配有 LLM 支持助手（渲染为数字人）的 VR 环境（头显加 3D 建模工具）与常规的 [[project-based-learning|项目式]]教学作了比较，助手在每个阶段被赋予不同角色——资源推荐与任务分解、带知识图谱的分层提问、模拟设计效果与缺陷检测，然后是供教师使用的对话日志（[[ai-ive-pbl-vocational-design-creativity-2026|Jin 等（2026）]]）。在 63 份有效回答中，沉浸加代理条件产出了显著更高的设计能力（η²p = .138）与[[creativity|创造能力]]（η²p = .111）、认知（d = 0.90）与行为（d = 0.75）[[student-engagement|参与]]，以及动机（d = 0.74）与满意度（d = 0.69）——而报告的 [[cognitive-load-theory|认知负荷]]*更低*而非更高（d = −0.52），作者归因于助手削减了搜索与跨学科整合的努力。两点限制使这未能定案：观念新颖性与 [[affective-computing|情感]]参与没有变化，且每项结果都是 [[self-report-measures|自陈]]，没有制品评分或头显日志。

与一项可比的[[design-education|设计教育]]部署的对比很有教益。一个使用 [[generative-ai|GenAI]] 加多用户 XR 流水线的建筑工作室发现，使用它的团队设计 [[self-efficacy|自我效能]]信心*下降*，且在盲审小组评分中没有优势。两者的差别与其说在硬件，不如说在编排：职业研究在干预之前就固定了阶段结构、助手在每个阶段的角色以及[[rubrics|评分量规]]，并把生产能力与观念新颖性分开测量。

一个工作室设计案例展示了这种编排的代价。在一门 15 周的室内设计工作室中，[[vo-meta-memoria-genai-vr-interior-design-2026|Vo（2026）]]在课程后半段、用于早期构思的生成式 AI 之后，安排了一个范围明确的 VR 反思室模型；15 名学生中有 11 人提交了 VR 模型，8 个可用，4 个不符合要求。由于 86% 的队列此前未接触过 VR，学生推迟了不熟悉的工作流，并遇到文件传输与材质映射上的摩擦，这使 Vo 提议在未来的修订中设置一个早期低风险检查点。该案例为这一模态的证据补充了采纳与工作量条件：一个范围明确的 VR 交付物可以融入工作室，但前提是先前经验、时机与评估权重支持它。

同一模式的教师向版本更年轻、更脆弱。[[luminote-llm-vr-stage-lighting-education-2026|Liang 等（2026）]]让一位舞台灯光教师对着 VR 场景说出意图，以激光笔作为空间锚点，并让 [[llm|大语言模型（LLM）]] 把它变成教师可审阅的空间标注、可执行的灯光演示与按需的术语解释。在 55 个提示与 531 个生成动作中，助手在表达性、欠明确的目标上最强（245 个视觉效果动作中 212 个被应用，86.5%），在灯具级请求上最弱——28 个被拒绝的动作中有 26 个可追溯到"左侧灯"这类方向性指称被模型解析到了错误的灯具。起约束作用的是对场景空间参照系的落地，而非可执行性。教师把建议当作一个 [[human-in-the-loop-ai|可控的精炼过程]]而非答案：147 个被拒绝或修改的动作中有 127 个（86.4%）随后跟了一个新提示，只有 1 个是手动调整。该研究最值得警惕的结果是表征性的——把专家推理外化的标注，并未与新手所理解的可靠对齐，因此沉浸式 AI 教学既带有上述教学案例的落地问题，也带有第二个问题：教师能力与学习者理解并非同一个目标。

## 证据显示了什么

VR/AR 最强的证据是比较性的且 [[discipline-specific-aied|学科特定]]的。一项对 33 项实验与准实验研究（N = 3,181）的 [[meta-analysis-systematic-review|元分析]]，考察新兴 [[ai-technologies|技术]]在把 [[english-education|英语作为外语]]教学中的应用，发现了小到中等的总体效应（g = 0.38），其中**VR/AR 的效应最大**，效应随教育层级上升，并偏向产出性技能（说、写）而非接受性技能。

反证同样信息丰富。在首项针对 [[special-education|残障学生]]的 AI 干预元分析——29 项研究、239 个效应量、中等总体效应 g = 0.588——中，智能 VR 系统产出 g = 0.528，**统计上不显著**，而计算机软件达到 0.959、[[educational-robotics|机器人]] 0.509。存在发表偏倚，剪补法把总体估计降到 g = 0.269。其中的模式并不是沉浸式失败，而是它的效应小、异质、且对特定干预如何设计与比较敏感。

知识库中最明确的负面结果来自一次工作室部署，而非模态间的比较：在一个 27 名学生的建筑设计工作室中，使用 GenAI 加多用户 XR 流水线的团队，设计 [[self-efficacy|自我效能]]信心的下降（β = −1.675）与结果期望的下降（β = −2.088）都超过按常规课程工作流工作的团队，而其[[speaking-and-presentation|汇报]]的专家小组评分无显著差异（[[genai-xr-architectural-design-education-2026|Xiao 等（2026）]]）。作者将其解释为随阶段变化的互补性以及真实的摩擦——GenAI 用于把试探性想法外化，XR 用于空间与尺度评估——叠加控制、维度保真、共享注意与运动舒适等问题，提醒我们沉浸式工具在增加能力的同时也增加了交互成本。

**文献年轻而分散。** 一项针对 AI 赋能 VR [[stem-education|STEM]] 教育的文献计量图谱在 Dimensions 中检索到 2005 至 2025 年间的 241 篇出版物，但其中 84.6% 出现在 2023–2025 年，增长拐点在 2023 年，而非疫情时期（[[ajimotokan-ai-vr-stem-bibliometric-2026|Ajimotokan 等（2026）]]）。引用表现强劲：127 篇有领域归一化分数的出版物中有 92 篇达到或高于全球平均水平。然而该领域的社会结构相当稀薄，789 位作者中有 774 位只在一篇论文上署名，209 个发表渠道中有 185 个只出现过一次。对需要权衡上述效应研究的读者而言，这一结构就是需要留意的告诫：多数证据都很新，而少有研究团队积累了持续的研究纲领。

**组织变量是课堂实施，而非模态。** 一项对[[higher-ed|高等教育]]中 72 项 AI 增强 AR/VR 研究的系统综述（[[ai-enhanced-ar-vr-learning-higher-ed-review-2026|Gil 与 Santiago，2026]]）发现，效应集中在短期的、自我报告的结果上，体验评价良好，但在若干研究中条件之间没有可测量的差异；准备度体现在任务设计与引导之中，而不是由态度所预测。

## 保真度、临场感与真实性差距

在沉浸式练习被用于人际与程序性技能之处，限制因素不是视觉保真度，而是感受上的真实性。一项对 AI 驱动护理模拟的 [[mixed-methods-research|混合方法]]综述（19 项研究，N = 1,253）发现，AI 对认知知识与情感结果有效，但对复杂精神运动技能不一致，并点出了原因：一个**真实性差距**，涵盖情感共鸣、非言语线索识别，以及触觉与体格[[summative-assessment|检查]]维度。其实际建议是一条**分步模拟连续体**——AI 很适合高度结构化的目标，如基础沟通与病史采集，而高级精神运动与情感复杂的情境应归于真人标准化病人与临床实习。技术不稳定使问题加重：语音识别延迟注入额外的 [[cognitive-load-theory|认知负荷]]与[[anxiety-and-stress|焦虑]]，这使稳定性与延迟成为设计杠杆，而非实施细节。

虚拟化身与数字人是这一层的人类面孔，而[[ai-avatars-and-synthetic-instructors|AI 化身与合成教师]]汇集了真实感未能预测有效性的那些案例：SOPHIE 在相同化身背后、跨不同后端时对沟通的评分完全一致，而 TriKoNet 的学生直接拒绝了照片级写实的人格化形象。

同一逻辑也解释了为何临场感并非自动是好的。动晕、UI 不一致、硬件成本与设备获取的不均衡，决定了谁根本能使用一个沉浸式环境，这正是该模态的 [[equity-in-ai-education|公平]]问题与 [[accessibility|可及性]] 和 [[inclusive-learning|包容性学习]] 相连、而非与之分离的原因。

## 实践启示

教师可以把 AI 驱动的模拟放在序列的早期，用于基础沟通与病史采集等结构化目标，而把真人标准化病人留给触觉与情感复杂的情境。分步连续体之所以存在，是因为随着技能变得更具身体性，真实性差距会扩大。

教学设计师可以在学生接触环境之前，公布阶段计划、助手在每个阶段中的角色以及评分量规。一个部署了能力齐备流水线却没有这套结构的工作室，失去了信心，也没有获得评分上的优势。

教师可以为任何沉浸式试点配上一项可由外部观察者评分的计分任务。一致的感觉裁决是关于这次环节的报告，其中没有任何东西表明学生现在能独立做到什么。

管理者可以在同意购买头显之前要求一项可及性与设备获取审查，同时进行动晕舒适度检查。新颖性与良好的可用性得分并不能决定谁将能够参与。

教师发展者可以把员工时间从构建转向检查，因为一个能运行的模拟只需一个下午，而一个正确的模拟需要审查。用提示创作的员工仍然拥有物理、保真度以及与课程的契合。

## 常见误解

- **“感受到现象就意味着理解它。”** 一项试点发现，学生报告通过手势比通过滑块更强烈地**感受到**波长与振幅，但它**测量的是感知，而非成绩**。所感受到的东西是可供性，而它是否产出了理解是另一个检验。
- **“高可用性得分验证了一件教育 VR 工具。”** 在一场用 Meta Quest 3 进行的**一小时课程、10 名学生**中，该研究报告了**系统可用性量表上的良好可用性与极轻微的模拟不适**。可用性与舒适是前提，二者都不是学习测量。
- **“学生的认同是可供性的证据。”** 在 **29 名二年级医学影像学生**中，全部 29 人都**同意该手势帮助他们“感受”波长是什么（均值 4.52）**。对一个感受的一致同意是关于体验的自我报告，而可供性主张需要一个不依赖学生对自己理解之判断的结果。
