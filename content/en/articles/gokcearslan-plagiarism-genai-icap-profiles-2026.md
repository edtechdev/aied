---
title: "Profiling Students’ Plagiarism with Generative Artificial Intelligence Using the ICAP Framework"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/gokcearslan-plagiarism-genai-icap-profiles-2026.md"]
authors: ["Şahin Gökçearslan", "Filiz Mumcu", "Thomas K. F. Chiu", "Zsolt Lavicza"]
venue: "Behavioral Sciences"
doi: "10.3390/bs16122422"
source_url: "https://www.mdpi.com/2076-328X/16/12/2422"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, latent profile analysis]
methods: [quantitative-research, latent-profile-analysis]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, administrators, researchers]
foundations: [ai-literacy, critical-ai-literacy, reducing-ai-misuse]
pedagogy: [mindset, student-engagement]
technology: [generative-ai]
assessment: [academic-integrity, self-report-measures]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-26"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Gökçearslan, Mumcu, Chiu, and Lavicza (2026) ask how university students' use of [[generative-ai|generative AI]], their self-reported [[ai-literacy|AI literacy]] and [[mindset|growth mindset]], and their judgments about [[academic-integrity|academic misconduct]] co-occur within the same learner. In a cross-sectional survey of 337 undergraduates in Türkiye, they summarized 15 reported usage purposes into four components and then ran a [[latent-profile-analysis|latent profile analysis]] on nine indicators drawn from [[self-report-measures|self-report scales]] and those components. The best-supported solution described three provisional groups. A Moderate Foundational profile reported middling literacy and narrow, largely foundational use, while a small Broad Multi-Purpose profile reported higher literacy, broader use and the weakest endorsement of plagiaristic AI scenarios. The third group, an Elevated Reliance and Misconduct-Endorsement profile, combined lower literacy and mindset with the strongest endorsement of AI-augmented writing and plagiaristic use. The authors use the ICAP framework as an interpretive lens, and they present the profiles as hypotheses about [[student-engagement|student engagement]] rather than evidence of misconduct.

## Key Findings

1. **Three profiles fit best in this sample.** A three-group latent profile model on nine indicators was selected for parsimony and interpretability over models with more classes.
2. **Most students used GenAI narrowly.** The Moderate Foundational profile held 61.4% of participants, with middling literacy and the lowest scores on constructive use, interactive use and AI-augmented writing.
3. **Broad use came with weaker plagiarism endorsement.** The smallest profile (7.7%) reported the highest literacy and the broadest multi-purpose use while endorsing plagiaristic AI scenarios least.
4. **Lower literacy and mindset came with stronger endorsement.** The 30.9% profile scored lowest on both and highest on AI-augmented writing and plagiaristic AI use.
5. **Fifteen purposes collapsed into four components.** Exploratory PCA grouped reported purposes into components labeled passive, active, constructive and interactive, covering 44.59% of the variance.
6. **ICAP served as a lens, not a tested model.** Usage frequencies do not establish cognitive engagement, and the profiles were not validated against observed behavior or learning outcomes.

## Three provisional profiles

The three-profile model was chosen for parsimony and interpretability after comparing solutions that used two to five classes. Its entropy was 0.918, which the authors read as clear separation inside the fitted model rather than accuracy against validated categories.

The largest group, the Moderate Foundational profile, held 61.4% of participants (n = 207). Its members reported moderate literacy and mindset, but the lowest scores on the constructive and interactive usage components and on AI-augmented writing. The authors read this as a cautious, possibly apprehensive stance toward using GenAI for core academic work, and they call this group the most important target for teaching. Their argument is that these students are not failing to use tools but are confined to foundational tasks such as information seeking, grammar checking and translation.

The Elevated Reliance and Misconduct-Endorsement profile (30.9%, n = 104) combined the lowest literacy and growth mindset with the highest scores on AI-augmented writing and plagiaristic AI items. The Broad Multi-Purpose profile was much smaller (7.7%, n = 26) and reported the highest literacy, broader use across task domains and the lowest plagiaristic endorsement. In this single cross-sectional [[quantitative-research|quantitative study]], these are concurrent survey patterns; the paper does not observe writing, prompting or study behavior.

## Fifteen purposes, four components, and a caveat

A principal component analysis of the 15 usage purposes produced four components accounting for 44.59% of the variance. They were labeled passive (brainstorming, information seeking, grammar, translation), active (assignments, presentations, studying), constructive (design, 3D modeling, digital images, content creation) and interactive (creative writing, scientific writing, data analysis, coding).

The authors repeatedly warn that these components summarize where students say they use GenAI, not how deeply they think while doing so. Component labels follow the ICAP hierarchy, yet they rest on frequency ratings with no observation of dialogue or output. Two items loaded below the conventional threshold and were kept on theoretical grounds, and no sensitivity analysis excluding them was run. Brainstorming clustered with passive uses even though the authors acknowledge it can span the whole engagement range. A student who asks GenAI to check grammar may be working constructively, while one who asks it to draft a literature review may be offloading almost everything. The measurement, in other words, cannot separate those cases.

## Literacy, mindset and endorsement travel together

The clearest pattern is that the profile with the broadest reported use also expressed the weakest endorsement of plagiaristic scenarios, while the profile with the lowest literacy and mindset expressed the strongest. This is the paper's central empirical regularity, and it stays a regularity: no test separates a skill explanation from an ethical or motivational one.

The authors also flag a measurement overlap. The literacy scale includes an awareness, usage, evaluation and ethics structure, so its ethical items and the AI-giarism judgments may partly measure the same disposition and jointly produce the profile differences. They treat this as a caution rather than a finding. The paper's framing of [[critical-ai-literacy|critical AI literacy]] follows the same logic: earlier work found students sensitive to copy-paste cheating while missing subtler misconduct, which suggests technical skill alone does not prepare them to judge AI-assisted work.

Profile 1 is the more interesting practical case. These students have moderate literacy but not much generative use, and the authors describe them as academically vulnerable under high-stakes conditions rather than as a group needing remediation. The proposed response is pedagogical activation: peer critique of AI output, [[self-explanation|self-explanation]] and co-construction tasks that make the cognitive work visible. The proposal connects to [[reducing-ai-misuse|reducing AI misuse]] only as a hypothesis, since the study measured no intervention.

## What this means for practice

- **Instructors.** Treat the large moderate group as a design problem, not a deficit: require students to critique, explain or co-build with GenAI output rather than only retrieve information with it.
- **Instructional designers.** Make the cognitive work visible in assignments, because a reported purpose such as "scientific writing" cannot tell you whether a student engaged passively or interactively with the tool.
- **Administrators.** Resist one-size-fits-all policy and avoid treating the 30.9% profile as offenders; these are self-reported judgments, not disciplinary evidence.
- **Researchers.** Replicate the profile structure in larger independent samples and test it against observed behavior and learning outcomes before building interventions on it.

## Limitations

- Cross-sectional, single-country sample of 337 undergraduates in Türkiye, predominantly male and first-year, limiting generalization.
- All measures are self-report, with no observed behavior, verified misconduct or learning outcomes.
- The smallest profile held 26 students; higher-class solutions failed to converge, and BLRT values and posterior probabilities were not retained.
- Institution identifiers were withheld, so clustering and differences in institutional policy could not be modeled.
- Profiles were estimated from the same indicators used to describe them, and the literacy scale's ethical dimension overlaps the plagiarism judgments.

## Citation

Gökçearslan, Ş., Mumcu, F., Chiu, T. K. F., & Lavicza, Z. (2026). [*Profiling Students’ Plagiarism with Generative Artificial Intelligence Using the ICAP Framework*](https://www.mdpi.com/2076-328X/16/12/2422). *Behavioral Sciences, 16*(12), 2422. https://doi.org/10.3390/bs16122422
