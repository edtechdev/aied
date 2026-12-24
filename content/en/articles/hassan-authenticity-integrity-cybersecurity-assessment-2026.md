---
title: "Balancing Authenticity and Academic Integrity in the Age of Generative AI: A Constructively Aligned Approach to Cybersecurity Assessment"
created: "2026-12-24T08:23:21-05:00"
updated: "2026-12-24T08:23:21-05:00"
published: "2026"
type: article
authors: ["Ismail Hassan"]
venue: "NIKT Journal"
source_url: "https://www.ntnu.no/ojs/index.php/nikt/article/view/6799"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [cs education, information technology]
level: [undergraduate, higher ed]
audience: [administrators, assessment designers, instructors]
foundations: [learning-design]
pedagogy: [scaffolding]
technology: [virtual-labs, generative-ai]
assessment: [academic-integrity, assessment-validity, authentic-assessment, summative-assessment]
sources: ["raw/papers/hassan-authenticity-integrity-cybersecurity-assessment-2026.md"]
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
> **Synthesis:** Hassan (2026) reports on an undergraduate Computer Security course at Oslo Metropolitan University that tied intended learning outcomes, teaching activities, and assessment together through one shared browser-based Linux laboratory. Students used the same [[virtual-labs|virtual lab]] for semester-long practical work and for a supervised digital final examination, where practical scenarios made up 35% of the exam. A post-course survey of 41 students found strong perceived alignment across all four dimensions examined, with the strongest ratings for the link between assessment tasks and learning outcomes. The design addresses a concrete pressure: [[generative-ai|generative AI]] makes unsupervised coursework harder to read as evidence of individual competence, yet a conventional written examination cannot show applied technical skill. Hassan argues that supervision and [[authentic-assessment|authentic assessment]] need not compete. Keeping the same tools in the exam preserves authenticity under controlled conditions, supporting both [[academic-integrity|academic integrity]] and [[assessment-validity|assessment validity]].

## Key Findings
1. **Students rated alignment high across the course.** The overall alignment score was 4.30.
2. **Assessment matched outcomes most closely.** The assessment-to-outcome construct earned the highest rating (4.42), followed by students' understanding of the intended outcomes.
3. **Teaching activities were the weakest link, though still positive.** The teaching-to-outcome construct scored 4.10, the lowest of the four.
4. **The shared lab drew the top item ratings.** The two highest-rated statements concerned reusing the web-based Linux lab in the exam, peaking at 4.61.
5. **Confidence in personal achievement lagged behind structural ratings.** The lowest item asked whether students felt confident they had achieved the intended outcomes, at 3.98.
6. **The questionnaire was internally consistent.** Cronbach's alpha reached 0.954 for the full instrument.
7. **Practical scenarios carried substantial weight in the examination.** About 35% of the exam asked students to run security tools, interpret output, and derive answers.

## A practical course, a practical assessment problem

The setting is a mandatory third-year Computer Security course in a bachelor's program. Topics include cryptography, access control, network security, intrusion detection, software and web security, malware, and privacy. The intended outcomes deliberately pair conceptual knowledge with applied skill: students should use security tools, identify vulnerabilities, apply cryptographic mechanisms, configure protections, and analyze security events. In earlier iterations, students ran a preconfigured Linux virtual machine locally and completed self-paced Canvas assignments. The laboratory later moved to centrally managed remote infrastructure and became browser-accessible, removing dependencies on students' own hardware and operating systems.

Formative work in this environment is iterative. A task presents a technical scenario, and students choose tools, run them, read the output, and submit an answer. Question banks vary parameters between attempts, a form of [[scaffolding|scaffolding]] that lets repetition practice the underlying competency rather than one fixed solution. The author identifies the pressure that made this arrangement insufficient on its own. Unsupervised work supported by widely available [[generative-ai|generative AI tools]] no longer gives reliable evidence of what a student can do, and describing a tool is not the same as executing it.

## The same laboratory, under supervision

The final [[summative-assessment|summative examination]] replaced neither the tools nor the workflows. Students sat in a controlled facility at assigned workstations, where they opened the assessment platform and the same web-based Linux environment. Roughly a third of the examination consisted of practical scenarios. In one documented task, students received a password-security scenario and had to select and run a password-auditing tool, interpret its output, identify valid credentials, and submit the result.

The design principle was continuity at the level of competence rather than repetition of familiar exercises. Students already knew the environment and the tool categories; the exam supplied new problems. That combination let the examination retain the character of real cybersecurity work while the supervised setting strengthened the claim that the observed performance belonged to the individual student. The author frames this as constructive alignment in [[learning-design|learning design]] terms: outcomes, activities, and assessment all point at the same capability.

## What the students saw in the design

Evaluation used a 14-item anonymous questionnaire with a five-point Likert scale, administered through the learning management system after the December 2025 examination. Items mapped onto four constructs: understanding of the intended outcomes, activities in relation to outcomes, activities in relation to assessment, and assessment in relation to outcomes. Of 331 enrolled students, 41 responded (12.4%).

Responses clustered in the agree and strongly agree categories, and all four constructs averaged above 4.0. The strongest agreement concerned the reuse of the web-based Linux lab and its role in letting students demonstrate the specified skills; the weakest concerned their confidence that they had personally achieved the outcomes. The author reads that gap as meaningful: students can judge a course coherent while remaining unsure about their own mastery. The shared lab, on this reading, worked as a common technical environment linking the development of practical competence to its assessment. The author also cautions that the survey captures perceptions and does not independently establish authenticity or the [[assessment-validity|validity]] of the examination.

## What this means for practice

- **Instructors.** Keep the same technical environment for practice and assessment so students spend examination effort on new problems rather than on relearning tools.
- **Assessment designers.** Start from the competencies named in the outcomes, then build tasks that require executing and interpreting real tools rather than describing them.
- **Institutional leaders.** Treat a supervised digital examination in a controlled laboratory as a way to keep practical tasks while strengthening assurance of individual authorship.
- **Educational technology developers.** Build browser-accessible laboratories that can be reopened in controlled examination settings without reconfiguration.

## Limitations

- Only 41 of 331 enrolled students answered (12.4%), leaving room for nonresponse and self-selection bias.
- The study measures perceptions; it reports no objective learning gains and no independent test of assessment validity.
- Data come from a single mandatory undergraduate course and one examination format, so generalization is limited.
- The questionnaire is cross-sectional, with no comparison group, pre-test, or item-level validity evidence beyond internal consistency.
- The confidence item is a single self-assessment statement, which the author says should be interpreted cautiously.

## Citation

Hassan, I. (2026). [*Balancing Authenticity and Academic Integrity in the Age of Generative AI: A Constructively Aligned Approach to Cybersecurity Assessment*](https://www.ntnu.no/ojs/index.php/nikt/article/view/6799). *NIKT Journal, 38*(4).
