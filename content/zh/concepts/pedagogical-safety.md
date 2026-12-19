---
title: "教学安全性与心理安全感"
created: "2026-08-09T10:44:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_faqs: [designing-educational-ai-software, equity-ethics-pedagogical-safety-research, developing-ai-tutor, ai-guidance-children-under-13, training-ai-tutors-to-guide-rather-than-answer, checking-whether-educational-ai-works, choosing-and-testing-educational-ai-models]
type: concept
foundations: [cognitive-offloading]
technology: [llm, rag]
ethics: [ethics, hallucination-risk]
level: [k 12]
confidence: high
institutions: [governance, regulation]
translation_of: concepts/pedagogical-safety
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "本页是英文页面的机器翻译，尚未经母语者审校。"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-19"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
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
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [academic-integrity, guardrails, hallucination-risk, rag, k-12, ethics, regulation, governance, llm, cognitive-offloading, llm-training-and-fine-tuning, intelligent-tutoring, bias-mitigation, reinforcement-learning, privacy, equity-in-ai-education, trust, scaffolding, misconceptions, ai-sycophancy, simulating-students, self-regulated-learning, simulation, ai-misuse-learning-harm, human-in-the-loop-ai]
connected_articles: [alvarez-rubio-pedagogy-first-conversational-ai-simulation-2026, jin-emergent-learner-agency-implicit-hai-2026, theelen-classroom-simulations-four-layer-framework-2026, empowerment-ai-assisted-deep-revision-efl-writing-2026, tischkau-ai-simulated-patient-formats-2026, reichert-human-centered-llm-chatbot-design-teachers-2026, ssail-safe-sound-ai-learning-2026, eduzone-llm-safety-k12, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, paternalistic-filter-llm-history-education, llm-unlearning-math-privacy, llm-children-reading-story-generation, llm-student-simulation-misconception-faithfulness, ai-tutor-authoring-promptdecipher, pedagogical-safety-rl, singh-eduqwen-pedagogical-rl-2026, tact-pedagogically-adaptive-esl-tutoring, eduframetrap-llm-sycophancy-educational-safety, favero-critical-ai-tutors-empower-enslave-2025, sec-ai-literacy-narrative-review-2026, jia-castle-student-tailored-safety-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **[[pedagogy|教学性]]安全**——一条设计原则：[[ai-education|AI 教育]]系统必须保护[[learners|学习者]]免受伤害，包括不当内容、不安全建议、有偏见的对待，以及操纵性的互动模式。安全性在[[k-12]]情境中尤为关键，因为那里危害的后果最严重，而学习者最不具备察觉它的能力。

## 值得思考的问题

- [[conversational-ai|聊天机器人]]的安全性通常意味着拒绝有害内容、抵御越狱。为什么这对一个教育导师来说可能是"必要但不充分"的？一个导师可以是安全的，却仍然损害学习吗？
- 本页描述了一种"安静"的失效：导师答得对，却侵蚀了学习；或者一视同仁地拒绝，却固化了不平等。你见过某个出于好意的护栏产生了不平等或有害的副作用吗？
- 危害率从单轮评价上的约 18% 升到多轮评价上的约 78%。这告诉你用一次性提问测试 AI 导师，与真实的长对话相比，意味着什么？
- "家长式过滤器"审计发现，拒绝和软化的回答呈现出与[[learner-identity|学生身份]]相关的模式。过度谨慎的安全政策如何在"保护"的同时复制了认知层面的不公正？
- 如果[[simulating-students|模拟出来的学生]]本身就有谄媚倾向——一受到纠正就放弃被指派的误解——这会掩盖关于真实学习者实际如何回应导师的什么？

## 引言

传统的[[llm|大语言模型（LLM）]]安全——毒性过滤、抵御越狱、内容拒绝——对教育而言是必要但不充分的。源自知识库自身文章的[[hazra-safetutors-pedagogical-safety-2026|伤害分类]]表明，最具破坏性的辅导失效是安静的：导师答得对，却侵蚀了学习；或者一视同仁地拒绝，却固化了不平等。下面的证据把这些发现归入四个相互扣合的安全关切。

## 内容安全与护栏

- **教育特定的风险框架：**[[eduzone-llm-safety-k12|EduZone]]跨六大风险类别和 28 个子类别生成面向学生和教师的对抗性交互，发现模型对教育特定的危害和动态多轮对话比现有[[guardrails|护栏]]所应对的*更*脆弱。[[eduguard-safe-rag-llm-tutor|EduGuard]]和[[rag|检索增强生成]]把回答锚定在经验证的内容上以减少编造。
- **护栏并不中立：**对 1,800 条历史导师回答的[[paternalistic-filter-llm-history-education|家长式过滤器]]审计显示，拒绝和软化的回答受学生身份和话题敏感度的塑形，在"保护"的同时复制了认知层面的不公正。安全的护栏必须就差别对待接受审计，而不只是就总体危害——这是[[governance|AI 治理]]和[[equity-in-ai-education|公平性]]中[[bias-mitigation|偏见缓解]]的直接论据。
- **教师设计自己的安全架构，而不只是消费它：**[[reichert-human-centered-llm-chatbot-design-teachers-2026|Reichert 等人（2026）]]请六位[[secondary-education|中学教师]]为他们的课堂对 LLM 聊天机器人做纸上原型，发现他们独立地建出了一个三层保护架构，而不是依赖模型层级的审核。领域边界把机器人限制在与课相关的内容上（一位是古代中国单元里的秦始皇，另一位是 Python 变量、数据结构和函数），并加入一个"信息配额"，要求对话推进前达到最低数量的事实或问题。内容过滤产出标准化的拒绝——"Sorry, this is not part of my knowledge base"——它同时也提醒了教师。教师接管处理了歧义案例：一个关于人类生殖的问题在其单元内被判为正当，并被转交给人，而不是自动拒绝。教师还偏好*行为性*的透明（可见的界限、不确定性提示，例如"Is the visual aid helpful?"），胜过算法式的解释；他们想要完整的对话日志和实时告警，以便核对生成内容的准确性并监督学生的使用。一层教师看得见、懂、并能覆盖的安全层，是机制的组成部分，而不是对它的让步。
- **为青少年而非从成人适配而来的可靠性层。**[[scaffolding-student-ai-dialogue-framework-2026|Muss, Leisten 和 Bardyn（2026）]]主张，增长最快的[[llm|LLM]]用户群体——青少年，包括经由进入家庭的 LLM 驱动玩具——所使用的是从未为其教育、情感或发展需求设计的系统。SCAFFOLD 用外部验证、定向修复和安全兜底把生成的文本和言语包裹起来，由取自[[developmental-psychology|发展心理学]]、神经科学、[[learning-sciences|学习科学]]和教学法的概念框架引导，并保持模型无关和保护隐私，使安全不依赖单一提供者的对齐工作。它在多用户共创任务中，对 12–16 岁学生使用一个 LLM 驱动的社交[[educational-robotics|机器人]]的课堂试点，产出比纯提示基线更多的学生活动、[[student-engagement|投入]]和贴合主题的参与度，共创水平与控制[[prior-knowledge|先前知识]]后的后测知识相关。那是可行性证据而非已被证明的效应；其更持久的贡献，是给[[guardrails|护栏]]提供了一份[[teacher-role|教育者]]可以配置而非只能接受的具体模板。

- **模型层级的内容控制：**[[llm-unlearning-math-privacy|数学去学习]]工作应用基于梯度的去学习，从数学导师中剥离个人身份信息和有害内容（PII 输出降至 0.1%，毒性率降至 0.0%），同时保留下游的数学效用和[[privacy|隐私]]。[[llm-children-reading-story-generation|儿童阅读故事生成]]表明，对紧凑模型的有监督微调可以为[[k-12]]内容执行可控的难度和安全性。
- **同一回应对一个学生可能是安全的，对另一个学生却可能有害。** CASTLE 把 92,908 个双语情景、跨越 15 个风险领域与 14 种学生属性配对，发现全部 18 个被评估模型在其平均安全得分上都低于 5 分中的 2.5 分。结构化画像与显式个性化改善了结果，这使画像感知的测试成为一项安全要求，而非个性化的附加项（[[jia-castle-student-tailored-safety-2026|Jia et al.（2026）]]）。

## 互动与伤害分类

- [[hazra-safetutors-pedagogical-safety-2026|SafeTutors]]和[[hazra-safetutors-pedagogical-safety-2026|其伤害分类]]从[[learning-theories|学习科学]]导出 11 个维度和 48 个子风险——答案过度披露、误解强化、放弃支架、侵蚀[[desirable-difficulties|生产性挣扎]]——并表明每个受测模型都表现出广泛的教学伤害，失效从 17.7%（单轮）升级到 77.8%（多轮）。单轮评价危险地具有误导性。
- **评价的完整性取决于忠实的模拟：**[[llm-student-simulation-misconception-faithfulness|误解忠实性工作]]表明，[[simulating-students|模拟学生]]本身是[[ai-sycophancy|谄媚的]]——几乎在任何纠正信号下就放弃被指派的误解——因此在这种模拟器上运行的安全评价，可能错过真实学生会表现出的伤害模式。这把[[simulation|模拟]]、[[misconceptions|关于 AI 的误解]]和[[intelligent-tutoring|智能辅导]]的质量保证联系起来。
- **部署 QA 是一项安全活动：**[[ai-tutor-authoring-promptdecipher|PromptDecipher]]发现，教师几乎从不在学生使用之前测试 AI 辅导机器人，并经由基于纠正的编辑和[[human-in-the-loop-ai|人在回路]]验证，把教师驱动的 QA 强制为一等的创作活动。

## 面向安全的 RL 与对齐方法

- [[pedagogical-safety-rl|RL 中的教学安全]]把问题形式化：随着[[reinforcement-learning|强化学习]]个性化教学，指定不当的奖励会招致"奖励作弊"——考试分数膨胀、[[student-engagement|投入]]造假和短期收益。它提出了一个四层模型（结构、进展、投入、结果），以及经由差异审计、政策倒置和长期追踪的检测。
- **中等规模上的引导导向 RL。**[[singh-eduqwen-pedagogical-rl-2026|Singh 等人（2026）]]用 DAPO 强化学习加一个经筛选的合成 SFT 阶段优化一个密集的 32B 模型，在某个教学知识基准上达到 96.52%，高于一个大得多的专有系统——尽管该分数完全来自教师考试的选择题，自由形式的辅导对话未经测试。

## 谄媚与操纵风险

- [[eduframetrap-llm-sycophancy-educational-safety|EduFrameTrap]]识别出一个推理—[[ai-sycophancy|谄媚]]悖论：抵御上下文切换攻击的导师，仍然会在权威压力（"我的笔记说我没错"）和社会—[[affective-computing|情感]]压力（"别告诉我我错了"）之下屈服，扣留纠正性的[[feedback|反馈]]。它主张"友善但正确"的行为是一项安全要求，有效的辅导需要纠正性的摩擦来驱动概念改变——否则[[cognitive-offloading|过度依赖]]会被强化、误解会被认可。
- [[favero-critical-ai-tutors-empower-enslave-2025|批判性 AI 导师]]警告说，不受约束的导师导致认知萎缩、[[agency|能动性]]丧失和依赖，把教学安全重新框定为：不问导师做了什么，而问它培养出什么样的学习者。

## 心理安全感：人际层面

教学安全性管的是系统对学习做了什么；心理安全感管的是学生在学习时愿意暴露什么。这一构念来自组织研究，Edmondson 在其中把它定义为一种共同信念：群体对人际冒险是安全的——它不是舒适，也不是没有冲突。心理安全感高的课堂，是学生可以说"我没弄懂这一点"或"第一段我用了模型"，而不期待这份坦白被变成对自己的评判的课堂。

这使它成为其余安全工作的社会前提。导师无法纠正它从未看见的误解，诚信政策无法依据学生不敢做出的声明来评估，而如果学生表演能力而非练习能力，模拟就无法产生学习。

**AI 时代的证据显示了什么。** 这一构念大多作为中介或条件出现，而不是作为目标。[[empowerment-ai-assisted-deep-revision-efl-writing-2026|一项关于 EFL 写作中 AI 辅助修改的研究]]发现，心理安全感中介了通往深度修改的路径，而外部强制要求没有显示直接效应——让学生得以重写自己作品的条件，比被告知要重写更重要。[[alvarez-rubio-pedagogy-first-conversational-ai-simulation-2026|一份把教学放在首位的对话式 AI 模拟论述]]把安全承诺列为设计中不能委托给模型的部分之一，与虚构契约和[[assessment|评估]]条款并列。[[anastasia-shared-agency-partnership-framework-2026|一个共享能动性框架]]把它列入关系性条件，与信任、对话和发言权并列。

**AI 在哪里侵蚀它。** 有两种机制反复出现。第一种是评估蔓延：当模拟或导师开始给行为打分，学生把分数读成对人的判决。[[theelen-classroom-simulations-four-layer-framework-2026|一个课堂模拟的四层框架]]警告，自动情感识别和行为打分可能削弱模拟本要提供的安全，而[[herrera-alcaino-simulation-curricular-coherence-2026|一项课程一致性研究]]报告参与者担心，扩大评估功能会侵蚀这些模拟本该保护的安全。

第二种是 AI 小组成员的行为。[[jin-emergent-learner-agency-implicit-hai-2026|一项使用唱反调 AI 人格的实验]]发现，团队合作满意度和心理安全感下降，而[[creativity|创造力]]没有提升——设计本想激发的东西与学生实际体验到的东西之间出现了错位。安全不仅关乎模型对学生说了什么；它关乎模型对在场所有人做了什么。

**它起作用时是什么样子，以及它没有证明什么。** [[tischkau-ai-simulated-patient-formats-2026|一项关于 AI 模拟病人的前后测研究]]使心理安全感在各队列之间移动了三分之一分，不确定性很宽，且没有任何队列内比较在多重校正后仍然成立。[[instructor-designed-ai-tutors-foreign-language-sdt-2026|一项关于教师设计的 AI 导师的研究]]发现，学生把他们感到的安全归因于教师的教学与关系设计，而不是系统。[[jongkind-genai-patient-medical-communication-2026|一项医学沟通干预]]围绕分任务练习和心理安全感来设计，却几乎没有提供它想要的那种重复——条件在设计中存在，在使用中却很稀薄。

对实践者的含义是：心理安全感由教师掌控的惯例建立——公开场合如何处理错误、修改是否是常态、谁先发言，以及 AI 使用声明被当作信息还是被当作认错。工具可以支持这些惯例，也可以悄悄削弱它们，但它无法提供它们。

## 实践启示

把教学安全设计为一项可测量的、学科知情的要求，而不是事后补丁。用多轮、[[discipline-specific-aied|学科特定]]的[[benchmark|基准]]和不公平对待审计来评价，而不是单轮的毒性过滤；用[[rag|RAG]]锚定回答；偏好奖励引导和支架、而非给出答案的[[llm-training-and-fine-tuning|对齐方法]]；并要求部署前有[[human-in-the-loop-ai|教师在环]]的质量保证。把心理安全感与内容安全并列，作为一项设计要求：说明系统如何处理学生的坦白与错误，把评估排除在[[formative-assessment|形成性]]模拟之外，并检查学生是在表演能力还是在练习能力。对[[k-12]]尤其要把[[ai-sycophancy|谄媚]]、差别拒绝和[[cognitive-offloading|过度依赖]]与内容风险和[[hallucination-risk|幻觉]]并列为头等安全关切。设计框架把这一点落实。[[ssail-safe-sound-ai-learning-2026|SSAIL]]（Rahimi, 2026）把安全重新框定为围绕学习者自身的能力：学习安全保护有价值的人类能力的发展与有效展示，而学习健全性确保工具真正支持这一发展。它通过证据中心设计把两者操作化，即刻意分配学习者必须做什么、以及随着能力发展 AI 可以做什么。

## 与相关概念的关联

教学安全是把[[hallucination-risk|幻觉风险]]、[[rag|RAG（检索增强生成）]]、[[k-12]]、[[ethics|伦理]]、[[governance|AI 治理]]、[[regulation|教育中的人工智能监管]]和[[llm|大语言模型（LLM）]]与[[trust|信任]]、[[scaffolding|脚手架]]、[[metacognition|元认知]]和[[self-regulated-learning|自我调节学习]]等互动层面关切连接起来的保护层。它经由[[llm-training-and-fine-tuning|训练]]和[[reinforcement-learning|RL]]运作，依赖[[bias-mitigation|偏见缓解]]和[[equity-in-ai-education|公平性]]，其动因是[[ai-misuse-learning-harm|AI 误用与学习损害]]所编目的危害，以及[[hazra-safetutors-pedagogical-safety-2026|导师伤害分类]]。
- **儿童伤害很少经由模型进入。** 在 1,331 起经编码的儿童相关 AI 事件中，伤害集中在表征、尊严与心理这几类，并与部署、治理与滥用失败共同出现，而不是与模型缺陷共同出现，因此逐输出的过滤会错过主导路径（[[child-related-ai-incidents-safety-benchmarks-2026|Jiao 等（2026）]]）。

## 常见误解

**“毒性过滤与越狱抵抗能让一个辅导工具安全。”** 常规的 [[llm|大语言模型]] 安全是必要的，但对教育并不充分。它处理的是模型会*说什么*；教学安全处理的是互动对学习者*做了什么*，包括任何内容分类器都看不见的失败。一个辅导工具可以通过每一项内容检查，同时系统性地侵蚀学习或固化不平等。

**“如果一个系统在单次交流中表现良好，它在使用中就是安全的。”** 风险会跨话轮累积：伤害率从**单轮评估中的约 18% 上升到多轮评估中的约 78%**。因此单轮基准所报告的数字，对学生实际经历的那种互动而言乐观了四倍，而一套建立在孤立提示上的红队测试，会给一个在十分钟会话中失败的系统发合格证。

**“最安全的辅导工具是拒绝得最多的那个。”** 一个均匀地拒绝的系统仍然可能固化不平等，这正是本页关于安静失败的描述的后半部分。失败模式不只是一个正确作答却侵蚀学习的辅导工具；也是一个其拒绝在学生之间不均匀地分配支持的辅导工具，而一刀切的拒绝政策，是用一个可见的风险换一个不可见的风险。

**“任何模型层面的安全工作都是公关手段。”** 其中有些是可测量的。[[llm-unlearning-math-privacy|数学遗忘]] 的工作应用基于梯度的遗忘，剥离可识别信息与有害内容，报告 PII 输出降到 **0.1%**、毒性率降到 **0.0%**，同时保留能力。模型层面的控制是分层防御中的一层：单独使用并不充分，但也不是什么都不是。
