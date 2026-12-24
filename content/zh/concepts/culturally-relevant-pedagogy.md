---
title: 文化相关教学法
created: "2026-05-08T10:44:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [ai-literacy, curriculum-design]
technology: [generative-ai, intelligent-tutoring, llm]
ethics: [equity-in-ai-education, inclusive-learning]
audience: [learners]
level: [k 12, higher ed]
confidence: high
translation_of: concepts/culturally-relevant-pedagogy
source_updated: "2026-12-17T20:22:47-05:00"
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
connected_concepts: [equity-in-ai-education, curriculum-design, ai-literacy, k-12, teacher-ai-competency, teacher-role, bias-mitigation, critical-pedagogy, human-in-the-loop-ai, student-experience, higher-ed, language-learning, cs-education, pedagogy]
connected_articles: [zhai-science-literacy-generative-ai-coherence-2026, llm-cultural-relevance-k12, civic-education-ai-lesson-plans, ojeda-ramirez-community-based-ai-learning, genai-minoritized-knowledges-disability, nsmq-riddles-science-math-benchmark, cross-cultural-student-perceptions-genai-computing, international-students-conversational-ai-adaptation, connected-ai-lesson-planning-vietnam, culturally-aware-student-stress-chatbot-2026, hsu-genai-international-critical-peer-2026, williams-exploring-potential-low-barrier-tools-2026, natasya-development-iftar-learning-integrated-ethno-2026, andersen-indigenous-personas-genai-2026]
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **文化相关教学法（CRP）** —— 由Gloria Ladson-Billings（1995）提出，把边缘化学生的文化参照置于[[curriculum-design|课程设计]]的中心。它立于三根支柱之上：**学业成功**（尊重文化身份的严格标准）、**文化胜任**（关于文化与权力的批判意识）、以及**[[critical-pedagogy|社会政治意识]]**（赋能学生挑战不平等的制度）。随着AI工具进入课堂，CRP已成为评估[[generative-ai|AI]]放大还是抹除非主导文化知识的核心透镜。

## 值得思考的问题

- 文化相关教学法立于学业成功、文化胜任与社会政治意识之上。其中哪一根支柱最难靠AI工具实现 —— 为什么？
- 一项研究发现94%的AI生成教案不含任何可辨识的多元文化内容，且几乎没有一份达到变革或社会行动的层次。如果AI默认产出单一文化内容，那么注入缺失视角是谁的责任？
- AI训练数据以西方与英语世界为主。一个系统"主动边缘化"某些认识方式意味着什么 —— 这又怎样区别于单纯缺乏可及性？
- 基于共同体的AI学习提出，[[learners|学习者]]自身的生活认识论应成为评价AI输出的标准，并把拒绝与不使用视为有效回应。你会如何把共同体知识置于评判AI相关性与危害的位置？
- 有文化根基的数据能戏剧性地改善AI的相关性 —— 一个印度知识数据集把一个小模型从近乎零提升到可与远大于它的通用模型媲美。如果更好的数据是解法，那么它该由谁构建和拥有？
- 一项跨文化研究发现，相同的AI使用行为在一个国家被判为[[ethics|合乎伦理]]、在另一个国家被判为不合伦理，无论成文政策如何。这对试图用统一规则治理AI使用说明了什么？

## 引言

## AI在CRP中的双刃角色

AI可以帮助教师使教学更具文化回应性，但若不加提示，它的默认输出也有**强化主导叙事**的风险。

- **对教师的支持：** Wang等人（2025）构建了**CulturAIEd**，一个[[llm|LLM]]驱动的系统，通过把学生人口学信息与[[rubrics|评分量规]]驱动的引导（叠加在生成上的CRT检查清单）结合，帮助[[k-12|K-12]]教师设计具文化回应性的[[ai-literacy|AI 素养]]活动。在一项四教师试点中，它**提升了教师的信心**，既在发现文化回应性的机会上，也在修改既有活动上，78%的教师认为AI建议有助于材料多样化。该工具直接针对阻碍CRP落地的时间、培训与资源壁垒。
- **一个分阶段的适配过程，而非一次提示。** CulturAIEd 试点让教师依次经历独立适配、检查清单引导的修改，再到工具辅助的精修；作者并警告，基于广泛数据的模型可能复制文化刻板印象，因此输出始终是一份需要对照自己学生的知识去修订的草稿（[[llm-cultural-relevance-k12|Wang 等，2025]]）。

- **单一文化输出的风险：** [[civic-education-ai-lesson-plans|Trust等人（2025）]]分析了310份AI生成的公民教育教案（2,230项活动）：**94%不含任何可辨识的多元文化内容**，而在有内容的144份中，137份处于最低的"添加"层次 —— **只有一份达到"变革"，无一达到"社会行动"。** 全部三个[[conversational-ai|聊天机器人]]产出了结构雷同的单一文化教案模板。这是具体证据：除非[[teacher-ai-competency|教师]]积极介入，AI默认产出同质化的课程。

## AI系统中的认识论边缘化

超越教案生成，CRP连接到一项更深的批判：AI训练数据与设计过程编码了使其他认识方式边缘化的西方、英语认识论框架。

- **认识论殖民性：** Tali-Otmani（2026）论证，GenAI系统并非认识论上中立 —— 以西方为中心的训练数据**主动边缘化少数派知识**，为[[special-education|残障学习者]]造成"双重边缘化"，因为他们的认识论既在训练数据中代表性不足，又被排除在设计之外。这把[[equity-in-ai-education|公平]]对话从*可及性*扩展到*谁的知识被认可*。
- **重新分配认识论权威：** [[ojeda-ramirez-community-based-ai-learning|Ojeda-Ramirez、Gyles与Peppler（2026）]]提出**基于共同体的AI学习**，一个把学习者生活化的、基于共同体的认识论重新定位为评价AI输出之标准的框架。它的三项承诺 —— **认识论[[llm-training-and-fine-tuning|微调]]**、**权威再分配**、与**[[situated-learning|情境化]]辨别** —— 把[[trust|信任]]校准于当地历史与共同体专长，把拒绝与策略性不使用视为对AI的正当CRP回应。

## 有文化根基的数据与评价

一组工作处理CRP背后的*内容*与*评价*缺口。

- **非西方训练数据：** IKS-Instruct提供一个**24,795例[[multilingual-learning|多语]]指令数据集**，用于跨七种[[language-learning|语言]]和41种[[pedagogy|教学法]]技术[[teacher-role|教授]]LLM印度知识体系。一个紧凑的领域微调7B模型达到中位评审分6.39（远大于它的通用模型为6.54）—— 而基础模型在IKS专项维度上得分为**近乎零**，显示出有文化根基的数据能多大程度改善相关性。
- **[[global-south|全球南方]][[benchmark|基准]]：** **NSMQ Riddles**基准从加纳国家科学与数学竞赛11年的历史中抽取1.8K条科学/数学谜题 —— 最早的全球南方教育基准之一 —— 并发现最先进的LLM**表现不及最好的学生选手**，暴露出模型评价方式上的地理偏见。
- **文化先于政策：** 一项对加拿大与韩国[[cs-education|计算]]专业学生的跨文化调查发现，**驱动AI使用伦理感知的是文化而非政策文本** —— 相同行为在不同群体中被判定不同，强化了需要文化上知情的沟通而非抽象规则。
- **文化导航是AI支持最弱之处：** 国际学生对会话式AI在语法、结构与概括上评分最高（均值4.27），在文化导航上最低（均值3.49）（[[international-students-conversational-ai-adaptation|Nourian等人（2026）]]）。
- **文化适应作为设计动作：** [[culturally-aware-student-stress-chatbot-2026|Bashir与Afzal（2026）]]在一个AI[[well-being|幸福]]支持系统（[[culturally-aware-student-stress-chatbot-2026|Sukoon]]）中通过三个动作把文化相关性操作化。第一，一份20题的双语评估，带平行的英语与乌尔都语标签；第二，一条指示模型与巴基斯坦社会文化规范一致作答、并在适当处使用乌尔都语与罗马乌尔都语表达的系统提示；第三，对当地突出压力源（家庭期望、经济压力、等级化的师生关系）的显式敏感。他们的论证既是伦理的也是经验的 —— [[explainable-ai|特征重要性]]把师生关系列为压力预测因子的第二位 —— 但他们承认，适应活在提示中而非NLP流水线中，且文化适当性只经非正式测试评估，未经该系统的目标学生评估。

## 实践指引

立足于这些研究，教育者与设计者可以把CRP应用于AI：

- **把AI当作草稿生成器，而非权威。** Trust等人的公民教育发现表明，教师必须注入AI遗漏的[[critical-thinking|高阶思维]]与多元文化视角；[[human-in-the-loop-ai|人的判断]]对文化真实性与共同体对齐仍然必不可少。
- **把人口学与文化背景分层进提示与工具。** CulturAIEd与[[connected-ai-lesson-planning-vietnam|ConnectED]]（一个越南的、对齐课程的大纲规划系统）表明，结构化的、本地接地的提示模板加上教师验证门，比通用生成改善文化契合。
- **以共同体知识为评价标准。** 遵循基于共同体的AI学习，让学习者以本地接地的相关性、危害与有用性标准评判AI输出，并在拒绝或不使用才是正解之处尊重该情境。
- **采用并评价有文化根基的数据集。** IKS-Instruct与NSMQ Riddles说明，[[discipline-specific-aied|领域专属]]的、非西方数据有意义地改善了相关性与诚实评价两者。
- **让AI先向教师提问，再动手起草。** [[zhai-science-literacy-generative-ai-coherence-2026|Zhai等（2026）]] 描述了一个文化回应式教案规划器：其交互式半自动化提示架构先询问情境与文化问题，再依据教师自己的回答起草，而不是产出一份通用教案。

## 实践启示

**对教师**

- 永远不要把一份未经提示的 AI 教案当作文化回应的成品交付。94% 这个数字就是默认行为，因此文化内容必须被显式指定并逐项核查。
- 把你自己的增补按附加、转化、社会行动的阶梯排序，并至少瞄准比你感觉自然的位置高一档。多数生成出来的多元性都停在最低层。
- 不要假定你机构的政策会随学生同行。文化情境对其伦理判断的塑造强于规则手册。

**对开发者**

- 把文化适当性当作流水线关切，而非提示关切。该试点自身的局限正是适应活在提示里，这意味着提示一改它就消失。
- 按完整阶梯评价生成内容，报告有多少项达到转化或社会行动；一个止步于附加层的多元性计数会显得令人满意，却意义很小。
- 在你所测量的任何东西里让师生关系可见；在引用的工作中，特征重要性把它列为压力预测因子的第二位，而它正是通用生成无法提供的资产。

**对研究者**

- 按层级报告文化内容，而不是报告有或无，因为 94% 对 6% 的存在性说明不了那 6% 是什么。
- 在报告试点时，把教师感知结果与学生结果显式区分开。

## 常见误解

**"除非你提示文化，AI 输出就是文化中立的。"** 默认状态不是中立，而是主导。对 **310 份 AI 生成的公民教育教案（2,230 项活动）**的分析发现，**94% 不含可辨认的多元文化内容**，而在确有内容的 144 项活动中，**137 项处于最低的"附加"层级，只有一项达到"转化"，没有一项达到"社会行动"**。未经提示时，模型复制的是一个不多元的默认，因此[[prompt-engineering|提示]]文化不是一种[[bias-mitigation|偏差缓解]]，而是这类内容之所以出现的唯一原因。

**"加入多元文化例子就构成了文化相关教学法。"** 该框架自身的层级说不是，而生成输出说明了这一区分为何在操作上重要。附加式内容不动结构与单元的假设；转化改变内容的框定方式；社会行动要求学习者据此行动。把再现与转化混为一谈，正是一个语料可以在多元性上 6% 非空、却仍离文化回应甚远的原因。

**"机构的 AI 使用政策决定了学生认为什么是合乎伦理的。"** 文化做的事比政策文本更多。一项对加拿大与韩国[[cs-education|计算]]专业学生的跨文化调查发现，**驱动 AI 使用伦理感知的是文化而非政策**，相同行为在不同群体中被判定不同。因此一份全院统一的政策并不产生共享的伦理，而把它当作会产生共享伦理来对待，会误读你的学生。

**"一项四名教师的试点显示教师更有信心，就是该方法有效的证据。"** 那是关于教师感知的证据，它值得拥有，但不是同一件事。在该试点中，教师识别文化回应性机会的信心提升了，且 **78% 认为 AI 建议有助于材料多元化**，而作者承认文化适应活在**提示中而非 NLP 流水线中**，且文化适当性是经过评估的，不是被工程化的。信心加有用性，并不等于对学生已证成的文化相关性。
