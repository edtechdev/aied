---
title: "Implementation of AI in career counselling for university students: a systematic review"
created: "2026-12-21T14:27:52-05:00"
updated: "2026-12-21T14:27:52-05:00"
published: "2026-03-13"
type: article
authors: ["Yerbol Sarmurzin", "Askar Azhenov", "Ainash Kudysheva", "Bayan Ualikhanova", "Indira Saparbekova", "Akan Besbayev"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1787689"
source_url: "https://doi.org/10.3389/feduc.2026.1787689"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, instructors, researchers]
foundations: [agency]
pedagogy: [career-development-and-readiness]
technology: [generative-ai, recommender-systems-and-learning-paths]
ethics: [automation-bias, explainable-ai]
institutions: [governance]
sources: ["raw/papers/sarmurzin-implementation-career-counselling-university-students-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [agency, automation-bias, career-development-and-readiness, critical-ai-literacy, empathy, explainable-ai, generative-ai, governance, human-in-the-loop-ai, meta-analysis-systematic-review, privacy, recommender-systems-and-learning-paths, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Sarmurzin et al. (2026) synthesize 43 studies of AI in [[higher-ed|university]] [[career-development-and-readiness|career counseling]] and ask which systems were implemented, what they report, and where the evidence is weakest. The review follows PRISMA guidance, searches Web of Science, Scopus and ERIC, appraises quality with the Mixed Methods Appraisal Tool, and uses thematic narrative synthesis because the designs are too heterogeneous for [[meta-analysis-systematic-review|meta-analysis]]. It finds three typologies: [[generative-ai|generative]] chatbots that scale round-the-clock advice, predictive models that forecast employability, and [[recommender-systems-and-learning-paths|recommender ecosystems]] that map students to pathways. Through Career Construction Theory and platformization, the authors read these systems as widening access while threatening student [[agency]]: students may accept opaque suggestions instead of constructing a vocational identity, an [[automation-bias|automation bias]] risk tied to the absence of [[explainable-ai|explainable]] models and platform [[governance]]. Most included studies are cross-sectional and many are prototypes, so the evidence does not support causal claims about long-term outcomes; the authors argue that AI should augment human counselors rather than replace them.

*This page summarizes a review. It reports no new primary data: the authors synthesize 43 studies from 2015 to 2025 into three typologies and interpret them through Career Construction Theory and platformization.*

## Key Findings
1. AI implementations in university career services cluster into three typologies: generative chatbots, predictive analytics, and recommender ecosystems.
2. Chatbots widen round-the-clock access to basic guidance but encounter trust barriers and a limited sense of empathy.
3. Predictive models forecast employability and role fit but depend on transparent, explainable outputs.
4. Recommender ecosystems personalize pathways from institutional data and risk steering students toward historically popular routes.
5. The evidence base is dominated by cross-sectional designs and prototypes that lack longitudinal validation.
6. Hybrid models pairing AI with human counselors are reported as the most successful and most trusted.

## How the review was assembled
The search, run between December 5 and December 25, 2025, returned 121 records from Web of Science, 189 from Scopus, and 45 from ERIC; forward snowballing added 10 more, and de-duplication in Covidence left 287 unique records. Two reviewers screened titles and abstracts and checked full texts against PICOS criteria, which restricted the sample to English-language publications. Screening left 43 studies. The Mixed Methods Appraisal Tool rated qualitative work as high quality but flagged absent control groups and mostly cross-sectional designs. Because designs and architectures were too heterogeneous for statistical pooling, the authors blended quantitative metrics with qualitative user evidence thematically.

## Three typologies of AI career support
Chatbots are the most studied type: over a dozen of the 43 studies examine them, and one experiment found a Self-Determination Theory based chatbot relieved career decision-making difficulties more than a non-theoretical one. Aspire Guide, an ensemble model, reported 94.12% accuracy, though the authors warn that accuracy on historical data can reinforce existing trends rather than encourage exploration. Predictive systems estimate placement or role fit: one classifier reached a recall of ~91% for employment in a student's desired field, CareerRec reported ~70% accuracy for role types among IT seniors, and C3-IoC charted skill gaps against job roles. Recommender ecosystems bundle assessment, labor market data, and advising; more than 70% of users in one evaluation found recommendations relevant, though others judged them generic.

## Agency, platform power and explainable algorithms
Career Construction Theory treats vocational identity as something students build, so an agent that supplies answers can short-circuit the reflection that builds it; the authors call this narrative truncation, alongside the automation bias risk of ceding epistemic authority to a fluent system. Platformization adds a structural concern: platforms act as gatekeepers whose recommendation logic can nudge students toward historically popular roles, narrowing exploration through what the authors call algorithmic determinism. Users also miss the human touch of a counselor, and [[empathy]] and supervision are hard to automate. The corpus favors hybrid designs: chatbots handle triage, counselors keep complex cases, and recommender outputs become boundary objects that students and counselors examine together. That requires [[trust]]-building moves such as disclosing AI status and citing sources, plus [[privacy]] protections and governance of data ownership and retraining.

## What the review adds
Against earlier reviews by Pandya and Wang (2024), Driesel-Lange et al. (2025), and Herath et al. (2024), this synthesis updates the picture for a shift from predictive tools to conversational agents and shows how ethical concerns play out in practice, such as interpretability safeguards inside predictive models. Four research directions follow from the appraisal: longitudinal and quasi-experimental studies of employment and vocational adaptability, tests of whether explanation interfaces build [[critical-ai-literacy|critical AI literacy]], algorithmic audits of recommender ecosystems, and comparisons of autonomous guidance against AI-augmented human counseling, a [[human-in-the-loop-ai|human-in-the-loop]] design question. Platform architecture is itself a governance instrument: choices about data rights, transparency, and training data shape guidance as surely as a curriculum.

## What this means for practice
- **Administrators.** Position AI as first-line triage inside a hybrid model, keep human counselors for complex and emotional cases, and fund platform governance, data rights, and algorithm review.
- **Instructors.** Ask students to treat AI career suggestions as claims to examine: why was a recommendation made, and how does it fit their own interests?
- **Educational technology developers.** Build explanations, citations, and clear AI disclosure into career chatbots and recommenders, with counselor dashboards for adjusting system rules.
- **Researchers.** Prioritize longitudinal and quasi-experimental designs, test whether explanation interfaces improve critical judgment, and audit recommender ecosystems for bias against marginalized students.

## Limitations
- Heterogeneous designs and qualitative evidence precluded a formal meta-analysis, and thematic categorization retains interpretive subjectivity.
- Only implementations for university students were included; general apps and LinkedIn features used outside studies were excluded.
- English-language eligibility may bias the review toward Anglophone models and miss localized implementations.
- The search through 2025 may have missed studies in a fast-moving field, and non-peer-reviewed sources were excluded.
- The review draws on empirical and conceptual literature and occasionally extends beyond what included studies directly address.

## Citation

Sarmurzin, Y., Azhenov, A., Kudysheva, A., Ualikhanova, B., Saparbekova, I., & Besbayev, A. (2026). [Implementation of AI in career counselling for university students: a systematic review](https://doi.org/10.3389/feduc.2026.1787689). Frontiers in Education, 11, 1787689.
