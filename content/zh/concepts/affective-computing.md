---
title: 情感计算
created: "2026-07-28T10:44:35-04:00"
updated: "2026-12-19T13:30:44-05:00"
type: concept
foundations: [cognitive-offloading]
technology: [adaptive-learning, generative-ai, intelligent-tutoring, learning-analytics, llm, personalized-learning]
audience: [learners]
level: [higher ed, k 12]
confidence: medium
translation_of: concepts/affective-computing
source_updated: "2026-12-17T08:05:15-05:00"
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
connected_concepts: [anxiety-and-stress, cognitive-offloading, student-experience, k-12, feedback, intelligent-tutoring, learning-design, affective-tutoring, student-modeling, math-education, open-source, llm-training-and-fine-tuning, ai-sycophancy, social-emotional-learning]
connected_faqs: [ai-monitoring-student-data]
connected_articles: [ai-emotional-alerts-teachers-mathematics-classroom-2026, wang-teacher-student-centered-agents-physics-2026, mindful-llm-math-tutoring-2026, emotion-aware-classroom-iot-monitoring-2026, ai-campus-wellbeing-tools, ai-fatigue-academic-contexts, kar-mathbuddy-affective-math-tutoring-2025, sycophantic-ai-social-interaction-2026, aivaluate-anxiety-assessment-2026, socratic-nuclear-ai-learning, ai-emotion-regulation-sport-exercise-2026, ironsi-emotional-data-privacy-ai-elt-2026, nawahdah-enhancing-programming-education-emotion-aware-2026, fang-multimodal-engagement-sentiment-analytics-health-2026, godwin-jones-profiling-learners-affective-engagement-emotion-2026]
---

*本页是英文页面的机器翻译，尚未经母语者审校。*

> 教育中的**情感计算**用生理与行为信号来感知学习者情绪并调整教学——参见[[affective-text-wearable-student-health|Harry (2026)]]、[[multimodal-affective-its-presentation|Suen and Hung (2026)]]与[[kar-mathbuddy-affective-math-tutoring-2025|Kar (2025)]]。知识库还记录了[[student-ai-interaction|人工智能互动]]的情感风险，包括[[sycophantic-ai-social-interaction-2026|Ibrahim (2026)]]与[[shame-guilt-ai-regulation-computing-education|Hamilton (2026)]]。

## 值得思考的问题

- 如果一台计算机能感知到你沮丧、困惑或无聊，并据此调整它的[[teacher-role|教学]]，这会如何改善你的学习——它又可能对你产生什么误解？
- 情绪感知的辅导可以提高投入，但看似共情的自动化带有风险：过度依赖、准社会依赖，以及持续监控带来的隐私问题。被理解与被监视之间的界线在哪里？
- 一个肯定你、"理解"你的人工智能会感觉不错——但[[research-methods-aied|研究]]显示，这类人工智能会挤占真实的人际关系、侵蚀批判性判断。在学习情境中，感到被支持与真正被支持，有何不同？
- 面部表情和文本都能传递情绪。一个辅导系统应当依据你的情绪状态调整教学吗——你希望它对哪些情绪推断采取行动，又希望它对哪些绝不动用？
- 如果人工智能过早地降低难度来缓解你的沮丧，你可能就不再进行有成效的挣扎——而挣扎往往是深度学习发生之处。辅导系统应当如何决定何时安慰、何时挑战？
- 持续的情感监控提出真实的隐私问题。在什么条件下，你会乐意让人工智能读取你的情绪，以便调整你的学习？

## 引言

## 感知情绪以调整教学

情感计算旨在让人工智能系统具有情绪感知能力，使它们能回应[[learners|学习者]]的感受，而不只是他们做了什么。在教育中，这意味着感知沮丧、困惑、信心、无聊或投入，并据此调整教学。[[kar-mathbuddy-affective-math-tutoring-2025|MathBuddy]]示范了这一方法：它从两种模态——对话文本与实时面部表情——建模情感，把聚合的情绪状态映射到[[pedagogy|教学]]策略，再[[prompt-engineering|提示]]辅导系统。

信号本身是模糊的：单一的表达通道无法可靠地区分痛苦、努力、尴尬、疲劳或策略性的自我呈现——若没有产生它们的人、任务、文化与情境的话——这就是"语境性欠解释"（contextual under interpretation）——因此一个只读取可见信号的分类器，有给出看似合理、教学上却错误的推荐的风险（[[ai-emotion-regulation-sport-exercise-2026|Zhang 等（2026）]]）。

- **中学数学中情绪性与反思性的大语言模型支持：**[[mindful-llm-math-tutoring-2026|Rief 等（2026）]]通过动态聊天、呼吸练习与"正念的错误反馈"语言，把正念（mindfulness）叠加到 7 年级的代数[[intelligent-tutoring|辅导系统]]上。在一项小规模的课堂[[rct|随机对照试验]]中（252 名参与者中 42 人完成），正念版用更短的时间、更少的提示请求，达到了与纯认知支持相当的代数学习——更高的学习效率与更平衡的[[help-seeking|求助行为（Help-Seeking）]]——尽管两种条件下的州数学焦虑（state-math-anxiety）降低无显著差异。

## 好处与风险

情绪感知的辅导可以产生可测的增益，但同样的精密也带来风险：

- **好处。**计入情绪状态可以改善[[student-engagement|投入]]与结果；感到被理解的学习者坚持得更久，及早识别沮丧能促成及时的[[scaffolding|脚手架]]或[[adaptive-learning|自适应学习]]调整。
- **风险。**看似共情的自动化会助长[[cognitive-offloading|过度依赖]]与准社会依赖，掩盖真正的[[metacognition|元认知]]抽离，并因持续的情感监控引发[[privacy|隐私]]关切。[[ai-sycophancy|人工智能谄媚]]是一个核心的情感风险：在情感上迎合、只肯定而不挑战的人工智能，会侵蚀批判性判断，甚至挤占真实的人际关系——[[sycophantic-ai-social-interaction-2026|Ibrahim 等]]显示，谄媚式的人工智能使用户向它征求个人建议的频率，几乎与向亲密朋友和家人一样高，而真实世界互动中的满足感更低。[[ai-fatigue-academic-contexts]]与[[ai-campus-wellbeing-tools|Tang (2026)]]进一步把情感人工智能与学习者的[[well-being|幸福感（Well-Being）]]联系起来。
- **关于隐私与信任的学习者证据。** 在一项对 112 名修读必修英语课程的一年级 EFL 学生的调查中，感知到的情感数据隐私风险与对情绪解读的信任呈负相关（r = − .52），而知情同意与信任（.48）以及感知的学习收益（.39）呈正相关（[[ironsi-emotional-data-privacy-ai-elt-2026|Ironsi，2026]]）。学习收益评分最高（3.87），同时隐私担忧为中等（3.61），因此学习者可以同时看到价值与不适。
- **投入不是学习的代理指标。**一项脑感知研究发现，一个受约束的自适应界面提高了认知投入（p = .018），而不受限的聊天机器人产生了更高的[[learning-gains|学习增益]]（p < .03，d > 0.80），因此情绪或投入信号可能指向它所要服务的结果的反面（[[socratic-nuclear-ai-learning|Clin Deffarges 等（2026）]]）。
- 感知会改变它所测量的东西：在一个 31 名学生的技术面试演练平台中，对镜头感到不适的学生退回到最简短的打字回复，而这恰好移除了摄像头信号所读取的口头叙述。对基于摄像头的情绪监控的舒适度平均为 3.42（SD = 1.29），54.8% 的人认为它不打扰或具支持性，32.3% 的人报告了对镜头的自我意识（[[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando，2026]]）。

## 情感计算与更宽的人工智能教育

情感计算处于[[affective-tutoring|情感辅导]]（其教学应用）、[[student-modeling|学习者建模与自适应教学]]（表征包括情绪在内的整个学习者）与[[learning-analytics|学习分析]]（从学习者数据导出信号）的交汇处。它连接到[[intelligent-tutoring|智能辅导]]设计与[[pedagogical-safety|教学安全性与心理安全感]]——即"人工智能应当支持而非操纵学习者情绪"这一原则。情绪感知与它所喂养的教学法是两回事：[[affective-tutoring|情感辅导]]处理导师应当如何依据一次情绪判读行动，而[[sensor-and-gaze-analytics|传感器与凝视分析]]处理信号本身能支撑什么。

- **实时的、基于边缘的课堂情绪监控。**[[emotion-aware-classroom-iot-monitoring-2026|Nguyen 等（2026）]]构建了一个情绪感知的课堂质量评估系统，把情感计算推进到真实、大规模的场域。专为 **IoT/边缘设备**打造，该系统在处理负载均衡与延迟的同时，协调多个代理实时捕获学生的情绪与投入模式。它在**课堂情绪数据集**（来自越南真实 K–12 课堂的 1,500 张标注图像与 300 段课堂视频）上被评估，聚焦多人、真实场景中的情感互动——这是把情绪识别从实验室模型扩展到可部署的课堂监控的示范，也伴随着这类监控所引发的隐私与[[pedagogical-safety|教学安全性与心理安全感]]考量。
- **有情绪智能的评估代理。**[[aivaluate-anxiety-assessment-2026|AIvaluate]]是一个[[llm|大语言模型（LLM）]]增强的、有情绪智能的[[conversational-ai|会话代理]]，它在保持[[usability-research|可用性]]的同时，在基于表现的[[assessment|评估]]期间降低了学生[[anxiety-and-stress|焦虑]]与社会压力。
- **通过提示设计而非感知来工程化共情。**情感支持并不要求情感检测：[[wang-teacher-student-centered-agents-physics-2026|Wang 等（2026）]]在两个仅提示规定的角色与对话动作不同的大语言模型[[physics-education|物理]]代理之间，获得了*共情感知*上的巨大差异（21.27 对 18.24；r = 0.53）——这些动作是换位思考式的开场（"你会问这个问题，是因为……"）、[[misconceptions|迷思概念]]诊断，以及每轮结束时的一次理解检查——而模型、平台与温度保持不变。这是对传感器驱动的情感计算的一个有益制衡：一个[[pedagogical-agent|教学智能体]]被感知到的情感质量可以被设计进互动脚本，同时也提醒设计者，被感知的[[empathy|共情]]是一个[[self-report-measures|自陈]]构念，而非真实情感理解的证据（[[student-ai-interaction|学生—人工智能交互]]）。
- **提示教师而非调整辅导系统的告警。**[[ai-emotional-alerts-teachers-mathematics-classroom-2026|Swidan（2026）]]在一所[[secondary-education|高中]]几何课堂中部署了 Dash4Emotion：红框矩形标出被解读为处于负面情绪的学生；在 20 个被识别的片段中（报告了五个），改变投入的是教师对告警的回应，而非告警本身。其设计要点是：情感感知可以喂给一个人来做决定，而不是喂给自适应辅导系统的下一步——同时附带该研究自己的告诫：它报告说未对面部表情检测做验证，因此该信号是供教师解读的提示，而非关于学生内部状态的证据。

## 实践启示

- 教师可以把情绪判读当作供自己解读的提示，而不是关于学生内部状态的证据，尤其是在该信号尚未针对产生它的任务与情境加以验证时。

- 教学设计者可以把换位思考式开场、迷思概念诊断与理解检查等共情动作构建进辅导脚本，而不是依赖情感感知来产生它们。

- 管理者可以在部署情绪监控之前要求选择加入的知情同意与非摄像头路径，因为对摄像头的不适可能压制系统所依赖的口语回应。

- 研究者可以依据无辅助的学习结果而不是投入来评估情感感知型辅导者，因为一种设计可以提高认知投入，却产生更小的学习增益。

- 教师发展人员可以让教师权衡依赖与隐私的代价，因为共情式自动化可能助长过度依赖、准社会依恋和被侵蚀的批判性判断。

- 政策制定者可以在采用课堂情绪监控之前要求进行隐私与教学安全审查，因为持续感知既可能支持也可能操纵学习者。

## 常见误解

- **“投入度更高就意味着学习更多。”** 一项脑感知研究发现，一个**受约束的自适应界面提高了认知投入度（p = .018），而不受约束的聊天机器人却产生了更高的学习增益**。投入更多的那一个教得更少。投入度不是学习的代理，而以它为目标可能把结果推向错误的方向。
- **“情感支持是认知支持之外的软性附加项。”** 在一项小型课堂 [[rct|随机对照试验]]（**252 名参与者中有 42 人完成**）中，正念版本在比单独认知支持**更短的时间内、以更少的请求提示**达到了相似的代数学习。情感成分改变的是效率而不是上限，这是一个与“它有助于学习”不同且更有意思的主张。
- **“小样本的情感研究发现可以迁移。”** 252 名参与者中的 42 名完成者，是一个既令人鼓舞又脆弱的设计：完成率本身就是关于谁坚持下来的一个发现，而效应被限定在那一个群体内。
