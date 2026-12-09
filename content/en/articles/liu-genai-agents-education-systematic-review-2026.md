---
title: "GenAI-agents in education: a systematic review of macro-level trends, educational roles, theoretical foundations and future agendas"
created: "2026-12-05T06:12:03-05:00"
updated: "2026-12-05T06:20:00-05:00"
type: article
page_kind: [synthesis]
research_method: [literature review]
evidence_context: educational
level: [higher ed, k 12, adult learning]
audience: [researchers, faculty developers, instructional designers, educational technology developers, administrators]
foundations: [theories-and-frameworks, learning-design]
technology: [generative-ai, pedagogical-agent, conversational-ai, llm]
pedagogy: [self-regulated-learning, metacognition, scaffolding, icap-framework, motivation]
assessment: [process-oriented-assessment]
ethics: [trust-calibration, ai-use-disclosure]
institutions: [governance]
confidence: medium
sources: ['raw/papers/liu-genai-agents-education-systematic-review-2026.md']
source_url: "https://doi.org/10.1080/10494820.2026.2672562"
doi: "10.1080/10494820.2026.2672562"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-05"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---
> **Synthesis:** Liu and colleagues (2026) synthesize 33 empirical studies of [[generative-ai|GenAI]] agents in education published between 2022 and 2025, and find a field that is growing fast, dominated by [[higher-ed|higher education]] and quasi-experiments, and organized around four agent roles. The roles are [[pedagogical-agent|cognitive and epistemic support]], [[self-regulated-learning|self-regulatory support]], affective support, and [[ai-literacy|human-AI interaction]]. Self-regulatory support is the most studied; affective and interaction roles are thin. Three theory families explain the effects, and the authors close with a four-stage agenda that starts with [[trust-calibration|trustworthiness]] and ends with [[governance]]. The review is a map rather than a verdict: it reports no pooled effect size, applies no quality weighting, and says its findings are indicative trends rather than causal evidence.

## Key Findings

1. **Thirty-three studies, growing fast, and young.** The empirical base runs from 2022 to 2025, with output surging in 2024 and 2025 and clustering between March and October, which tracks model releases more closely than it tracks accumulated educational evidence.
2. **The sample is higher education plus quasi-experiments.** Randomized trials and longitudinal designs are rare, so most reported effects come from non-randomized comparisons.
3. **Four agent roles organize the field.** Cognitive-epistemic agents act as content producer, retriever and co-designer; self-regulatory support agents act as Socratic partner, learning guide and evaluator; affective support agents target emotion and wellbeing; human-AI interaction agents target how students work with the system.
4. **Each role maps to a competency.** Higher-order thinking, self-regulated learning, socio-emotional competence, and AI and data literacy respectively, which is the review's cleanest contribution to practice.
5. **Self-regulatory support is the most prevalent role.** Affective support and human-AI interaction are the least studied, so the roles with the strongest claims about feeling and about literacy have the thinnest evidence.
6. **Three theory families carry the explanations.** Cognitive and learning theory is the largest, motivational and affective theory centers on self-determination and goal theory, and adoption theory runs on TPACK and acceptance models.
7. **Coding was checked, not assumed.** Thirty-one of 33 studies were coded identically, the reliability coefficient was 0.94 against a 0.90 threshold, and the quality appraisal reached a Gwet's AC1 of 0.960.
8. **The agenda has four stages.** Trustworthiness and controllability now, contextual adaptation next, multi-agent co-teaching infrastructure after that, and governance last; dependency and weakened independent thinking are named as a long-term risk.

## What the review covers

The search followed PRISMA across Web of Science, IEEE and Scopus, restricted to peer-reviewed journal articles from 2022 onward that reported quantitative or quantitative-dominant empirical work. Conceptual papers and design proposals were excluded, which is the first thing to know about the sample: this review covers what has been tested, not what has been proposed. The final set is 33 studies.

Two features of the sample matter for anyone reading the results as a curriculum signal. The literature is dominated by [[higher-ed|higher education]], with quasi-experimental designs the norm and randomized trials and longitudinal studies rare. And the topic is young enough that the shape of the field is still the technology's shape: output surged in 2024 and 2025, clustering between March and October each year, which the authors read as a response to model releases rather than to accumulated educational evidence.

Coding was done by three reviewers independently, with agreement checked rather than assumed. Thirty-one of the 33 studies received identical coding, the reliability coefficient was 0.94 against a 0.90 threshold, and on the separate quality appraisal the reviewers agreed unanimously on 249 of 264 rating units, a Gwet's AC1 of 0.960. That is careful bookkeeping for a review of this size, and it is the reason the role taxonomy below can be treated as a description of the literature rather than as one author's impression of it.

## Four roles, and the one that dominates

The review sorts the empirical literature by what the agent does for the learner, and lands on four categories.

**Cognitive-epistemic agents** act as content producer, information retriever, and co-designer or planner, and they appear in research design, evidence-based inquiry, academic writing and complex problem solving. The claimed outcome is higher-order thinking: students evaluate, select and reconstruct what the agent produces, and the authors argue that this reconstruction, not the generation, is where the cognitive work happens.

**Self-regulatory support agents** are the most prevalent role in the sample. They work as Socratic reasoning partner, personalized learning guide, and feedback or evaluator, in online, self-paced and complex-task settings, and the claimed outcome is [[self-regulated-learning|self-regulated learning]]: monitoring, strategy regulation, persistence. Their value is described as procedural rather than substantive, since they steer the process rather than supply the knowledge.

**Affective support agents** are limited in number but clearly positioned: emotional regulation, wellbeing, anxiety and stress, functioning as companion or coach, aimed at socio-emotional competence and sense of belonging. The authors note the classification judgment involved, since some studies describe these agents as learning companions while the function is plainly wellbeing.

**Human-AI interaction agents** are also limited and are defined by the mode of interaction rather than the content: tutors, teaching assistants, cooperative partners, aimed at AI, digital and data literacy. Their contribution is described as regulating how the student works with the system, which is a different target from teaching a subject.

The distribution is itself a finding. The role that most directly concerns learning process, self-regulation, is the one with the most evidence, while the two roles that concern how students feel about and relate to the technology are the least studied. A field that is serious about [[ai-literacy|AI literacy]] and student wellbeing but has few empirical studies in either is a field with a gap between its stated aims and its tested claims.

## What the theory is doing

The theoretical base is organized into three domains rather than listed as an inventory. Cognitive and learning theory is the largest: cognitive load theory explains reduced extraneous load through stepwise prompts and reorganization, scaffolding theory explains adaptivity, the [[icap-framework|ICAP framework]] explains movement from passive to constructive engagement, and [[metacognition|metacognitive theory]] explains monitoring and reflection. Motivational and affective theory runs on self-determination theory for autonomy, competence and relatedness, with goal-setting and achievement-goal theory explaining persistence. Pedagogical knowledge and adoption is the third domain, where TPACK covers teacher education and technology acceptance models (TAM, UTAUT) cover intention to use.

The authors read the mix as a shift from tool-oriented questions toward process-oriented ones, and the reading is plausible, but the domains are also unevenly populated. Cognitive load and adoption models are doing most of the explanatory work, while the affective domain, whose agents are the least studied, is also the least theorized. A reader looking for a theory of why wellbeing agents work will not find one here.

## From local effect to system: the four-stage agenda

The closing section turns the reviewed studies' own future-work statements into a staged trajectory. The present stage is about controllability and trustworthiness: verifying outputs, mitigating bias and misuse, institutionalizing integrity rules. The near-future stage is contextual adaptation, moving from whether agents work to for whom and under what conditions, with larger samples, longer studies and replication. The medium- to long-term stage is multi-agent and cross-system infrastructure, human-AI co-teaching and co-learning. The long-term stage is governance and system-level transformation.

One caution in the present stage deserves to be quoted in substance rather than paraphrase: the reviewed studies warn that sustained reliance on generative agents may produce cognitive dependency and weaken independent thinking, and they treat this as a long-term risk requiring both [[learning-design|instructional design]] and regulation. That is the same concern the [[cognitive-offloading|offloading literature]] raises from the other direction, and it is notable that it appears here in the future-work section rather than in the results.

## Where this review is strong and where it stops

The strength is the empirical base and the reliability of the coding. Thirty-three studies is a workable sample for a role taxonomy, agreement was measured rather than asserted, and the resulting categories are close enough to how practitioners talk about agents that they can be used descriptively.

The limits are stated by the authors and are real. There is no quality weighting and no meta-analytic pooling, so the review can say a role exists and is studied, not that it works by how much. The included designs are mostly quasi-experimental and non-randomized, so effects reported in the underlying studies carry the usual selection threats. The role categories are explicitly not mutually exclusive, since many studies described agents doing several things at once, which means the taxonomy is an interpretive frame rather than a validated instrument. And by excluding conceptual work, the review cannot say much about designs that have been argued for but not yet tested, which is most of the interesting frontier.

## What this means for practice

- **Instructional designers.** Use the four roles as a design checklist rather than a product taxonomy. An agent asked to do cognitive, regulatory and affective work at once is doing what most of the literature describes, which is also why its effects are hard to attribute.
- **Faculty developers.** The strongest evidence base sits with self-regulatory support, so agent designs that prompt planning, monitoring and reflection are the ones with a literature behind them. Wellbeing and interaction roles are plausible but thinly evidenced, which matters when a vendor cites them.
- **Administrators.** Read the trajectory as a procurement schedule: current systems are being judged on trustworthiness and output verification, contextual adaptation is next, and governance questions arrive with multi-agent deployments. Buying for the present stage means buying verification, not autonomy.
- **Researchers.** The gap named in the review is the gap to fill: replication across disciplines and levels, longer designs, and randomized or well-controlled comparisons, since the current base is dominated by quasi-experiments in higher education.

## Limitations

- Thirty-three studies, peer-reviewed and quantitative-dominant only, from three databases and 2022 onward; conceptual and design work is excluded by construction.
- No quality weighting and no pooled effect size, so the review reports the existence and frequency of roles rather than their measured effect.
- The sample is dominated by higher education and by quasi-experimental designs; randomized and longitudinal evidence is described as limited by the authors themselves.
- The four roles are not mutually exclusive and were assigned by primary function, which the authors call a functional interpretive framework rather than validated constructs.
- The paper is a review of reviews' worth of primary studies, so any single study's result is reported here at second hand and without its own effect sizes.

## Citation

Liu, X., Tang, Q., Wu, W., Chen, X., & Wang, C. (2026). [GenAI-agents in education: a systematic review of macro-level trends, educational roles, theoretical foundations and future agendas](https://doi.org/10.1080/10494820.2026.2672562). *Interactive Learning Environments*. https://doi.org/10.1080/10494820.2026.2672562
