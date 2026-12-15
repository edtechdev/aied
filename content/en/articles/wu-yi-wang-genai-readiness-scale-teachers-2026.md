---
title: "Development and validation of a generative AI readiness scale for K-12 teachers: knowledge, beliefs, practice and the regulation of cognitive offloading"
created: "2026-11-29T08:24:53-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
authors: ["Wu, J.", "Yi, H.", "Wang, Z."]
published: "2026"
venue: "Frontiers in Psychology, 17, Article 1998250"
source_url: https://doi.org/10.3389/fpsyg.2026.1998250
doi: "10.3389/fpsyg.2026.1998250"
sources: ['raw/papers/wu-yi-wang-genai-readiness-scale-teachers-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [instrument development]
page_kind: [evaluation]
level: [k 12, primary education, secondary]
audience: [researchers, administrators, faculty developers, assessment designers]
discipline: [teacher education]
technology: [generative-ai]
pedagogy: [self-efficacy, metacognition, motivation]
assessment: [educational-measurement, self-report-measures]
methods: [quantitative-research]
foundations: [teacher-ai-competency, ai-literacy]
ethics: [automation-bias]
connected_concepts: [teacher-ai-competency, educational-measurement, ai-literacy, cognitive-offloading, self-efficacy]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Wu, Yi, and Wang developed the [[generative-ai|Generative AI]] Readiness Scale for Teachers (GAIRS-T) with 284 Chinese [[k-12|K-12]] teachers, reducing 47 candidate items to 18 that measure six dimensions: AI understanding, [[self-efficacy|instructional self-efficacy]], perceived educational value, instructional application, human–AI task division and critical agency. The six-factor model fitted well and beat every model that merged adjacent dimensions, and the scale's distinctive claim is that readiness should include how a teacher regulates [[cognitive-offloading|what is delegated to GenAI and what is checked afterwards]]. Critical agency showed the strongest association with self-reported verification, and the total score was essentially unrelated to dependence anxiety, technostress or habitual over-reliance. The authors argue the existing [[teacher-ai-competency|teacher AI competency]] instruments measure knowledge, confidence and acceptance but give schools no purchase on regulation.

Most teacher AI-readiness instruments were built for a world where adoption was the question: how much does this teacher know, how confident are they, do they intend to use the tool. Once the tools are in use, the consequential questions shift to what the teacher hands over and whether they check what comes back.

## Key Findings

- **Eighteen items, six dimensions, and a well-fitting structure.** The confirmatory model met conventional fit thresholds, and every model merging adjacent dimensions fitted significantly worse.
- **A general factor dominates, but dimension scores add information.** The bifactor general factor accounted for 88.2% of total-score variance, yet every dimension score added reliable variance beyond it, so the scale is best used as a six-score profile.
- **Critical agency is the dimension tied to checking.** It correlated 0.38 with self-reported verification of AI output, against 0.25 for instructional self-efficacy, though the advantage was small and did not survive correction.
- **Readiness was not the inverse of anxiety or dependence.** The total score correlated 0.09 with concern about classroom GenAI use, 0.02 with dependence anxiety, 0.03 with technostress and 0.08 with habitual over-reliance.
- **Careless responding changed the answer.** Across all 509 respondents who reached the readiness items the total score correlated 0.35 to 0.43 with the inhibitory states; in the screened analytic sample the correlations were 0.02 to 0.09.
- **More experience meant higher readiness but no more than a step.** Teachers with more than a year of GenAI use averaged 4.13 and 4.20 against 3.86 for both shorter categories, a small but significant difference.

## Building the instrument

Items were written from three literatures, [[ai-literacy|AI literacy]], teachers' competence and value beliefs, and the [[metacognition|metacognitive regulation]] of [[cognitive-offloading|cognitive offloading]], then screened from a 47-item pool to 28 by content audit and item analysis. The survey ran from 8 to 20 July 2026 through teachers' professional networks, and teachers with no GenAI experience were branched out before the readiness items, so the scale describes teachers who have used the tools.

Of 622 [[self-report-measures|questionnaires]], 509 reached the readiness items and 284 survived screening. That screening is unusually aggressive and the authors report why: 141 respondents (27.7%) failed an embedded instructed-response item, 98 (19.3%) gave identical answers to every Likert item, and the median longest run of identical consecutive responses was 31 items. The 225 exclusions are not a footnote. Among excluded respondents, the total readiness score correlated 0.67 to 0.76 with the four inhibitory states, and 52.4% gave the same rating to all 18 items, which is the signature of straight-lining rather than of a construct relationship.

The analytic half was split for exploratory and confirmatory work, with Rasch analysis, [[educational-measurement|measurement]] invariance across four teacher subgroups, and criterion measures including behavioral intention, perceived student benefit, perceived policy support and a single self-reported verification item. The exploratory solution retained six factors against the five that parallel analysis suggested, and the six-factor solution carried into confirmatory testing where the merges of value with application and with self-efficacy both fitted significantly worse.

## What readiness does and does not predict

All dimensions correlated positively with the positive criteria: behavioral intention 0.52 to 0.79, perceived student benefit 0.37 to 0.65, perceived policy and school support 0.44 to 0.67, and self-reported verification 0.25 to 0.38. That is the pattern an instrument needs to show, and it is where most validation studies stop.

The more interesting test is against the inhibitory states, where the authors hypothesized that an independent account (readiness and inhibition are separate) would beat a bipolar one (readiness is the absence of anxiety). The data favored independence: no correlation with concern, dependence anxiety, technostress or habitual over-reliance exceeded 0.16 in absolute value, and the total score's correlations with them sat near zero. Readiness and [[anxiety-and-stress|worry]] about the technology are not two ends of one dimension in these data.

The critical-agency result is the one the instrument is built to defend, and the authors are appropriately modest about it. Critical agency shared 14.6% of its variance with verification against self-efficacy's 6.5%, a difference of 0.13 whose interval crossed zero after correction. Their reading is that monitoring and confidence are loosely coupled rather than that critical agency is the stronger predictor, which matters because it means the scale should not be used to rank teachers on a single "readiness" number.

## What this means for practice

- **Administrators.** Use the six dimension scores as a profile rather than a total. The general factor absorbs 88.2% of the variance, but the regulation dimensions are where the actionable differences sit.
- **Faculty developers.** Target the two regulation dimensions, human–AI task division and critical agency, since they are the ones built to predict whether a teacher checks output; knowledge and confidence scales cannot tell you this.
- **Instructors.** Treat the division of work as a design decision made before generation and verification as a separate decision after it; the scale measures them as separate dimensions because a teacher can divide consistently and still check unevenly.
- **Researchers.** Screen for careless responding before testing structural hypotheses. In this sample the same correlations moved from 0.35–0.43 to 0.02–0.09 depending on the screening rule.
- **Assessment designers.** Read readiness as a profile, and do not infer low anxiety from high readiness or the reverse.

## Limitations

- The sample was a convenience sample from professional networks, 95.8% concentrated in one province, predominantly female, with few preschool and vocational teachers; independent validation is the authors' stated next step.
- All measures were self-reports from a single questionnaire, which may inflate associations among dimensions and with the positive criteria.
- Verification was a single self-reported item, so the criterion evidence for the regulation dimensions awaits behavioral measures of checking.
- The ratio of participants to free parameters in the six-factor model was 5.57, and the gender comparison in the invariance analysis rested on 62 men.
- The design was cross-sectional, so neither the differences by GenAI experience nor the associations with verification support causal interpretation.

## Citation

Wu, J., Yi, H., & Wang, Z. (2026). [*Development and validation of a generative AI readiness scale for K-12 teachers: knowledge, beliefs, practice and the regulation of cognitive offloading*](https://doi.org/10.3389/fpsyg.2026.1998250). *Frontiers in Psychology, 17*, Article 1998250.
