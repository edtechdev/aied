---
title: "Large Language Model Use and Performance-Based Generative AI Literacy Among Dental Students at 5 German Universities: Multicenter Cross-Sectional Analysis"
created: "2026-12-24T08:23:21-05:00"
updated: "2026-12-24T08:23:21-05:00"
published: "2026-12-21"
type: article
authors: ["Lisa Morlock", "Philipp Linde", "Benedikt C. Spies", "Matthias Carl Laupichler", "Anna-Lena Hillebrecht"]
venue: "JMIR Medical Education"
doi: "10.2196/111600"
source_url: "https://doi.org/10.2196/111600"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [medical education]
level: [higher ed, undergraduate]
audience: [medical educators, curriculum designers, assessment designers, researchers]
foundations: [ai-literacy, critical-ai-literacy, cognitive-offloading]
pedagogy: [professional-training, student-ai-interaction]
technology: [generative-ai, llm]
assessment: [assessment-validity, self-report-measures]
ethics: [trust, trust-calibration, automation-bias]
sources: ["raw/papers/morlock-llm-use-genai-literacy-dental-students-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Morlock et al. (2026) report a multicenter survey of dental students at five German universities, testing whether how often students use [[llm|large language models]] predicts their [[ai-literacy|AI literacy]]. The 136 respondents completed a performance-based test of general AI knowledge and reported on their use of [[generative-ai|generative AI]] tools, their [[trust|trust]] in outputs, and whether they recognized limitations. Almost all had used an LLM, most for study, yet scores were modest and use frequency was unrelated to literacy after adjusting for semester. Students who trusted LLM output more scored lower, an exploratory association the authors interpret cautiously. A post hoc mapping to the dental AI core curriculum found that no test item assessed dental applications or clinical use cases. The authors recommend pairing general literacy tests with dental case-based tasks that require students to verify AI output and justify its use.

## Key Findings
1. **Nearly all students used an LLM, but frequency did not predict literacy.** Almost all respondents (96.3%) had used one, and frequent use was unrelated to score after adjusting for semester.
2. **Average performance was modest.** Students answered slightly more than half of the general literacy items correctly.
3. **Applied use was the weakest area.** Use and Apply items had the lowest descriptive performance, at 36.3% correct.
4. **Greater trust went with lower scores.** In exploratory models, students who trusted LLM outputs more scored lower, a pattern that cannot establish causation.
5. **Study progress and breadth of use added nothing.** Semester, systems, contexts, and output formats were unrelated to literacy.
6. **The test did not reach into dentistry.** Every classifiable item mapped to general AI domains; none assessed dental applications or clinical use cases.
7. **Awareness of limitations was common but not protective.** Most students recognized that LLMs have limits, yet awareness was not independently associated with higher scores.

## A general test in a dental sample
The data come from a 2025 parent survey of medical and dental students at German public universities. Dental students from five sites were eligible, and 136 records survived quality screening. Recruitment used convenience sampling; most respondents came from Freiburg.

Dental AI research has leaned on attitude surveys and [[self-report-measures|self-report measures]]. This study used the Generative AI Literacy Assessment Test, a 20-item multiple-choice instrument validated for higher education. Its four item groups cover Know and Understand, Use and Apply, Evaluate and Create, and AI Ethics. Students averaged 10.22 of 20 (51.1%).

The authors are careful about what the score means. The item groups are descriptive, not validated subscales, because the instrument is unidimensional, and internal consistency here was modest (α=0.63). The German version was back-translated and pretested but not independently revalidated. These caveats limit any [[assessment-validity|validity]] claim drawn from the total score.

## Why frequent use did not predict literacy
Adoption was near universal: 96.3% of 135 students had used an LLM, 91.5% of those answering reported study use, 44.4% were intensive users, and 93.1% named ChatGPT as their primary system. In the semester-adjusted model, frequency was unrelated to score (B=−0.34, 95% CI −0.79 to 0.11).

The authors argue that frequency is an incomplete measure. It does not record whether students verify outputs, compare sources, notice errors, or use AI inside structured activities. [[student-ai-interaction|Student-AI interaction]] alone is exposure, not education.

Trust is the more provocative signal. In exploratory models, students who trusted LLM outputs more scored lower (B=−1.84). Awareness of limitations was high (84.4%) but not independently associated with performance. The authors resist reading this as overconfidence: the survey measured general trust, not self-confidence. They frame the goal as [[trust-calibration|calibrated trust]], reliance that tracks what a system can do on a task. That points toward [[critical-ai-literacy|critical AI literacy]] and the risks of [[automation-bias|automation bias]] and [[cognitive-offloading|cognitive offloading]].

## What the mapping says about dental curricula
The authors also mapped items to a dental AI core curriculum. Two raters classified each of the 20 items into four domains: foundations, dental applications, evaluation of clinical utility, and generalizability, ethics, and governance. Items spread across foundations, evaluation, and governance; one marketing item was left unmapped. None addressed a dental application or clinical use case.

That absence defines the limit. A student who scores well can explain general AI concepts, but the score says nothing about interpreting a radiograph or weighing a treatment suggestion. The curriculum did not guide the questionnaire, so the mapping is interpretive, not a validation.

The authors' recommendation follows: pair general literacy testing with dental case-based tasks that ask students to verify AI output against reliable sources, spot missing clinical context, and justify accepting or rejecting a recommendation. An entrustment lens asks how much responsibility a student can safely hand to a tool. That is a matter of [[professional-training|professional training]], and it requires supervised practice rather than more chatbot exposure.

## What this means for practice
- **Medical educators.** Do not treat heavy use as competence; teach verification and ask students to justify accepting or rejecting AI output.
- **Curriculum designers.** Build foundational AI literacy and supervised, dental-specific application into the program rather than assuming progression builds literacy.
- **Assessment designers.** Add case-based tasks that test how students check AI outputs against sources, since multiple-choice items cannot show clinical judgment.
- **Institutional leaders.** Expect near-universal use and set expectations for verification, patient-data protection, and appropriate reliance.

## Limitations
- Cross-sectional design precludes causal inference; use, trust, and literacy may run in either direction, and prior AI education was uncontrolled.
- Secondary analysis of a convenience sample with voluntary participation and no determinable response rate; selection bias is likely, and the sample is not nationally representative (84 of 134 were in Freiburg).
- Only 130 participants entered the regression models, no dental-specific sample size calculation was done, and clustering could not be modeled.
- Use frequency, duration, and trust were self-reported; the survey did not capture prompting quality, verification behavior, or task-specific reliance.
- The GLAT is a general higher education instrument, not a dental one; the German version was not revalidated, and reliability was modest.

## Citation

Morlock, L., Linde, P., Spies, B. C., Laupichler, M. C., & Hillebrecht, A.-L. (2026). [*Large Language Model Use and Performance-Based Generative AI Literacy Among Dental Students at 5 German Universities: Multicenter Cross-Sectional Analysis*](https://doi.org/10.2196/111600). *JMIR Medical Education, 12*, e111600.
