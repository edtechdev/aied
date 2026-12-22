---
title: "Framing substitution and proxy confidence: a qualitative study of medical students’ LLM use during clerkships"
created: "2026-12-22T09:07:43-05:00"
updated: "2026-12-22T09:12:30-05:00"
type: article
authors: ["Mason, E. P.", "Mathur, A.", "Chen, T.", "Wu, E.", "Sivaraman, V.", "Morrison, K.", "Kahn, J.", "McQuade, C. N.", "DiNardo, D.", "Perer, A."]
published: "2026-12-19"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.32562"
doi: "10.48550/arXiv.2612.32562"
sources: ['raw/papers/mason-framing-substitution-proxy-confidence-medical-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [interviews]
discipline: [medical education]
level: [higher ed]
audience: [instructors, administrators, researchers, educational technology developers]
foundations: [cognitive-offloading, agency]
pedagogy: [scaffolding]
technology: [llm]
ethics: [automation-bias]
methods: [qualitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
---

> **Synthesis:** Mason et al. (2026) interviewed 20 U.S. medical students about how they used [[llm|large language models]] during clinical clerkships. Students reported little or no guidance on [[medical-education|medical school]] LLM use, yet 17 of 20 had used AI tools, mainly OpenEvidence and ChatGPT. Three usage patterns emerged by when students let a model's interpretation enter their reasoning: Scaffolders used it early to frame the case, Delayers reasoned first and consulted it later, and Avoiders kept it out of clinical reasoning. The authors name two mechanisms through which students said the tool shaped their reasoning: [[cognitive-offloading|framing substitution]], adopting the model's interpretation in place of one's own initial problem formulation, and proxy confidence, presenting model-generated reasoning confidently without the understanding to defend it. Evaluation pressure and clinical complexity were linked to both mechanisms, and students asked for guidance on how to use these tools.

## Key Findings

1. **Guidance was absent while use was not.** All participants reported little or no instruction on using LLMs during clerkships, and 17 of 20 used AI tools anyway.
2. **Students fell into three usage types.** Scaffolders, Delayers, and Avoiders differ by whether and when they let LLM-generated interpretations into their clinical reasoning.
3. **Usage type tracked individual belief, not setting.** All three types appeared in both LLM-endorsing and LLM-stigmatizing teams, and some students shifted after a negative experience.
4. **Framing substitution was reported by seven students.** All six Scaffolders and one Delayer described adopting the model's interpretation as their first frame for a case.
5. **Proxy confidence crossed usage types.** Students described presenting LLM-generated reasoning confidently and being praised for cohesive presentations without understanding the reasoning well enough to defend it.
6. **Evaluation pressure and complexity increased vulnerability.** Clerkship grading, time limits, and broad-differential specialties made early LLM use attractive; narrower specialties saw less use.
7. **Students wanted limits on their own use.** Almost all said they want to use LLMs less as training progresses, and every participant asked for guidance on responsible use.

## How the study asked

The authors conducted retrospective [[qualitative-research|qualitative]] semi-structured interviews with 20 U.S. medical students (11 in their third year, 9 in their fourth) recruited through peer-network messages at six institutions, interviewing them for a median of 31 minutes between January and March 2026. Participants recalled a recent episode of clinical uncertainty and described their own approach, whether and when they turned to an LLM, and how they weighed its output. The analysis used clinical sensemaking as its lens: framing the case into a problem representation, inquiry through questions and tests, and action through a management plan. Coding was deductive and inductive, with two independent coders and a third adjudicating disagreements.

[[automation-bias|Automation bias]] and [[cognitive-offloading|cognitive offloading]] describe adjacent risks, but the authors distinguish framing substitution by timing and object: it happens at the initial framing stage, before any answer exists to be biased, and its object is the problem representation rather than a single recommendation.

## When the model enters the reasoning

Six participants were Scaffolders, seven Delayers, and seven Avoiders. Scaffolders entered a patient's history into the LLM and used its differential as the starting point, describing the tool as a way to build illness scripts and a "training wheel" for complex cases. Delayers tried to form their own differential first, then used the model during inquiry or action to verify or expand it; their accounts mixed perceived benefit with concern about leaning on it. Avoiders kept the model out of clinical sensemaking, sometimes using it only to look up a drug or guideline, and often explained that they want to build reasoning independently.

Students' accounts suggest they were regulating the model's influence themselves, without a framework from the school. Usage types did not line up with whether their institution or team endorsed or stigmatized LLM use: some Scaffolders used the tool in stigmatizing settings, and several Avoiders trained in endorsing ones. A few students described shifts after consequence, one moving from Scaffolder to Avoider after a resident criticized an incorrect LLM-generated recommendation.

The two mechanisms operated differently across the types. Framing substitution appeared among all six Scaffolders and one Delayer whose initial frame had been uncertain. Proxy confidence appeared more widely: students described feeling more confident after consulting the model, being complimented by attendings on cohesive presentations, and then sometimes discovering that the evidence did not support what they had said. One participant described the exchange as a short-term gain with a long-term cost, "like you just shortcutted your way through med school."

## Why the moment was rewarded

Evaluation pressure was the recurring condition. When students were being graded and asked to present on the spot, the model's answer became an authoritative shortcut, and some hid that they had used it because they feared it would be judged as cheating. Broad-differential specialties such as internal medicine, where clinical complexity is high, were linked to more LLM use, while specialties with narrower differentials were linked to less. The authors argue this creates a perverse incentive: the uses that may weaken long-term reasoning are the ones clerkship evaluation rewards.

All participants asked for guidance, and most said they want to use LLMs less as their training progresses. The authors propose that schools set visible norms distinguishing augmentation (verifying, challenging, or expanding one's own reasoning) from substitution (replacing problem formulation), teach delaying strategies early in training, and consider assessment designs such as programmatic assessment that decouple a single presentation from a grade. For interfaces, they suggest requiring a student's own problem representation before a model is consulted, showing multiple plausible frames, or making the model's reasoning and prioritized features visible.

## What this means for practice

- **Clerkship directors and clinical faculty.** Set explicit norms for when a model may enter a case and make them visible to students, residents, and attendings; tell students to frame the case independently before consulting a model.
- **Medical school administrators.** Reduce the incentive to perform competence quickly by moving grading away from single presentations, and state that LLM use for verification is not cheating.
- **Clinical educators.** Ask students to articulate their own differential before presenting the model's, and ask follow-up questions that probe whether they can defend the reasoning.
- **Educational technology developers.** Consider interfaces that require an independent problem frame first, present multiple plausible frames, and show which clinical features the model prioritized.

## Limitations

- Interviews were retrospective and asked students to recall a recent encounter, so recall and social desirability bias may shape the accounts.
- Participants were recruited through non-institutional peer networks (GroupMe) and may be more homogeneous or more willing to discuss AI use than non-participants; the sample of 20 is not representative.
- A prior professional relationship existed between one researcher and 7 of the 20 participants.
- Framing substitution and proxy confidence are process mechanisms inferred from [[self-report-measures|self-report]], not observed in real-time clinical reasoning, and the typology is descriptive rather than prescriptive.
- The data cannot distinguish whether variation reflects flexible context-dependent choices or changes in approach over the clerkship year.

## Citation

Mason, E. P., Mathur, A., Chen, T., Wu, E., Sivaraman, V., Morrison, K., Kahn, J., McQuade, C. N., DiNardo, D., & Perer, A. (2026). [*Framing substitution and proxy confidence: a qualitative study of medical students’ LLM use during clerkships*](https://arxiv.org/abs/2612.32562). arXiv preprint arXiv:2612.32562.
