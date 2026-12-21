---
title: "Enhancing knowledge gain in virtual learning teams: the role of AI explainability, team cohesion, and perceived virtuality"
created: "2026-12-21T07:05:11-05:00"
updated: "2026-12-21T07:05:11-05:00"
published: "2026-05-28"
type: article
authors: ["Mehdi Darban"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-14048-3"
source_url: "https://doi.org/10.1007/s10639-026-14048-3"
evidence_context: educational
page_kind: [evaluation]
research_method: [longitudinal study, survey]
methods: [quantitative-research, longitudinal-research]
discipline: [business education, learning sciences]
level: [graduate, higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [self-regulated-learning, collaborative-learning]
technology: [conversational-ai, generative-ai]
assessment: [learning-gains]
ethics: [explainable-ai]
sources: ["raw/papers/darban-enhancing-knowledge-gain-virtual-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [collaborative-learning, conversational-ai, explainable-ai, feedback, generative-ai, group-work, higher-ed, human-ai-collaboration, learning-gains, longitudinal-research, metacognition, quantitative-research, self-regulated-learning, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Darban (2026) asks whether learners' perceptions of [[explainable-ai|AI explainability]] predict [[learning-gains|knowledge gain]] in virtual project teams, and whether team cohesion and perceived virtuality strengthen that association. Using [[self-regulated-learning|self-regulated learning]] as a conceptual lens, the study follows MBA students at a public university in the Midwestern United States in [[collaborative-learning|collaborative learning]] teams across a semester-long course in which ChatGPT, a [[conversational-ai|conversational AI]], served as a team member; the teams worked in a form of [[human-ai-collaboration|human-AI collaboration]]. In this [[longitudinal-research|longitudinal]], multilevel [[quantitative-research|quantitative]] design, teams were surveyed at three time points. Perceived explainability was positively associated with knowledge gain, and the association was stronger in more cohesive and more highly virtual teams. The author treats explainability as a learner-side perception rather than a technical property, and does not measure self-regulation or objective learning directly. The contribution is to locate the value of [[generative-ai|generative AI]] in the clarity of its communication and in the team conditions that let learners use it.

## Key Findings

1. Learners who perceived ChatGPT's explanations as more understandable and interpretable reported greater knowledge gain.
2. Higher team cohesion strengthened the positive association between perceived AI explainability and knowledge gain.
3. Higher team perceived virtuality also strengthened that association, making clear AI explanations more consequential in more virtual teams.
4. Perceived knowledge gain was positively associated with students' intention to continue learning.
5. Baseline prior MIS knowledge and prior teamwork experience did not differ significantly across course sections or team sizes.

## How explainability is supposed to work

Darban frames perceived AI explainability as a learner-side judgment that ChatGPT's reasoning and outputs are understandable, interpretable, and transparent enough for task use. It is distinct from system-level explainability. The proposed mechanism runs through [[metacognition|metacognitive]] engagement: when students can see how a suggestion was produced, they can judge its relevance, connect it to prior knowledge, and apply it during team tasks. Self-regulated learning and volitional control motivate why such support should matter in settings with limited instructor presence, but the author states plainly that the study does not measure goal setting, self-monitoring, strategy adaptation, or shared regulation. The mechanism is therefore a plausible interpretation of the observed association, not a tested pathway. Likewise, the paper does not show that ChatGPT was objectively more explainable; it shows that learners who perceived it as such reported more learning.

## Team conditions that amplify the association

Two team-level moderators are the study's main addition. The multilevel model finds that team perceived virtuality moderates the explainability-knowledge gain link (β = 0.29, p < 0.01), and team cohesion moderates it in the same direction (β = 0.31, p < 0.01). The interpretation is compensatory: in highly virtual teams, reduced immediacy and fewer chances for spontaneous clarification make clear AI explanations a substitute for absent human guidance. In cohesive teams, members are more willing to discuss, question, and integrate AI output, so the same perceived clarity yields more learning. The results fit work on [[trust]] in AI-supported teams and on how teams use [[feedback]], but the design cannot separate these explanations from alternatives such as selection or shared motivation. Both moderators were aggregated to the team level after agreement checks (rwg(j) = 0.75 and ICC(1) = 0.51 for perceived virtuality).

## Evidence and what the study adds

The sample comprises 348 students in 48 teams, surveyed at Week 1, Week 8, and Week 16. Perceived AI explainability predicts perceived knowledge gain (β = 0.47, p < 0.001), and perceived knowledge gain predicts intention to continue learning (β = 0.42, p < 0.001 in the text; the results table reports 0.24). Pseudo-R2 is 0.41 for the knowledge gain model and 0.25 for the intention model. The CFA fits well (χ²/df = 1.25, CFI = 0.96, SRMR = 0.03), and common method bias tests found the largest Harman factor at 11.6% of variance. The null model ICC was 68%. What the study adds is a [[higher-ed|higher education]] test of AI as a team member over a semester, rather than a lab study of individual use. It measures change as a pre-post difference, not a growth curve, so the question about change over time is addressed only by the difference score.

## What this means for practice

- **Instructors.** Treat ChatGPT as a team member only with structured [[group-work|group work]] around it: require teams to explain back AI suggestions, interrogate reasoning, and decide together what to adopt. Team-building matters alongside tool access.
- **Instructional designers.** Build collaborative tasks that make AI reasoning visible and discussable, and give virtual teams explicit clarification routines, because reliance on AI explanations rises as perceived virtuality rises.
- **Educational technology developers.** Prioritize interaction features that make reasoning visible, use examples, and give transparent feedback; the study links perceived explainability to learning, but it did not test which interface features produce that perception.
- **Institutions.** Provide AI training and collaboration infrastructure, but evaluate such initiatives with objective learning measures rather than satisfaction or self-reported gain alone.
- **Researchers.** Extend the design with human-only comparison teams, direct measures of self-regulation, and objective performance outcomes; also resolve the reporting inconsistency between the abstract and method participant counts.

## Limitations

- The sample is MBA students in one MIS course at a public university in the Midwestern United States, and the study did not compare human-only teams with AI-supported teams.
- Self-regulated learning and volitional control are conceptual lenses only; self-monitoring, planning, reflection, persistence, and shared regulation were not measured.
- Explainability was measured as a learner perception, with no manipulation of system-level explanation features, so claims about technical transparency are out of scope.
- Knowledge gain and intention are self-reported, with gain modeled as a Time 1 to Time 3 difference rather than a full repeated-measures growth model; objective performance was not assessed.
- The abstract reports 344 MBA students while the methods report 348 who completed all three phases (of 378 enrolled), an inconsistency that complicates sample reporting.
- Team-level estimates rest on 48 teams, which limits the precision of the cross-level interaction tests.

## Citation

Darban, M. (2026). [Enhancing knowledge gain in virtual learning teams: the role of AI explainability, team cohesion, and perceived virtuality](https://doi.org/10.1007/s10639-026-14048-3). Education and Information Technologies, 31(14), 6227-6254.
