---
title: "A socio-technical framework for educational excellence: Empirical validation of artificial intelligence and Jidoka integration in accounting pedagogy within emerging financial markets"
created: "2026-12-09T16:40:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Alrashed, Wael", "Alrashed, Mosab"]
published: "2026"
venue: "Computers and Education: Artificial Intelligence"
source_url: "https://doi.org/10.1016/j.caeai.2026.100647"
doi: "10.1016/j.caeai.2026.100647"
technology: [ai-technologies, learning-analytics, human-in-the-loop-ai]
methods: [quantitative-research]
pedagogy: [constructivist]
foundations: [theories-and-frameworks, curriculum-design, human-ai-collaboration]
assessment: [formative-assessment, assessment-validity]
level: [higher ed, undergraduate]
audience: [instructors, administrators, researchers]
research_method: [structural equation modeling, survey]
page_kind: [evaluation]
discipline: [business education]
sources: ['raw/papers/alrashed-socio-technical-educational-excellence-validation-2026.md']
confidence: low
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Alrashed and Alrashed (2026) graft an industrial quality-control discipline onto [[business-education|accounting instruction]] and ask whether it makes [[ai-technologies|artificial intelligence]] more useful. The authors pair AI-driven error detection with **Jidoka**, the Toyota Production System principle that stops a process the moment a defect appears, corrects it, and investigates its root cause, so that a misapplied standard is caught before the next competency is built on it. They survey accounting educators, [[higher-ed|senior students]] and audit practitioners in Kuwait and analyze the responses with [[learning-analytics|learning analytics]] constructs in a latent-variable model. The integrated model explains most of the variance in perceived educational quality, but the decomposition matters more than the total: AI's association with quality is carried almost entirely through institutional technological readiness and through intervening mechanisms, while the Jidoka protocol keeps a direct path of its own. The sharpest result is a gap between the two sides of the profession — practitioners rate graduates' technical proficiency far below the way educators rate it — which the authors read as evidence that [[curriculum-design|curricula]] have lagged professional digitization. The design measures stakeholder [[formative-assessment|perceptions of assessment quality]], not learning, and the authors say so repeatedly.

## Key Findings

1. **AI's association with perceived quality is almost entirely mediated.** At the zero-order level AI implementation intensity is strongly related to educational quality, but once institutional technological readiness enters the model the direct path is no longer distinguishable from zero, and the authors report three indirect routes through assessment accuracy, faculty productivity and student engagement.
2. **The Jidoka protocol keeps a direct effect of its own.** Jidoka implementation predicts educational quality on a path that survives the mediation, and it is associated with the largest single improvement in assessment accuracy the paper reports.
3. **Institutional readiness is the dominant lever.** Technological readiness predicts both AI implementation and Jidoka implementation, and its total effect on educational quality exceeds either technology term.
4. **The structural model fits well and explains most of the variance.** Every reported fit index for the structural model sat in the acceptable-to-good range, and it accounted for roughly three-quarters of the variance in perceived educational quality.
5. **Educators and practitioners disagree sharply about graduates.** Practitioners rate technical competency well below educators' [[self-assessment|self-assessment]], a large gap, with similar gaps on professional judgment and a much smaller one on professional efficacy.
6. **Students feel less ready for AI than their [[teacher-role|instructors]] believe.** Students rate their own AI implementation preparedness below the way educators rate it, a gap the curriculum-relevance comparison does not show.
7. **The same data analyzed as manifest variables shows nothing at all.** An ordinary least squares regression of educational quality on AI intensity and two Jidoka indices yields almost no explained variance, a discrepancy the authors attribute to measurement-error attenuation and to the mediating paths the regression omits.

## The quality-control analogy and what it buys

The argument for importing Jidoka rests on a structural resemblance. Accounting instruction is sequential and rule-governed: competencies build on prior competencies, an error propagates through the cycle, and correctness is defined tightly enough that a trial balance either reconciles or it does not. Under those conditions, end-of-line inspection — the terminal [[summative-assessment|summative exam]] — is the most expensive possible place to find a defect. Jidoka works per unit and in process: detect, stop, correct, investigate. The authors contrast it with total quality management, whose horizon is cultural and measured in years, and with Six Sigma, which analyzes batches of finished output.

Neither half of the proposed integration is sufficient alone, and the paper is explicit about why. Jidoka specifies when to interrupt but cannot monitor hundreds of students individually; conventional digital tools can score at scale but have no corrective logic; AI supplies pattern recognition over student work but not the decision to intervene. The framework therefore treats AI as the detection layer and the protocol as the [[governance|governance]] layer, with a [[human-in-the-loop-ai|human]] deciding what the detection means. Two classroom applications are described — a poka-yoke that blocks a student from advancing past an incorrectly completed journal entry, and a digital andon board that shows an instructor where a cohort is failing the same concept — but the authors state plainly that neither was implemented or tested.

## Where the effect of AI actually travels

The mediation result is the paper's real contribution, and it is a negative one for technology-first accounts. AI correlates with quality at zero order because institutions that have already built infrastructure, trained faculty, and set expectations are the ones that adopt AI. Strip that out and the direct coefficient is not distinguishable from zero. What remains are three intervening mechanisms: more accurate assessment, more faculty time freed for other work, and higher [[student-engagement|student engagement]].

The [[stakeholders|stakeholder]] comparisons run in the same direction. The largest effect in the study is the academia–industry gap in technical competency (d = 0.91), which the authors read as evidence that professional practice digitized faster than the curriculum did. Students' lower confidence in their own AI preparedness (d = 0.68) is a second signal that the curriculum has not caught up with what learners think they will need. Institutional role perceptions differ by group as well (F(2,342) = 18.7, p < 0.001, η² = 0.31), which the authors interpret through the [[technology-acceptance-model|Technology Acceptance Model]]: infrastructure and training make tools both easier to use and visibly more useful.

One number deserves separate scrutiny. The 31.4% assessment-accuracy improvement is presented in the abstract, the results, and the conclusion as an outcome of integrated AI–Jidoka practice, but it is not derived from a controlled comparison of two conditions. It appears alongside an exploratory factor analysis of the same cross-sectional survey (four factors explaining 73.6% of variance), so it should be read as an estimate assembled from the authors' model rather than as a measured gain. The paper's own regression-versus-SEM reconciliation acknowledges that the data can be made to say quite different things depending on how educational quality is specified.

## What this means for practice

- **Instructors.** Treat the detection signal as a trigger for a decision rather than as a score: the protocol's value in this account comes from stopping, correcting, and asking why, which is work no model performs on its own.
- **Program directors.** Audit institutional readiness — infrastructure, [[educational-development|faculty development]], technical support — before buying another analytics product, because in this model readiness absorbs most of the variance that would otherwise be attributed to the tool.
- **Faculty developers.** Build the error-detection habit into existing [[assessment|assessment design]], for example by making a failed journal entry block progression rather than surface at the final exam.
- **Administrators.** Expect resistance to be an infrastructure story rather than an attitude story, and fund support staff accordingly.
- **Researchers.** Test the proposed poka-yoke and andon mechanisms in an actual course with a comparison condition; the survey design cannot tell whether they work.

## Limitations

- The data are cross-sectional and were collected in February 2021, before [[generative-ai|generative AI]] tools were publicly released, so "AI implementation" here means pre-generative analytics and automation; the authors present the findings as a baseline.
- All measures are [[self-report-measures|self-reported]] perceptions gathered at a single time point in one country, with a student response rate of 37.2%, so causal direction and temporal dynamics are unavailable.
- No AI [[scaffolding|scaffolding]] intervention, poka-yoke, or andon was designed or tested; the authors state that no scaffolding was implemented and that the [[constructivist|constructivist]] framing is interpretive only.
- The 31.4% assessment-accuracy improvement is not tied to a controlled comparison, and the manifest-variable regression of the same data explains almost nothing (R² = 0.013), which leaves the size of the claimed effect uncertain.
- The sample was stratified rather than randomly drawn from a defined population, and the practitioner group is small (28 respondents, 13 from Big Four firms), so the headline industry gap rests on a narrow base.
- The model's fit statistics are reported after Bollen-Stine bootstrap correction for non-normality, but the paper does not report an alternative-model comparison, so competing specifications remain untested.

## Citation
Alrashed, W., & Alrashed, M. (2026). [A socio-technical framework for educational excellence: Empirical validation of artificial intelligence and Jidoka integration in accounting pedagogy within emerging financial markets](https://doi.org/10.1016/j.caeai.2026.100647). Computers and Education: Artificial Intelligence, 11, 100647.
