---
title: 评分量规
created: "2026-11-22T11:02:33-05:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
connected_faqs: [evidence-against-ai-detectors-education]
foundations: [critical-thinking]
pedagogy: [metacognition, self-regulated-learning, scaffolding]
technology: [generative-ai, human-in-the-loop-ai, prompt-engineering]
assessment: [assessment, assessment-validity, authentic-assessment, automated-assessment, automated-essay-scoring, ai-feedback-quality, formative-assessment, peer-assessment, self-assessment, summative-assessment, academic-integrity]
ethics: [equity-in-ai-education]
level: [higher ed]
confidence: high
connected_concepts: [assessment, assessment-validity, authentic-assessment, automated-assessment, automated-essay-scoring, ai-feedback-quality, formative-assessment, summative-assessment, peer-assessment, self-assessment, evaluative-judgment, feedback, feedback-literacy, process-oriented-assessment, educational-measurement, human-in-the-loop-ai, prompt-engineering, scaffolding, academic-integrity, equity-in-ai-education, cognitive-offloading, curriculum-design, metacognition, teacher-ai-competency, ai-literacy]
connected_articles: [rubrics-genai-process-based-assessment-2026, zhao-ai-supported-grading-rubric-refinement-2026, deepshikha-ai-grading-rubric-prompt-engineering-2026, harmogen-ai-assessment-rubric-generation, human-ai-collaboration-design-education-rubric-2026, rubric-aware-grading-rec-cbm, cotal-formative-assessment-scoring-2026, olvet-genai-scoring-open-ended-medical-2026, pecuchova-automated-grading-open-ended-genai-2026, corbin-essay-time-genai-2026, ai-generated-feedback-higher-ed, yasar-llms-iterative-pedagogical-design-2026, zhang-teachers-judge-creativity-genai-2026, jukiewicz-chatgpt-teacher-assessment-feedback-2026, walton-bearman-assessment-judgment-2025, auto-marking-short-answer-science-2026, lasekan-making-learning-visible-genai-assessment-2026, sharma-judgment-visible-genai-assessment-2026, usher-faraon-who-grades-best-2026, nerantzi-traffic-light-assessment-genai-2026, mccorkle-aligned-genai-course-policy-2025, estaphan-ai-aware-rubric-transition-2026, vo-meta-memoria-genai-vr-interior-design-2026, nabelkova-criterion-assessment-reading-literacy-2026, cherner-introducing-edu-genai-rubric-theory-2026, castanares-decision-models-short-answer-grading-2026, abdul-fattah-fine-tuning-open-weight-short-answer-grading-2026]
contributors: [editor]
translation_of: concepts/rubrics
source_updated: "2026-12-18T06:13:28-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **评分量规（rubrics）** — 一套明确陈述的标准与表现描述语，它把"对一份作品作出判断"与"对这份作品作出可辩护的解读"区别开来。分析式量规对各个维度分别独立打分，整体式量规则对照总体印象来阅读一份作品。两者都带有档位描述语，把评分者的直觉转化为学生可以用在自己草稿上的东西。评分量规处在[[assessment|评估设计]]与[[evaluative-judgment|评价性判断]]之间：它们既是教学工具，也是测量工具；而自从[[generative-ai|生成式 AI]]让流畅的产出变得廉价，它们所回答的问题已从*产出了什么*转向*学生贡献了什么*。

## 值得思考的问题

- 如果学生能够按需产出一份顶档作品，你的量规里还有哪些格子测量的是学生，而不是模型？
- 分析式量规更易于校准，也更易于交给模型处理；整体式量规更快，也更接近专家读者实际的判断方式。你所处的情境需要哪一种，各自的代价又是什么？
- 谁来撰写量规——[[teacher-role|教师]]、班级，还是模型？每一种选择会如何影响学生与标准之间的关系？
- 如果量规在学生动笔之前就交到他们手里，它是在为思考提供脚手架，还是在教他们顺从？什么能告诉你正在发生的是哪一种？
- AI 能依据量规可靠地评分，却说不清为什么。在这样一份产出被算作成绩之前，你的机构要求什么？

## 引言

量规通常被描述为一张表：一个轴上是标准，另一个轴上是表现档位，每个格子里放一条描述语。那张表是可见的部分。在它下面坐着一个主张——一件作品中值得奖励的品质可以事先被命名，这些品质可以彼此区分，而学过描述语的读者会以大致相同的方式阅读同一份作品。[[walton-bearman-assessment-judgment-2025|Walton 与 Bearman（2025）]]把这个主张当作[[evaluative-judgment|评价性判断]]的核心：一种对照本身仍有争议的标准来权衡质量的能力，它通过反复接触真实作品、而非通过阅读标准而发展。

有两种设计占主导。**分析式**量规把各维度分开——论证、证据、方法、呈现——并让每一维在各自的量表上打分，这使分歧可见、可诊断。**整体式**量规把作品当作一个整体来读，给出一个档位，它更快，也常常更接近专家形成第一印象的方式，但它可能掩盖一处决定性的弱点。这一选择不是门面功夫：它决定了学生能从结果中学到什么，以及可以要求模型用它做什么。

量规一直在承担双重职责。它是测量工具，是[[assessment-validity|评估效度]]所依赖的[[educational-measurement|测量]]机制的一部分；它也是教学工具，是学生在写作前后都会阅读的制品。第二重角色正是近期许多研究的所在。[[mccorkle-aligned-genai-course-policy-2025|McCorkle（2025）]]把一份对齐的、公开的量规视为课程政策的一部分，学生可以对其作出推理；而[[nerantzi-traffic-light-assessment-genai-2026|Nerantzi 的交通灯方案]]把标准变成学生在提交前自检的清单。

## 生成式 AI 为何动摇了产品量规

产品量规默默假定的前提是：制品携带了制作者本人的证据。[[rubrics-genai-process-based-assessment-2026|Oviedo 与 Díaz（2026）]]论证，[[generative-ai|生成式 AI]]恰恰打破了这一前提：因为模型可以独自产出一份流畅、结构良好的结果，附着于结果之上的分数不再能区分学生的能力与模型的贡献。他们的回应是把评估对象从产品转向过程，重新解读 Biggs 的 3P 模型，使过程阶段——此前被测量得最少的部分——成为量规必须捕捉的首要对象。由此得出三个维度：人的能动性与批判性监督，与[[prompt-engineering|提示工程]]相联系的对话式[[scaffolding|脚手架]]，以及扎根于[[academic-integrity|诚信]]与透明性的认知主权。

[[guo-sophistication-without-clarity-genai-delegation-2026|Guo 及其同事（2026）]]把这种损失定位在单一标准上：在两个学期里，他们学生的写作可读性提高了 14.9 个 Flesch 点，且全程不涉及 AI；而对同一批提示所做的长度匹配的零样本模型回应，得分比学生文本低 22.9 点。因此，一个奖励词汇精细的量规格子，等于为未经编辑的委托免费提供的东西付费，并惩罚课程一直在培养的清晰性——这使该标准成为一个委托开关，而不是质量信号。

一个设计案例展示了，即便课程意图进行迭代，以产品为权重的量规如何让探索变成可选。在一门为期 15 周的室内设计工作室课程中，[[vo-meta-memoria-genai-vr-interior-design-2026|Vo（2026）]]把与 GenAI 相关的标准设为第一项项目成绩的 64%、与 VR 相关的标准设为第二项项目成绩的 59%，但两者都没有奖励这些标准之内的迭代质量。学生可以重复使用一种提示方法，把要求的迭代当作勾选项；Vo 把量规认定为主要的限制，并提出明确的基准，把基础执行与实质性探索区分开来。该案例从另一个方向支持了过程对产品的论证：量规不奖励的东西，即使工具在场，也会从学生的努力中消失。

量规的权重落在哪里，决定了模型能廉价地挣到多少，因此权重是一种诚信属性，而不是中性的量表。High 的电影研究课程重新设计挪动了它们：被弃用的论文量规把摘要的权重设为 20%、讨论设为 25%，而替代方案把 10% 给标题、25% 给梗概、15% 给海报。它还把标题、梗概与海报的[[creativity|新颖性]]列为一项标准，其职责是把高于平均的作品与平均作品区分开，而不是奖励质量——这使该标准成为档位之间的区分器，而不是质量信号（[[david-high-film-studies-assessment-genai-2026|High，2026]]）。

这一论证在研究中被反复提出，只是各有变化。[[human-ai-collaboration-design-education-rubric-2026|Merit Report]] 用第四项能力——AI 验证知识（AI-Validation Knowledge）——扩展了 [[tpack|TPACK]]，理由是过程导向的量规的好坏，取决于教师判断概率性产出的能力。[[lasekan-making-learning-visible-genai-assessment-2026|Lasekan（2026）]]与[[sharma-judgment-visible-genai-assessment-2026|Sharma（2026）]]都把判断的可见性当作设计问题：量规必须让推理的痕迹可读，而不只是让最终主张可读。共同的线索是：量规不再只是评分的辅助工具，而是对"什么算作学生自己的工作"的明确规定。

## 为 AI 可见的作品设计量规

有三种设计动作反复出现。第一种是评估互动，而非制品。Oviedo 与 Díaz 的过程维度、Merit Report 的协作标准，以及 [[nerantzi-traffic-light-assessment-genai-2026|Nerantzi]] 的交通灯档位，描述的都是学生用工具做了什么——提示、修改、核验——而不是文件看起来怎样。第二种是把标准写得足够明确，使其可被质疑。[[zhang-teachers-judge-creativity-genai-2026|Zhang 及其同事（2026）]]调查了中国与美国的 654 名教师，发现产品层面的创造力标准会产生误导，除非它们与关于学生贡献了什么的过程证据配对；并且，为某一人群的权重调校过的量规，未必能迁移到另一人群——这是对"把量规当作与情境无关之物"的警告。第三种是让学生参与标准的制定，这把量规与[[self-assessment|自我评估]]、[[feedback-literacy|反馈素养]]和[[metacognition|元认知]]连接起来。

其中一部分设计工作如今用模型来完成。[[harmogen-ai-assessment-rubric-generation|HARMOGEN-R]] 用具备推理增强的模型生成候选量规，并在 308 份开放式编程作答上与人类基线做比较。[[deepshikha-ai-grading-rubric-prompt-engineering-2026|Deepshikha 与 Singh（2026）]]重新评阅了 40 份研究生[[engineering-education|工程]]实验报告，发现修订后的量规加上一个零假设提示，使一致性显著提升。该提示量化了错误层级，并移除了隐式推断与补偿性部分给分，这把杠杆放在标准的措辞上，而非模型的能力上。实际的意涵是：量规撰写已成为一项[[prompt-engineering|提示工程]]任务——量规是模型读取的规格说明，含糊的格子产出含糊的评分。

一项针对转向 AI 感知的分析式量规的教育者的[[qualitative-research|质性研究]]，报告称当标准点明过程、参与与[[ethics|合乎伦理的]] AI 使用时，此类评分更具可辩护性，而隐蔽的 AI 使用仍然无法被察觉（[[estaphan-ai-aware-rubric-transition-2026|Estaphan 等（2026）]]）。

过程标准也可能完全收不到信号。在一份应用于 21 份提交提示的 CREATE 量规上，[[prompt-engineering|修补]]标准的平均分为 1.00，21 份全部被评为起步档，而"评价"标准则未获评分；学生只被要求在"方便时"测试自己的提示，因此这项作业从未要求提交该标准本应检测的第二版草稿。一位作者评阅了这些工作表，评分者间信度从未被检验，这使这个地板效应成为任务与工具的属性，而不是学生的属性（[[archambault-chatgpt-workshop-ai-literacy-2025|Archambault 等，2025]]）。

## 评分量规与自动评分

一旦量规变得机器可读，它就成了模型与成绩之间的接口。[[zhao-ai-supported-grading-rubric-refinement-2026|Zhao 及其同事（2026）]]在两门计算机课程中试运行了一条 [[llm|LLM]] 评分流水线，它对每个量规条目所做的"有/无"二元判断与人类评分者相同，并检索至多五份此前人工评分的提交作为少样本示例。AI 与人类的一致性达到 89%–100%，而这些分歧成了精修量规的工具，而不是不信任模型的理由。[[rubric-aware-grading-rec-cbm|REC-CBM]] 把量规变成模型的内部表征，于是分数背后的推理可以被检视——这是对一个反对意见的回答：一个准确的黑箱评分器无法使用，因为教师无法核验它。

这一文献中的信度数字都是有条件的，而条件就是量规。[[olvet-genai-scoring-open-ended-medical-2026|Olvet 及其同事（2026）]]在两所医学院做了三轮量规工程，在四个问题中的三个上达到最高 0.94 的加权 kappa，而唯一一个整体式条目仍停留在中等一致性——这一结果恰好对应分析式与整体式的区分。[[pecuchova-automated-grading-open-ended-genai-2026|Pecuchova、Benko 与 Drlik（2025）]]在 1,885 份开放式软件工程作答上基准测试了十一个模型，发现只有最强的模型达到近乎完全一致，而基于参考答案的模型会惩罚正确但路径不同的答案。[[auto-marking-short-answer-science-2026|Morley 及其同事（2026）]]发现，量规感知、思维链与领域增强的模型在简答题自动评分中表现最好，同时警告不要无中介地用于高利害场景。在这些研究中，模式是一致的：起校准作用的是量规，而不是模型——这正是[[human-in-the-loop-ai|人工监督]]持续作为一项设计要求、而非临时保障出现的原因。[[jukiewicz-chatgpt-teacher-assessment-feedback-2026|Jukiewicz 及其同事（2026）]]从评分一侧得出同一结论：模型在封闭式与简答题作业上与人类评分者相当，但在复杂、开放式、主观的任务上并不如此。[[ai-generated-feedback-higher-ed|Grion 及其同事（2026）]]发现，给 LLM 一份共同建构的量规和一个范例，其反馈不劣于专家反馈，而起校准作用的正是量规。

[[yasar-llms-iterative-pedagogical-design-2026|迭代式的量规共同精修]]配合 GPT-4，把 80 份设计海报上的 LLM 与人类一致性从 54.75% 提高到 81.25%，从而把量规当作教学意图与机器推断之间可修订的界面，而非固定的工具。

量规自身的粒度设定了上限：在 39,500 篇作文与 144 份量规中，完全一致率在两档量规上为 89%，在五档量规上降到 46%，而在模型有把握之处回升到 83%（[[kainth-classification-vs-generative-ai-grading-2026|Kainth，2026]]）。因此，细粒度量规是模型能够精确评分的边界，多出来的档位买到的是人类评分者可用的区分度，而不是机器可复现的一致性。

评分者之间的一致性证明的是量规的可用性，而不是它与被替代工具之间的等价性。在一场 EAP 标准化会议上，五位讲师用一份由 ChatGPT 起草、并经其团队[[human-in-the-loop-ai|改写]]的量规评阅同样的五份脚本，报告的组内相关系数为 0.935；这些脚本经过挑选以覆盖整个分数区间，而没有一位讲师使用该模块原本会设定的量规。草稿本身的缺陷在于档位量表按数量而非质量来划分，因此一份把两个观点发展得充分的脚本，得分与一份把六个观点发展得单薄的脚本相同——一致性所测量的是那次修改，而不是模型（[[wang-wang-ai-generated-rubrics-eap-assessments-2026|Wang 与 Wang，2026]]）。

分析式结构并不是信度的保证。在一项对二十篇[[undergraduate-education|本科]]工程论文的五维比较中，两名受过训练的评分者依据同一份量规与校准，在[[critical-thinking|批判性思维]]上的一致性为 0.471，在[[information-and-media-literacy|信息素养]]上为 0.706，而合并的组内相关系数读数为 0.784——总体一致性良好，却依托于一个低于作者自身阈值的维度。评分者无法共享的那个维度，承载了论文当作一项发现来对待的队列差异。把量规拆成多个维度，换来的是诊断，付出的是可比性，因此格子层面的系数应当与格子层面的分数并列，作为[[assessment-validity|效度证据]]（[[pang-transferable-skills-academic-integrity-genai-2025|Pang 等，2025]]）。

## 范例、锚定样卷与校准

单靠描述语很少能裁定一份处于边界上的作品；一个完整的示例通常可以。范例——每个档位上的真实学生作品，加上支持该档位的解读——是量规的配套工具，其用法有三种。作为校准制品，它们让评分者针对同一批制品争论质量，而不是针对自己对标准的记忆，这正是[[corbin-essay-time-genai-2026|Corbin 及其同事]]为作文评估所建议的做法：开展以范例为依据的评分校准，让教职员一起判断真实作品，然后让学生用同一批范例做同样的事。作为脚手架，它们向学生展示一项任务可以采取的合法形式范围，[[corbin-essay-time-genai-2026|Corbin]] 把这与撤除那份教人顺从的标准清单配对。而作为模型输入，它们就是[[zhao-ai-supported-grading-rubric-refinement-2026|Zhao]]所检索、并由[[cotal-formative-assessment-scoring-2026|CoTAL]]与教育者一起迭代的少样本示例。[[usher-faraon-who-grades-best-2026|Usher 与 Faraon（2026）]]用跨评分者（包括模型）的比较，来揭示量规留下了什么未定。范例不是标准的替代品；它们是标准赖以被阅读的材料。

## 实践意涵

评价设计者可以把标准移到互动上，评分学生提示、修订并验证了什么，而不只是他们提交的成品。

教师可以审计那些模型能廉价提供的标准的权重，例如华丽词汇，因为这些格子奖励的是委派，而不是课程要培养的质量。

评价设计者可以要求任务产出某项标准所指名的过程证据，因为当作业从未要求修订时，一项关于修订的标准无法区分。

教师可以先用示例对员工、再用示例对学生做规范校准，让标准是在共享作品而非个人对标准的记忆上被解读。

教师发展者可以培训员工依据评分者之间的分歧来改进量规，而不是当模型的分数出现分歧时把量规视为固定不变。

研究者可以在每个维度的分数旁报告格子层面的一致度，因为一个很强的合并系数可能掩盖评分者并不共享的某个维度。

## 常见误解

- **量规使评分变得客观。** 它使标准明确、使分歧可见，这是另一回事。[[walton-bearman-assessment-judgment-2025|Walton 与 Bearman]]把判断视为一种仍需发展的能力，而[[zhang-teachers-judge-creativity-genai-2026|Zhang 及其同事]]显示标准在不同人群之间迁移得很糟。
- **格子越多，量规越好。** 一份维度多、档位多的量规，可能比一份小的量规更难应用、也更难保持一致，而且它给学生的是更多要顺从的东西，而不是更多要思考的东西。
- **量规可以原封不动地交给模型。** 这里每一项[[automated-assessment|自动评分]]研究要么改写了量规，要么针对分歧精修了它；[[deepshikha-ai-grading-rubric-prompt-engineering-2026|Deepshikha 与 Singh]]把增益归因于标准的措辞。
- **量规只用于总结性评分。** 它们也被用于形成性用途——作为自检（[[nerantzi-traffic-light-assessment-genai-2026|Nerantzi]]）、作为课程政策（[[mccorkle-aligned-genai-course-policy-2025|McCorkle]]），以及作为让[[feedback|反馈]]变得可读的方式。
- **AI 可见的作品需要一种全新的量规。** 反复出现的动作要更窄：保留标准，把对象从产品移到过程，并加入过程证据。
