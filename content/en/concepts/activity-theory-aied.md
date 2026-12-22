---
title: Activity Theory
created: "2026-08-26T08:20:00-04:00"
updated: "2026-12-21T22:54:42-05:00"
type: concept
foundations: [teacher-role]
pedagogy: [activity-theory-aied, learning-theories, sociocultural-learning]
technology: [generative-ai, learning-analytics]
audience: [instructors]
level: [higher ed, k 12]
confidence: high
reviewed_by: [editor]
connected_concepts: [sociocultural-learning, learning-theories, distributed-cognition, situated-learning, agency, teacher-role, learning-analytics, generative-ai, technology-acceptance-model]
connected_articles: [jiang-genai-activity-theory-disciplines-2026, genai-runaway-object-math-higher-ed, raffaghelli-situated-ai-ethics-2026, activity-theory-teachers-adoption-ai-sem-2026, lee-anson-k12-teachers-ai-activity-theory, ai-disruption-engineering-education-chat-2026, activity-theory-teacher-pd-ai-agent-design-2026, chat-anchored-learning-analytics-ai-literacy-2026, llm-family-education-activity-theory-2026, generative-ai-mediational-agent-sociocultural-2026, mensah-genai-licensure-exam-prep-ghana-2026, gedera-reshaping-business-education-activity-theory-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
---

> **Activity theory** (Cultural-Historical Activity Theory, CHAT) — a Vygotskian framework that analyzes learning and work as *tool-mediated, object-oriented, collective activity systems* composed of subject, object, tools/mediating artifacts, community, rules, and division of labor. In [[ai-education|AI in education]], activity theory is used both as an **analytic lens** (to understand how AI reshapes the activity systems of teaching, learning, and research) and as a **design tool** (to diagnose systemic contradictions and redesign interventions). It frames AI systems — [[generative-ai|generative AI]] included — as *mediating artifacts* that reconfigure the division of labor, rules, and community of educational activity, for better and worse.

## Questions to Consider

- Activity theory sees learning not as individual cognition but as a collective system of subject, tools, rules, community, and division of labor. If you bring a new AI tool into a classroom, which of these do you expect to change — and which to stay stubbornly the same?
- A key idea is that contradictions within an activity system are the driving force of development, not bugs to be eliminated. Can you think of a tension in your own work or study that actually pushed you to change how you did things?
- Activity theory reframes a [[teacher-role|teacher]]'s adoption of AI as a property of the whole system — norms, rules, workload distribution — rather than just individual attitudes. What systemic reasons might explain why a capable teacher resists a genuinely good AI tool?
- When AI takes over tasks, it reconfigures who does what, shifting the division of labor between students, teachers, and tools. What cognitive work in your own context has quietly moved from humans to machines — and who noticed?
- Because each discipline functions as its own activity system, the same AI tool can produce different outcomes across subjects. Why might a tool that transforms writing classes barely change a math class, or vice versa?
- Activity theory is used both to analyze how AI reshapes teaching and to design interventions that fix the tensions it exposes. How might seeing your own teaching or study practice as an activity system change how you diagnose a problem?

## Introduction

## The concept

Activity theory descends from Vygotsky's and Leontiev's cultural-historical psychology (with later development by Engeström) and is a central strand of the broader [[sociocultural-learning|sociocultural]] tradition. Its core claim is that human activity is not reducible to individual cognition or isolated tool use; it is a **collective, object-oriented, tool-mediated system**. Engeström's canonical model of an activity system comprises six interacting elements:

- **Subject** — the individual or group whose agency is the point of view of the analysis (e.g., a student, a teacher, a department).
- **Object** — the motive or goal toward which activity is directed; the "raw material" that the activity transforms.
- **Tools / mediating artifacts** — the instruments, technologies, signs, and language through which the subject acts on the object.
- **Community** — the group that shares the object and constitutes the social context of the activity.
- **Rules** — the explicit and [[social-norms-ai-use|implicit norms]], conventions, and regulations that govern activity.
- **Division of labor** — how tasks, power, and responsibility are distributed across the community.

A defining feature is **contradiction**: activity systems contain historically accumulating structural tensions (within an element, between elements, or between an old and a newly introduced element/tool). Contradictions are not bugs to be eliminated but the *driving force of development* — when aggravated, they prompt participants to question and deviate from established norms, opening the way for expansive transformation (Engeström, 2001).

The tools slot is the one generative AI strains. A 2026 sociocultural essay argues that an [[llm|LLM]] both mediates the activity and generates contingent contributions that reshape its trajectory, so calling it a tool understates its influence while calling it a collaborator attributes intentionality, accountability and community membership it does not have ([[generative-ai-mediational-agent-sociocultural-2026|Warschauer, Tate and Ritchie, 2026]]). Their *mediational agent* sits in the tool position without holding a position in the community, which means the division of labor has to be analyzed around contributions and not only around instruments.

## Why activity theory matters for AI in education

AI introduces new **tools/mediating artifacts** into existing educational activity systems, which produces both opportunities and contradictions. Activity theory gives AIED research a vocabulary and method for analyzing these changes:

- **AI as a mediating artifact that reconfigures the division of labor.** AI systems do not simply transmit information; they take over tasks, change who does what, and redistribute cognitive work across humans and machines. Studies use activity theory to examine how AI shifts the division of labor between students, teachers, and tools — e.g., in collaborative writing or tutoring — and what this means for [[agency|human agency]].
- **The labor redistributes faster than the rules change.** A [[meta-analysis-systematic-review|scoping review]] of 53 HCI studies of LLMs in family education found systems producing materials, structuring dialogue, interpreting context and connecting families to outside knowledge, while [[parents-and-families|parents]] kept the reviewing, adapting and deciding; verification and repair work went undocumented ([[llm-family-education-activity-theory-2026|Luo et al., 2026]]). Rules governing participation were mostly anticipated rather than enacted, the mismatch between a new tool and an unchanged rule set that the framework predicts.
- **Analyzing teacher adoption and [[educational-development|professional development]].** Activity theory reframes teacher uptake of AI as a property of the whole activity system (community norms, rules, division of labor, [[governance|institutional]] expectations) rather than of individual attitudes alone. [[quantitative-research|Quantitative]] work [[activity-theory-teachers-adoption-ai-sem-2026|models the six AT components as measurable constructs]] predicting teachers' intention to adopt AI; [[qualitative-research|qualitative]] work [[lee-anson-k12-teachers-ai-activity-theory|documents teachers' sixfold sentiments]] (unsuitable, impersonal, imperfect, uncertain, assisting, inevitable); and intervention work [[activity-theory-teacher-pd-ai-agent-design-2026|uses CHAT to diagnose and redesign]] teacher professional development, treating disengagement as a rational response to need-thwarting systems.
- **Norm change and systemic disruption.** Because AI introduces a new tool into the activity system, it generates contradictions with existing rules and norms. Studies of students' GenAI use [[ai-disruption-engineering-education-chat-2026|show how new implicit rules emerge]] as students adapt — transforming norms around self-direction, learning objectives, the teacher's role, and [[ethics|ethics]].
- **Anchoring [[learning-analytics|learning analytics]] and measurement.** Activity theory can ground the *design* of analytics by mapping measurement facets onto activity-system elements. A CHAT-anchored analytics pipeline [[chat-anchored-learning-analytics-ai-literacy-2026|maps temporal participation, discourse quality, and concept sophistication to CHAT elements]] to detect early at-risk participation in small discussion-based classes.
- **Disciplinarity and cross-context variation.** Because activity systems are historically and culturally situated, activity theory explains why the same AI tool produces different outcomes across disciplines and contexts — each discipline functioning as an activity system with its own rules, community, and division of labor [[jiang-genai-activity-theory-disciplines-2026|(e.g., differences in undergraduates' GenAI use and disclosure across academic domains)]].
- **One tool, two activity systems, uneven penetration.** Among ten mathematics academics analyzed through CHAT, GenAI stayed a peripheral tool in the research activity system while reshaping the teacher's role toward mediator of [[critical-thinking|critical reasoning]] in teaching, with adoption spreading through student use and peer networks rather than [[governance|institutional]] policy ([[genai-runaway-object-math-higher-ed|Bakogianni et al., 2026]]).
- **GenAI in licensure examination preparation is an activity system under strain.** [[mensah-genai-licensure-exam-prep-ghana-2026|Mensah et al. (2026)]] interviewed 12 Ghanaian pre-service teachers about preparing for the teacher licensure examination and found GenAI treated as one resource alongside lecture notes, peers, and institutional expectations rather than a replacement for preparation. The activity-theory lens surfaced tensions over verification, trust, and the division of labor in study groups, while the authors keep those tensions as participant reports rather than proof of systemic transformation.

## Activity theory and related frameworks

Activity theory sits within the [[sociocultural-learning|sociocultural]] family and is often paired with, or contrasted against, other frameworks: **[[distributed-cognition|distributed cognition]]** and **[[situated-learning|situated learning]]** share its emphasis on context and mediation; **[[community-of-inquiry|community of inquiry]]** and **communities of practice** share its collective orientation; and **technology-acceptance** models (e.g., [[technology-acceptance-model|TAM]]) offer a contrasting, more individual-belief account of adoption. Activity theory critiques that account for flattening the collective and structural dimensions. In AIED research, activity theory is frequently combined with other theories — e.g., paired with [[self-determination-theory|Self-Determination Theory]] in teacher-PD intervention design, or with ecological systems theory in situated-AI-ethics frameworks [[raffaghelli-situated-ai-ethics-2026|(Raffaghelli et al., 2026)]].

Activity theory is one of the systems traditions [[learning-environments-as-systems|learning environments as systems]] draws on. Its activity system — subject, object, tools, community, rules, division of labor — is the most fully specified parts-and-interactions model, and its insistence that contradictions drive development makes it a diagnostic instrument, not only a description.

## Key research themes

A purpose-built generative AI teaching assistant in business courses mediated self-directed learning and redistributed feedback work between students and lecturer. [[gedera-reshaping-business-education-activity-theory-2026|Gedera and Griffiths (2026)]] used activity theory and an explanatory sequential mixed-methods design at Auckland University of Technology, combining surveys, interviews and reflective field notes. Students reported faster formative feedback, scaffolded understanding and greater autonomy; the lecturer described relief from repeated feedback rounds. Uneven feedback quality and difficulties for non-native English speakers also appeared. It is one institution and one tool.

- **How AI redistributes the division of labor** in teaching, learning, and research activity systems.
- **Systemic contradictions** as drivers of norm change and expansive transformation in AI-augmented education.
- **Teacher adoption and professional development** as activity-system (not merely individual) phenomena.
- **Disciplinary and cross-cultural variation** in AI use, explained by differences in activity systems.
- **Theory-anchored learning analytics** that ground measurement in activity-system elements.
- **The object of AI-mediated activity** — whether the object of learning shifts from mastery to output, and what that means for [[learning-gains|learning outcomes]].

## Implications for Practice

For designers and educators, activity theory counsels looking beyond the AI tool itself to the whole activity system it enters: the rules that govern acceptable use, the community and its norms, the division of labor between human and machine, and the object/motive of the activity. Sustainable AI integration requires *redesigning the system* — addressing contradictions, updating norms, and rebalancing roles — not merely supplying better tools or individual training. For researchers, activity theory offers a rigorous unit of analysis (the activity system, not the individual) and a method ([[formative-assessment|formative]] intervention, contradiction analysis) for studying and shaping AI's role in education.

## Common Misconceptions

**"A teacher's adoption of AI is a question of individual attitude."** Activity theory reframes it as a property of the whole activity system — subject, tools, rules, community and division of labor — so resistance is frequently a rational response to a system that has not changed. A teacher who declines a tool that adds work, redistributes their attention badly, or conflicts with departmental norms is reading the system correctly; attitude [[self-report-measures|surveys]] will record that as a disposition and miss the cause.

**"If you change the teacher's beliefs, the practice will follow."** The unit of change is larger than the person. Interventions that alter norms, workload distribution and shared rules change practice more reliably than those aimed at individual conviction, because the object of the activity is produced collectively. This also explains why individually enthusiastic adopters revert when their department does not move with them.

**"Activity theory is a descriptive lens with no design consequences."** It directs design at the contradictions between elements of the system — the tool that conflicts with the rules, the division of labor that conflicts with the object — which is where change is actually levered. A lens that locates contradictions is giving you a place to intervene, not merely a vocabulary.
