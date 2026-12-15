---
title: "Design and Perceptions of a Science Conversation-based Assessment with AI Agents"
created: "2026-12-02T03:35:00-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
pedagogy: [scaffolding]
technology: [conversational-ai, llm, pedagogical-agent]
assessment: [authentic-assessment]
methods: [usability-research]
sources: ['raw/papers/andrews-todd-science-conversation-assessment-ai-agents-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [user study]
discipline: [science education]
level: [secondary, k 12]
audience: [assessment designers, assessment professionals]
page_kind: [evaluation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Andrews-Todd et al. (2026) describe the Weather Task, a conversation-based science assessment: two AI agents question [[secondary-education|high school]] students about storm formation while three background agents monitor and aggregate the dialogue. Thirty-seven students completed it in a recorded virtual session and were then interviewed about clarity, design, and the agents. Most responded positively; a minority found the agents unrealistic. The study measures no learning and no scoring accuracy.

## Key Findings

1. **Students could use the task and liked how it looked.** Most reported sufficient information (78%) and liked the overall design (75%), calling it clean and easy to navigate.
2. **Confusion sat in the science, not the interface.** The Total Totals Index and the data analysis were the named confusions; fixes requested concerned layout, text volume, and navigation.
3. **The agents helped but did not convince.** 72% reported a positive interactive experience and 85% comfort typing in the chat box, yet some found the agents unrealistic, citing repeated questions and a barely present peer agent.
4. **AI dialogue was the part students could not map onto school.** 53% said the task was unlike their classroom activities, naming AI-mediated conversation as the novel element; 47% found it similar, citing familiar features like videos.
5. **[[technology-acceptance-model|Perceived usefulness]] was high and untested.** 94% said the task helped them learn about weather concepts, a judgment offered in an interview rather than a measured gain.
6. **Five themes, two categories.** [[usability-research|Usability]] covered information clarity and task design; perception covered agent interaction, engagement with content, and classroom relevance.

## How the task elicits evidence

The design pairs evidence-centered design with the AutoTutor framework for dialog and teaching tactics, using theory-driven speech acts so each conversational move yields interpretable evidence of reasoning. Six sections move students from a storm-formation module with video and concept map, through station selection, index calculation, and a prediction justified in writing, to a social media post on storm risk. Dr. Garcia, a scientist, and Art, a student peer, carry the conversation; a watcher, a formative assessor, and a [[summative-assessment|summative]] assessor keep turns on rules, categorize responses, and aggregate evidence against Next Generation Science Standards expectations.

## What the study collected

Thirty-seven high school students were recruited through a digital flyer, representing all grade levels (9th (13), 10th (5), 11th (9), 12th (10)), female (13) and male (24) students, White (8), Hispanic or Latino (9), Black (3), Asian (14) and two or more races (3) backgrounds, with GPAs between 2.7 and 4.3. Each joined a virtual session with a facilitator and observer, cameras off, screen recorded, lasting about 90 minutes: an hour of task, then a structured interview of 12 multi-part questions on clarity, helpfulness, confusing elements, and the agents.

Responses went into three spreadsheets by interview section and were coded with an [[llm]]-enhanced thematic analysis in enterprise Bing Copilot. A researcher checked the first code set against students' answers, collapsed over-narrow themes, and re-coded every response.

## What the perceptions do and do not establish

The usability story is a prototype story: students got through the task, liked its appearance, and asked for more color, less text, a bigger font, and working back navigation. Where they lost the thread was the assessment's own technical content: the index and the data analysis.

Students were comfortable in the chat and credited the agents with explaining errors and pushing for revision, which is the intended behavior; what they doubted was authenticity. The authors propose [[llm-training-and-fine-tuning|fine-tuning]] for more human-like qualities and name the studies still needed: learning outcomes, a larger sample, and co-design with educators. Nothing here shows the task measures science reasoning accurately or that the background assessors agree with human raters.

## What this means for practice

- **Assessment designers.** Probe the assessment's content, not just its interface: confusion here sat in the index and the data analysis, and a conversational task needs that fluency before dialogue can produce usable evidence.
- **Assessment professionals.** Read positive perception percentages as an acceptability floor: a task students enjoy can still fail to elicit the reasoning it was built to score.
- **Researchers.** Reuse the coding procedure — fixed protocol, spreadsheets by interview section, a human check on the first code set, a re-code against collapsed themes — and add the reliability reporting it omits.

## Limitations

The study is small and self-selected: 37 volunteers from one organization's website, one task, one domain, no comparison group, and no outcome beyond what students said while a facilitator watched and the screen was recorded, a setting that invites polite feedback. Nor does the paper say how the percentages were computed or how many responses fell into each theme, so the figures are rough proportions rather than rates.

Three teachers reviewed the instrument for curricular alignment, but nothing tests whether the summative assessor's aggregation matches human judgment of the same work, or whether the agents behave consistently across students. Until those studies exist, the Weather Task is a promising design with a favorable reception, not a validated assessment.

## Citation

Andrews-Todd, J., Lee, J., Cisterna, D., Song, Y., Graf, E. A., & Jiang, Y. (2026). *Design and Perceptions of a Science Conversation-based Assessment with AI Agents*. Proceedings of the International Conference of the Learning Sciences (ICLS) 2026, 1378-1382.
