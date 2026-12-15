---
title: "Teacher Profiles in AI and Data Literacy: A Person-Centred Analysis"
created: "2026-12-11T09:12:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["López-Costa, M.", "Donate-Beby, B.", "Amo-Filvà, D."]
published: "2026-12-10"
venue: "Education Sciences, 16(12), 2128"
source_url: "https://doi.org/10.3390/educsci16122128"
doi: "10.3390/educsci16122128"
foundations: [ai-literacy, teacher-ai-competency]
technology: [learning-analytics]
methods: [latent-profile-analysis, quantitative-research]
discipline: [teacher education]
level: [secondary]
audience: [faculty developers, administrators, researchers]
research_method: [latent profile analysis]
page_kind: [evaluation]
sources: ['raw/papers/lopez-costa-teacher-ai-data-literacy-profiles-2026.md']
confidence: high
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** López-Costa et al. (2026) asked whether [[secondary-education|secondary teachers]] differ in how their [[ai-literacy|AI knowledge]], [[teacher-ai-competency|AI adoption]], concern about AI and data-use capability go together, not just in their averages. They [[quantitative-research|surveyed]] 372 teachers in Catalonia with five validated scales and sorted teachers into [[latent-profile-analysis|latent profiles]]. Most of the sample — about seven in ten — fell into one large group reporting moderate data use alongside low AI knowledge and adoption, while smaller groups were more specialized. Concern about AI barely separated the groups; what differed was knowledge, adoption and data capability. Notably, a small group strong in data use was not strong in AI, and the AI adopters were not data users, which the authors read as evidence that competence in one technology does not carry to the other. The profiles are an exploratory description of self-reported capability, not observed classroom practice, and missing answers mean the group boundaries should be treated cautiously.

## Key Findings

1. **Most teachers sit in one broad middle group.** About seven in ten reported moderate data use with comparatively low AI knowledge and adoption.
2. **AI fluency and data fluency are separate.** AI knowledge went with AI adoption more than with data use, and the profiles show the two capabilities dividing.
3. **A data-strong group was not AI-strong.** The data-intensive teachers reported the highest data use but only moderate AI knowledge and adoption.
4. **AI adopters were not data specialists.** The small group highest on AI knowledge and adoption reported only moderate data use, well below the data-intensive group.
5. **Worry about AI did not sort teachers.** Concern varied little across groups, so it does not explain why teachers differed.
6. **Support needs differ in kind.** A single AI workshop reaches the small group already adopting and leaves the large group, whose constraint is basic AI knowledge.
7. **The profiles are a starting point, not a diagnosis.** The authors call them exploratory and say any support strategy built on them needs independent evaluation.

## What was asked and how

The question was whether the pieces of teacher capability travel together. A school might assume that a [[teacher-role|teacher]] comfortable with data is also ready for generative AI, or that enthusiasm predicts adoption. The authors tested that by measuring five self-rated indicators in one survey: AI knowledge (self-rated ability on [[generative-ai|generative]] content-creation tasks), frequency of AI adoption, concern about AI, general data use, and applied data use.

The 372 teachers were a non-probability sample of secondary teachers in Catalonia, not a national census. Rather than averaging each indicator across the sample, the analysis looked for groups of teachers who share a profile across all five. The authors compared solutions with one to seven groups, checked how sharply teachers were classified, and re-estimated the chosen solution under a freer statistical model to see which groups held.

## What the five groups look like

The retained solution has five profiles, one much larger than the rest. The large group, labeled Emerging Integrators, combines moderate general and applied data use with comparatively low AI knowledge and adoption. Four smaller groups account for the remainder: a Low-Engagement group reporting little on every measure, Data-Oriented Users with stronger data scores and low AI scores, Data-Intensive Integrators with the highest data use and moderate AI, and AI-Oriented Adopters at the other end — strong AI knowledge and adoption, weaker data capability.

The asymmetry is the substantive finding. Within the data, AI knowledge went with AI adoption but only weakly with general data use, and the two data indicators moved together. So the preparedness question is not a single ladder. A teacher fluent with [[assessment|assessment]] spreadsheets or [[learning-analytics|dashboard data]] is not thereby fluent with generative tools, and a teacher experimenting with [[conversational-ai|chatbots]] may have little analytics practice. Concern about AI is close to flat across the groups, which rules it out as the main axis of difference.

The structure is also softer than a list of five types suggests. Two of the smaller groups shifted when the model was re-estimated with a freer covariance structure, and the authors call those groups provisional. The label for each profile summarizes [[self-report-measures|self-reported]] responses; the paper says directly that it does not establish observed classroom integration.

## What it means for support

For planning [[professional-training|professional learning]], the profiles argue for separate strands rather than one offering. [[teacher-education|AI training]] aimed at adopters will reach a small minority; the majority need basic generative-AI knowledge and hands-on use. Data training aimed at the data-intensive group will not help teachers whose constraint is AI knowledge. The Low-Engagement group may need a different approach again, since they report little on every dimension.

The paper is careful about the leap from survey to strategy. Profiles describe how indicators co-occur; they do not identify what causes a teacher to move, nor what support would work. The authors present the profiles as a starting point for designing targeted training and for evaluating it, and caution that any strategy built on them needs its own test.

## What this means for practice

- **Faculty developers.** Plan AI training and data-literacy training as separate strands. The largest group needs basic generative-AI knowledge and hands-on adoption, while a small group needs analytics depth that an AI workshop will not supply.
- **School leaders.** Do not assume one readiness level across staff. Expect a majority to be comfortable with data yet new to AI, and target the first AI sessions at that group.
- **Instructors.** Check your own profile honestly: comfort with data or with one tool is not the same as understanding how generative models produce output, which is what students need modeled.
- **Researchers.** Report specification sensitivity alongside fit, including covariance structure and missing-data handling, since two of these five profiles changed with the model.
- **Policymakers.** Fund separate AI and data-literacy strands in teacher professional learning, and evaluate them, because the profiles are descriptive and not a tested prescription.

## Limitations

- The study is cross-sectional and self-report, so it cannot show whether reported capability becomes classroom practice.
- The teachers were a non-probability sample from one region, so the shares describe this sample, not all secondary teachers.
- Nearly three in ten item responses were missing, and one fill-in value carried them forward, so the group boundaries are approximate.
- Two of the five profiles were sensitive to the statistical specification and are interpreted only provisionally.
- The comparison between candidate models rests on a single imputed dataset, so recovery under other missing-data treatments is untested.

## Citation

López-Costa, M., Donate-Beby, B., & Amo-Filvà, D. (2026). [*Teacher Profiles in AI and Data Literacy: A Person-Centred Analysis*](https://doi.org/10.3390/educsci16122128). Education Sciences, 16(12), 2128.
