---
connected_resources: [splatworks, fpds-apps-and-resources, id-toolbox, idstack, teacher-dev]
title: 可及性
created: "2026-08-23T12:00:00-04:00"
updated: "2026-12-19T13:30:44-05:00"
connected_faqs: [designing-educational-ai-software, equity-ethics-pedagogical-safety-research, ai-disabled-neurodivergent-learners, ai-inclusive-equitable-teaching, evidence-against-ai-detectors-education]
type: concept
foundations: [learning-design]
ethics: [accessibility, assistive-technology, equity-in-ai-education, inclusive-learning, universal-design-for-learning]
level: [special education]
confidence: high
translation_of: concepts/accessibility
source_updated: "2026-12-18T15:17:04-05:00"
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
    date: "2026-10-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-18"
    agent: hermes-agent
connected_concepts: [differential-effects-across-learner-groups, inclusive-learning, special-education, universal-design-for-learning, equity-in-ai-education, educational-policy-ai, neurodiversity, assistive-technology, learning-design, generative-ai, educational-robotics, intelligent-tutoring, adaptive-learning, agency, virtual-and-augmented-reality, speech-and-voice-technologies, legal-issues-and-risks, arts-and-media-education, ocr-handwriting-recognition]
connected_articles: [chan-ai-institutionalization-index-global-universities-2026, shin-ai-policies-sld-2026, zhang-ai-students-disabilities-meta-analysis-2024, adhd-video-segmentation-computing-education, text-simplification-its, llm-question-generation-deaf-hard-of-hearing-2026, kutti-ai-voice-first-learning-companion, tactile-statistical-graphs-accessibility, pepper-robot-sign-language-lis-2025, genai-minoritized-knowledges-disability, gemini-lualatex-physics-video-transcription-2026, khlaif-assistive-genai-visually-impaired-2026, assistive-tech-neurodivergent-higher-ed-review-2026, wright-transcription-not-generation-2026, ad4edu-lecture-audio-description-2026, airri-machine-resistant-reading-interface-2026, teach-access-ai-accessibility-higher-education-2025, ghanbar-ai-accessibility-deaf-efl-iran-2026, alanazi-required-functions-technologies-students-hard-2026, mrayhi-accessibility-first-generative-chatbot-support-2026, gulen-exploring-experiences-online-distance-learners-2026, garcia-valencia-generated-explanations-kidney-transplantation-accuracy-2026, huang-spatial-learning-visually-impaired-students-2026]
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> **可及性**——对教育技术、内容与界面加以设计，使其能被残障人士和有不同需求的人感知、操作与理解。在[[ai-education|教育中的人工智能]]领域，可及性覆盖的是学习*媒介*层面那些具体而可操作的障碍：视频字幕、替代文本、文字转录、屏幕阅读器与键盘兼容性、色彩对比度、文本简化、触觉输出、手语支持，以及与辅助[[ai-technologies|技术]]的兼容性。

## 值得思考的问题

- 上一次你设计或挑选一个数字学习工具时，你是否在考虑它的[[pedagogy|教学法与教学策略]]之前，先检查过它的字幕、替代文本、键盘导航与色彩对比度是否可用？这个先后次序为什么可能重要？
- 一段带有准确字幕的视频是"可及"的，而一门围绕某位听障学习者沟通需要来组织讨论的课程则是在"支持这位学习者"。你会在哪里划出界线——一端是移除一项技术障碍，另一端是真正有意义地服务一名学生？
- [[research-methods-aied|研究]]表明，带有固定停顿的 AI 分段[[video-education|教学视频]]消除了[[neurodiversity|ADHD]]与非 ADHD[[learners|学习者]]之间的成绩差距。你能否回忆起一个"为某一位学习者设计的补救措施"，最终让班上所有人都受益？
- 有人主张可及性是必要的、但并不充分——一个可及的工具并不自动就是包容的、或对残障者公正的。"能够使用一个工具"与"被这个工具有意义地服务"之间的差别在哪里？
- 许多 AI 工具主要在用英语、以西方为中心的数据上训练。这可能如何限制它们对那些第一语言是手语、或认知方式与主流不同的学习者的服务效果？
- AI 可以规模化地自动化可及性——生成字幕、简化文本、产出触觉输出。在信任这种自动化的可及性之前，你会希望亲手验证什么，为什么？

## 引言

可及性区别于、但密切关联着本知识库中三个相邻的概念。**[[inclusive-learning|包容性学习]]** 是面向全部学习者差异（身体的、认知的、感官的、情境性的）设计教育的更宽总括。**[[special-education|特殊教育]]** 是面向被确诊为残障的学习者的教学领域，包括个别化的便利安排。**[[universal-design-for-learning|通用学习设计]]** 是主动性的设计框架（多种[[student-engagement|投入]]方式、多种表征方式、多种行动/表达方式）。**可及性**位于这一星座之中，扮演*技术与程序层面*的角色：移除感知与操作格式的障碍，而非重新设计教学法。两者可以在一条光谱上区分开——可及性问的是"每个人都能访问这份内容和这个工具吗？"，而支持残障学生问的是"教学是否真正有意义地服务了每一位学习者，包括便利安排与针对残障的支持？"。两者都重要，而 AI 同时触及两者。

### 为什么这一区分重要

一段带有准确字幕和规范标注转录的视频是*可及的*；一门把讨论组织得纳入某位听障学习者沟通偏好的课程则是在*支持这位学习者*。二者有重叠——可及的媒介是包容性教学的先决条件——但它们需要不同的设计动作，并依赖不同的证据。可及性锚定在标准与法律之上（WCAG、美国的[[assistive-technology|辅助技术法]]与 IDEA），而可及的学习与特殊教育则锚定在教学法与[[student-experience|学习者体验]]之上。

### 主要研究主题

**格式可及性：字幕、转录与文本。** **[[adhd-video-segmentation-computing-education|AI 分段教学视频]]** 带有固定停顿，消除了 ADHD 与非 ADHD 学习者之间的成绩差距——可及性成为惠及每个人的催化剂。**[[text-simplification-its|MuTSE]]** 评估基于[[llm|大语言模型（LLM）]]的[[intelligent-tutoring|文本简化]]，使内容复杂度匹配每位学习者的阅读水平，是一个[[human-in-the-loop-ai|人在回路]]的可及性层面。**[[llm-question-generation-deaf-hard-of-hearing-2026|Chen 等]]** 为听障与重听学习者构建 LLM[[automated-question-generation|题目生成]]，直面基于文本的 AI 提示与以手语为第一语言之间的错配。

**感官可及性：非视觉与触觉输出。** **[[kutti-ai-voice-first-learning-companion|Kutti AI]]** 让口语对话成为视障儿童的首要通道，去除对视觉的依赖。**[[tactile-statistical-graphs-accessibility|触觉 3D 打印图表]]** 把视觉性的统计数据转化为可触摸的输出，供盲生与低视力学生使用。**[[pepper-robot-sign-language-lis-2025|手语机器人]]** 把[[educational-robotics|教育机器人]]延伸到听障学习者的沟通可及性。

**拒绝优先的访问：请对方给出图形，而不是猜测。** [[croteau-mllm-visual-math-reasoning-refusal-2025|Croteau 与 Heffernan（2025）]]发现，当任务关键的图形被隐去时，六个多模态模型在 95.4%–98.9% 的运行中拒绝作答而非猜测——一种访问系统应当将其视为"请给出图形，或给出结构化描述"之请求、而非猜测的弃答。所发布的 gold（76 题）与 ultra-gold（61 题）共识子集，为"描述替代"实验提供了一个测试平台，用来在依赖图形的数学题上比较原始图形与经审定的文字描述。

**为电影撰写的音频描述无法迁移到讲座录音。** 基于幻灯片的讲座会引用图表、公式与指示性手势，且其中停顿的中位数只有 0.5 秒，因此 [[ad4edu-lecture-audio-description-2026|Psychias 与 Gao（2026）]]构建了一个讲座专用的基准与可依规则诊断的指标；在按机器评判排序的样本对上做[[llm-training-and-fine-tuning|事后训练]]，并未均匀地提升合规性。

**面向视障学习者的[[generative-ai|生成式人工智能]]。** **[[khlaif-assistive-genai-visually-impaired-2026|Khlaif 等（2026）]]**——一项对三所巴勒斯坦大学 21 名视障[[undergraduate-education|本科生]]的[[qualitative-research|质性]]案例研究——发现 GenAI 按个体学习画像定制节奏、内容与传递方式，简化复杂的学术文本，并在各模态间转换内容（文本、音频、视觉），使原本不可用的材料变得可用。学习者把即时性框定为可及性的根本要求，而非便利；六项相互依存的技术属性——交互性、易用性、可负担性、多模态性、集成性与可扩展性——决定了 GenAI 在[[global-south|低资源情境]]中是否真正可及，[[usability-research|可用性]]、可负担性与可及性相互强化，而非彼此独立的设计考量。

**政策与便利安排研究。** **[[shin-ai-policies-sld-2026|Shin 等]]** 分析美国的 AI 政策文件，揭示出对特定学习障碍学生的指导空白，并提出以[[assistive-technology|辅助技术法]]与 IDEA 为据的便利安排与[[educational-policy-ai|政策]]建议。**[[zhang-ai-students-disabilities-meta-analysis-2024|Zhang 等]]** 对 29 项面向残障学生的 AI 干预研究做元分析，发现对[[learning-gains|学习结果]]有中等正向效应（g = 0.588）——并主张 AI 必须做的不仅是确保可及性：它必须促成[[agentic-ai|能动性的]]参与。

**学生能否按预期顺序阅读扫描件？** 对一份双栏讲义使用[[ocr-handwriting-recognition|光学字符识别（OCR）]]后，用屏幕阅读器听一遍。第一句会不会串到隔壁栏里？检查学生是否能分辨哪些说明对应哪道题。

**过度包容的 AI 禁令与辅助性转录。** **[[wright-transcription-not-generation-2026|Wright（2026）]]** 论证，对"AI 使用"的一刀切禁令是过度包容的，因为它未能区分语音转文本转录与 OCR 和生成式起草：识别技术转换的是学生已创作内容的*格式*，而非生产新内容，然而一份围绕平台身份撰写的政策会不加区分地把两者一并捕获。患有影响精细动作控制、书写可辨识性或打字准确性状况的学生——包括自闭症谱系状况、运用障碍、脑瘫与重复性劳损——长期依赖独立的语音转文本与 OCR，而有报告表明若干独立语音转文本产品已停产或性能退化，留下 AI 驱动的转录去填补这一功能缺口。

把这种替代当作不当行为处理，在英国《2010 年平等法》的合理调整义务、公共部门平等义务、美国《残障美国人法》与澳大利亚《1992 年残障歧视法》之下都会引发公平问题，尽管该文并未主张这一定性已在仲裁庭受到检验。它指出，残障、辅助技术与 AI 不当行为政策三者的交叉研究不足，这种置换的规模尚未被测量，而同一不精确性还会造成不同的假阳性风险，因为检测器会把非英语母语写作者的低困惑度文本读成机器所写。这种过度包容造成的法律风险映射在[[legal-issues-and-risks|法律问题与风险]]上。

**抗机器性带有[[reading-education|可读性代价]]。** 条纹叠加对抽取的损害最大（字符错误率 +35.9%，词错误率 +38.3%），但四位排版与设计专家判定竖直条纹是可读的，而斜条纹破坏了字形并被判定为不可读，且极端的透明度变化只在同样损害人类可读性的强度上才有帮助（[[airri-machine-resistant-reading-interface-2026|Salaun 等（2026）]]）。

**面向阅读障碍的 AI：检测、支持与[[personalized-learning|个性化学习]]。** 一项 2026 年的跨学科[[meta-analysis-systematic-review|系统综述]]（Dabaghi、D'Urso 与 Sciarrone，PRISMA 引导，2018–2024，n=72）发现 AI 在检测、辅助支持与个性化学习三方面支持阅读障碍学生——但三条脉络各自平行演化而非整合，更多由技术机会而非巩固的教育理论驱动。基于机器学习的帮助教育工具横跨五个领域（具体应用、投入、个性化、推荐、通用支持），却偏重技术性能与分类准确率，而忽视生态效度与实际的课堂部署。检测研究（EEG、眼动追踪、机器学习模型）对早期干预显示出诊断前景，但常需要专门设备与受控环境，限制了在典型学校情境中的可扩展性与可及性。开放的挑战包括实验验证不足、可扩展性、敏感学生数据的[[ethics|伦理]]/[[privacy|隐私]]顾虑、[[teacher-role|教师]]支持与培训有限，以及语言与文化障碍（多数研究面向英语人群）——再次印证可及性必须经过验证、可扩展、以伦理为根基，而非仅仅技术上成立。

**仅靠可及性的局限。** **[[genai-minoritized-knowledges-disability|批判性研究]]** 警告，在以英语圈、以西方为中心的数据上训练的 AI 可能边缘化以残障为中心的认知方式。可及的格式并不保证包容或公正的教学——再次印证可及性是必要的但并不充分，必须与[[equity-in-ai-education|公平性]]相连。

**以便利安排为中心、以诊断为门槛的工具占主导。** 一项对 40 项神经多样性学生数字辅助技术研究的范围综述发现，28 项把正式诊断作为参与的前提条件，只有三项作用于神经典型同伴而非学生本人，同时报告了逆向效应——认知超载、疲劳、分心与对生成式 AI 的过度依赖。（[[assistive-tech-neurodivergent-higher-ed-review-2026|Rempel 等（2026）]]）

## 对实践的启示

- **优先处理格式障碍。** 字幕、转录、替代文本、对比度与键盘可操作性是一道把关层——对需要它们的学习者而言，没有这些其他一切都不重要。
- **用 AI 规模化地自动化可及性。** AI 可以生成字幕、简化文本、产出触觉/音频替代方案并调整呈现方式——但要以人在回路的检查来评价输出质量。
- **把可及性视为必要但并不充分。** 一个可及的工具并不自动就是包容的、或对残障者公正的工具；要把可及性与[[inclusive-learning|包容性学习]]设计及[[special-education|特殊教育]]支持配对。
- **把便利安排锚定在法律与政策之中。** 在设计或采购 AI 工具时援引标准（WCAG）与法规（辅助技术法、IDEA）。
- **把可及性设为采购条件。** Teach Access（2025）建议在机构购买 AI 工具时要求 WCAG 合规、可及性合规报告，并用辅助技术测试，同时让残障学生与教职员参与政策与采购审阅（[[teach-access-ai-accessibility-higher-education-2025|Teach Access，2025]]）。该报告是一份实践者工具包，而非结果研究，但它把可及性从事后便利安排变成了采购决定。
- **在机构层面，人工智能的部署正在跑在人工智能可及性政策之前。** [[chan-ai-institutionalization-index-global-universities-2026|Chan（2026）]]对泰晤士高等教育 2026 年排名中的全部 100 所大学做了编码，发现 0% 发布了独立的人工智能可及性政策，而 93% 部署了由人工智能驱动的校园服务（用于注册、住宿与 IT 的[[conversational-ai|聊天机器人]]）。作者的善意解读是：可及性义务已含在一般性的残障服务政策之内；但就测量而言，对人工智能工具的要求在公开的机构记录中无处可见。一份简短的机构声明——声明教学与管理中的人工智能工具必须对残障学生可及——就会领先于整个被测量的领域。

- **[[physics-education|物理]]视频的数学可及转录（2026）：** 一项使用 Gemini（音频 + 每秒 1 帧视频采样）与 LuaLaTeX 的 AI 工作流，把教学物理视频编译成通过可及性验证的 PDF/UA-2 与 ISO 32005 数学可及 PDF——这是一条让富含方程式的视频内容对盲生与低视力学生可被屏幕阅读的实用、免费路径（[[gemini-lualatex-physics-video-transcription-2026|Looney and Duston (2026)]]）。

## 常见误解

- **"看起来更差的可及性功能就是更差的功能。"** 条纹叠加对抽取的损害最大（字符错误率 +35.9%，词错误率 +38.3%），然而四位排版与设计专家判定竖直条纹可读，斜条纹则不通过。机器可读性与人类可读性是两项独立的测量，优化其一可能损害其二。可及性主张必须说明它是为哪一类读者提出的。
- **"可及性就等于便利安排。"** 一项对面向神经多样性学生的数字辅助技术的范围综述覆盖 40 项研究，发现其中 28 项把正式诊断作为参与的前提条件。这是以诊断为门槛的模式，它把每一位有需求却没有标签的学习者排除在外，与通用设计正好相反。
- **"中等效应就能定论。"** [[zhang-ai-students-disabilities-meta-analysis-2024|Zhang 等]]元分析 29 项研究，发现中等正向效应，这是真实的，也同样没有说明哪种工具适用于哪种需求。异质性干预的平均值不是一项建议。
- **"速度与即时性只是便利。"** 一项覆盖三所巴勒斯坦大学 21 名视障[[undergraduate-education|本科生]]的质性案例研究发现，学习者把即时性框定为一项根本的可及性要求，而非便利。从外部看似锦上添花的东西，是参与的前提条件。
