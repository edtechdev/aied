---
title: "Critical evaluation in human–AI collaboration: a mixed-methods study of perceived AI literacy and student agency"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
authors: ["Yang, J.", "Qiu, H.", "Feng, X.", "Wang, Z."]
published: "2026-12-06"
venue: "Frontiers in Psychology"
source_url: "https://doi.org/10.3389/fpsyg.2026.2011456"
doi: "10.3389/fpsyg.2026.2011456"
foundations: [ai-literacy, agency, human-ai-collaboration, critical-thinking, cognitive-offloading]
pedagogy: [metacognition, self-regulated-learning, student-ai-interaction]
technology: [generative-ai]
assessment: [self-report-measures, assessment-validity]
methods: [mixed-methods-research]
ethics: [automation-bias, trust-calibration]
discipline: [business education]
level: [higher ed]
audience: [instructors, researchers]
research_method: [survey]
page_kind: [evaluation]
sources: ['raw/papers/critical-evaluation-ai-collaboration-agency-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Yang and colleagues separate two things that AI-literacy surveys often merge: students' belief that they can use [[generative-ai|generative AI]] well, and their habit of actually checking what it produces. In a survey of 337 business [[undergraduate-education|undergraduates]], perceived literacy was associated with a sense of directing the collaboration both directly and through [[critical-thinking|critical evaluation]], which carried about half of that association. [[technology-acceptance-model|Perceived usefulness]] worked only through evaluation, and teacher encouragement weakened the literacy–evaluation link, chiefly by raising evaluation among less confident students. Interviews with 26 students showed them handing AI task structure while keeping the conclusion, checking AI against outside sources but also checking themselves against AI, and hearing guidance as permission bounded by authorship rather than a method for verification.

## Key Findings

1. **Perceived capability and habitual scrutiny are separable.** AI literacy and critical evaluation were modeled as distinct factors, and forcing them into one worsened model fit: believing you can judge AI output is not the same as checking it.
2. **Evaluation carried about half of the literacy–agency association.** Literacy was associated with collaborative agency directly and also through critical evaluation, which was the strongest single predictor of agency; half of the total association ran through evaluation.
3. **Usefulness beliefs worked only through evaluation.** Perceived usefulness had a significant indirect association with agency but no significant direct one: believing AI helps mattered mainly for students who actually checked its output.
4. **Encouragement weakened the literacy–evaluation link.** The interaction was negative, and teacher encouragement was associated with more evaluation only among students below the literacy mean, not above it.
5. **Capability, not agency, tracked [[problem-solving]].** AI literacy was strongly associated with self-reported systematic problem-solving, whereas critical evaluation and collaborative agency showed no adjusted association.
6. **Checking coexisted with dependence.** Critical evaluation was only weakly correlated with [[ai-dependence|AI dependence]] before adjustment but became the sole negative adjusted predictor afterward, a suppression pattern: evaluation shares favorable AI beliefs with reliance but still pulls against it.
7. **Students kept conclusions and delegated structure.** Twenty-five of 26 interviewees said AI supplied task structure while 22 kept the conclusion; 22 checked AI against external sources, but 20 also checked themselves against AI.

## Two constructs that surveys usually merge

Research on [[human-ai-collaboration|human–AI collaboration]] has a [[educational-measurement|measurement]] problem: AI-literacy instruments often fold evaluation into the same scale as operational skill. One recent study placed critical evaluation inside a sixteen-item literacy scale and modeled it as one latent factor, which cannot show whether believing you can judge an answer and actually checking it differ in their relationships with learning. Here the two were measured apart. [[ai-literacy|Perceived AI literacy]] was three items about [[prompt-engineering|prompting]], tool choice and judging reliability; [[critical-thinking|critical evaluation]] was four items about habitually checking plausibility, comparing output with one's own reasoning and recognizing system limits. Literacy is a belief about capability, evaluation a report of what a student does. Among 337 business undergraduates at a Chinese [[higher-ed|university]] (68.2% women), the two correlated 0.42, and evaluation correlated 0.57 with [[agency|collaborative agency]]. The authors place evaluation in the monitoring phase of [[self-regulated-learning|self-regulated learning]], narrower than [[metacognition|metacognitive]] monitoring.

## What the path model shows

The structural model explained 57.4% of the variance in critical evaluation and 47.7% in collaborative agency. Literacy was associated with evaluation (β = 0.35) and evaluation with agency (β = 0.53), with an indirect association of 0.18, a direct association of 0.19 and a proportion mediated of 0.50. Usefulness behaved differently: its indirect association through evaluation was 0.26, its direct association 0.09 and not significant. Teacher encouragement had no significant direct or total association with agency. The extension model separated two further outcomes. Literacy was strongly associated with self-reported systematic problem-solving (β = 0.69) while evaluation was not (β = −0.01). AI dependence was positively associated with [[anxiety-and-stress|anxiety]] and fear of missing out (β = 0.38) and with [[trust|trust in AI]] (β = 0.35), and critical evaluation was the only predictor with a negative adjusted association (β = −0.32). That coefficient needs care: evaluation and dependence correlated only 0.09 before adjustment, and the negative sign appears only with usefulness, trust and agency held constant.

## Permission without a method

The moderation result is the paper's most counterintuitive. Perceived [[teacher-role|teacher encouragement]] weakened the association between literacy and evaluation (latent β = −0.17), and the simple slopes locate it: at one standard deviation below the encouragement mean the literacy slope was 0.38, at one above it 0.19. Probed the other way, encouragement was associated with more evaluation among students low in literacy (slope 0.27) but not among those high in it (0.07). The effect is small (ΔR² = 0.012, f² = 0.021), and the literacy slope held except where encouragement exceeded the mean by more than 1.5 standard deviations (7.1% of the sample). The interviews show what that encouragement was. Twenty-four of 26 participants said instructors permitted or encouraged use, and 20 described a boundary drawn at authorship: do not copy, do your own thinking. Only three recalled instruction in how to use or check output, and nine asked, unprompted, for training in spotting fabricated content. Encouragement was also positively associated with dependence (β = 0.15), which fits a boundary drawn at copying that leaves structuring and confirmation untouched.

## What students do when they say they check

The interviews, the second strand of an explanatory sequential [[mixed-methods-research|mixed-methods]] design, show students splitting rather than sharing the task. Twenty-five of 26 said AI supplied the structure — entry points, analytic angles, step sequences — and 22 kept the conclusion, with 20 describing thinking first and consulting afterward. That split matters for [[cognitive-offloading|cognitive offloading]]: the problem-solving items describe decomposition and planning, which students handed over. Checking ran in two directions. Twenty-two of 26 had met fabricated output and 22 checked claims against company reports, statistics or textbooks; eight checked AI with a second AI; but 20 also checked their own judgment against AI, sometimes after solving it unaided, and 18 of the 22 external checkers did both. Only 23 of 26 drew the line between assisted and replaced thinking at ownership — who originated the idea — rather than at verification. The authors read the second direction as [[automation-bias|automation bias]]: when AI is the standard against which a student's answer is tested, checking can accompany reliance rather than restrain it.

## What this means for practice

- **Instructors.** Attach a method to your permission. Require a named external source for every AI-supplied figure and grade the verification, not only the product; 22 of 26 students already checked sources.
- **Instructors.** Ask for a provisional judgment before the prompt. Students who wrote their own answer first described it as what kept AI from becoming the standard.
- **Faculty developers.** Build workshops around the anchor of verification, not its frequency. Checking one AI with another, which eight students did, leaves the system as the reference.
- **Administrators.** Do not treat instructor encouragement as evidence of guidance. It was associated with more dependence and no direct gain in agency, and only three of 26 students recalled being taught how to check.
- **Researchers.** Measure perceived agency and demonstrated competence separately, and connect them with [[trust-calibration|calibration]] checks; agency showed no adjusted association with problem-solving.

## Limitations

- The design is cross-sectional. Reversing the first link produced identical fit with a smaller, non-significant indirect estimate (β = 0.11, p = 0.063), so the ordering rests on theory.
- The sample is 337 students from one Chinese university and one disciplinary area, 68.2% women and recruited by convenience, so policy and the case-based character of [[business-education|business programs]] may shape results.
- All constructs were self-reported ([[self-report-measures|self-report measures]]). Harman's test attributed 21.1% of variance to a general factor, but the method-construct model had identification difficulties, so common method bias cannot be ruled out.
- Several scales were written for this study: critical evaluation (AVE = 0.498) and dependence (AVE = 0.461) fell below the 0.50 benchmark, trust had α = 0.62, and extension-model fit was below benchmark (CFI = 0.870).
- The moderation is small (ΔR² = 0.012), and the bootstrap p value for the index of moderated mediation (0.065) is less decisive than its interval, so the conditional pattern is suggestive.
- The 26 interviewees volunteered for paid interviews, 19 were in their second year, and interview mode and timing varied.

## Citation

Yang, J., Qiu, H., Feng, X., & Wang, Z. (2026). [*Critical evaluation in human–AI collaboration: a mixed-methods study of perceived AI literacy and student agency*](https://doi.org/10.3389/fpsyg.2026.2011456). Frontiers in Psychology, 17, 2011456.
