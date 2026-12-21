---
title: "Extending the theory of planned behaviour to explain contract cheating in the age of generative AI: evidence from Australian higher education"
created: "2026-12-21T03:12:24-05:00"
updated: "2026-12-21T03:12:24-05:00"
published: "2026-09-15"
type: article
authors: ["Madugoda Gunaratnege Senali"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-14145-3"
source_url: "https://doi.org/10.1007/s10639-026-14145-3"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [institutions, instructors, assessment designers, faculty developers, policymakers, researchers]
foundations: [reducing-ai-misuse]
pedagogy: [theory-of-planned-behavior]
technology: [generative-ai]
assessment: [academic-integrity, ai-detection]
ethics: [ai-misuse-learning-harm]
institutions: [educational-policy-ai]
sources: ["raw/papers/senali-extending-theory-planned-behaviour-explain-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-detection, ai-misuse-learning-harm, authentic-assessment, educational-policy-ai, generative-ai, higher-ed, oral-assessment, process-oriented-assessment, quantitative-research, reducing-ai-misuse, regulation, self-report-measures, theory-of-planned-behavior]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Senali (2026) tests whether the [[theory-of-planned-behavior|theory of planned behavior]] can explain [[academic-integrity|contract cheating]] among Australian [[higher-ed|higher education]] students in the age of [[generative-ai|generative AI]]. The study adds three antecedents to the standard model: perceived instructor involvement, awareness of [[ai-detection|detection technologies]], and perceived risk of using AI. A survey of 183 students, analyzed with [[quantitative-research|partial least squares structural equation modeling]], supports the behavioral chain from perceived control through intention to behavior, and shows instructor involvement shaping attitudes, norms, and detection awareness. Several expected paths run opposite to the hypotheses: awareness of detection lowers perceived AI risk, and favorable attitudes and pro-cheating norms each come with less perceived control. Perceived AI risk, in turn, raised perceived control over contract cheating, which the author reads as risk substitution: making one route riskier can push students toward another. The findings point to [[reducing-ai-misuse|reducing misconduct]] through instructor engagement, assessment design, and [[educational-policy-ai|system-level policy]] rather than detection-centric deterrence; the model treats [[ai-misuse-learning-harm|AI misuse]] as a pedagogical problem as well as an offense to detect. The sample is a screened, non-probability cohort, so the paths describe that group rather than population prevalence.

## Key Findings

1. **Instructor involvement shaped attitudes, awareness, and norms.** Students who saw instructors set standards and model integrity held stronger anti-cheating attitudes, knew detection limits better, and perceived stronger norms against outsourcing.
2. **Awareness of detection lowered perceived AI risk.** Students who knew more about how plagiarism and AI-detection tools work judged AI-assisted work less risky, not more.
3. **AI risk raised perceived control over contract cheating.** Students who saw AI use as risky felt more able to outsource work by other routes, a pattern the author calls risk substitution.
4. **Control and intention anchored the chain.** Perceived behavioral control was the strongest predictor of intention, and intention the strongest predictor of self-reported misconduct.
5. **Two standard model links reversed sign.** Favorable attitudes toward cheating and pro-cheating norms each came with lower perceived control over it.

## How the model was built

Senali drew 183 valid responses from 200 received (17 removed as incomplete or invalid) through an online panel; participants had to be enrolled in Australian higher education, have completed a written assignment, and have used AI for study. A pilot with 25 students preceded the survey. The model places instructor involvement, detection awareness, and AI risk at the belief-formation layer, where they shape attitudes, norms, and control before intention, rather than adding them as parallel predictors.

The PLS-SEM analysis in SmartPLS 4.1, using 5,000 bootstrap subsamples, explained 66.5% of the variance in behavior and 52.2% in intention, with 39.8% in perceived behavioral control and 31.7% in perceived AI risk.

## Reversed paths and the substitution account

Awareness of detection technologies predicted *lower* perceived risk of using AI (β = −0.561), with a large effect size (f² = 0.430). Senali reads this as students who know the tools also know their limits: detection is inconsistent, so knowledge may breed confidence rather than caution.

The other reversals concern control. Favorable attitudes toward contract cheating predicted lower perceived behavioral control (β = −0.340), and pro-cheating norms did the same (β = −0.266), both opposite to the hypotheses. Senali suggests that in a heavily regulated system students may want to cheat but believe they cannot. Perceived AI risk predicted greater perceived control over contract cheating (β = 0.219), which the author reads as risk substitution: as one strategy looks riskier, another looks more controllable.

Instructor involvement had no direct association with AI risk (β = −0.011), though an indirect route ran through detection awareness (β = −0.144); the direct path's low power (0.067) makes the null inconclusive.

## What the study adds, and what it measured

Senali's theoretical claim is structural: prior studies usually added external constructs as parallel predictors; this one puts them upstream of the beliefs. The setting matters: Australia's TEQSA has blocked 50 illegal academic cheating service websites, a heavily regulated setting where governance and surveillance may outweigh peer influence.

Two boundaries limit the reading. First, the intention and behavior items covered a broader continuum of outsourcing-related misconduct, including unauthorized peer collaboration and online content, not only paid ghostwriting. Second, the measurement model held together, but intention and behavior correlated closely (HTMT = 0.913), so the author used confidence intervals to argue the constructs remain distinct.

## What this means for practice

- **Instructors.** Treat integrity as something you teach: instructor involvement shaped attitudes, detection awareness, and norms, so naming standards and modeling ethical AI use reach three belief targets.
- **Assessment designers.** Design out the opportunity: [[process-oriented-assessment|staged submissions]] with process artifacts, in-class writing, [[oral-assessment|oral defenses]], and [[authentic-assessment|localized tasks]] lower the perceived control that feeds intention.
- **Institutions.** Pair teaching with system-level policy: since instructor involvement was not directly linked to AI risk perception, clear AI-use rules, transparent detection, and consistent enforcement remain institutional work, alongside limits on [[regulation|illegal cheating services]].
- **Faculty developers.** Build professional development around communicating integrity expectations and modeling ethical AI use, not policy compliance alone.
- **Policymakers.** Frame detection as one part of an integrity ecosystem: explain what tools can and cannot do, and pair them with assessment redesign and proportionate penalties rather than deterrence-only messaging.

## Limitations

- The design is cross-sectional and single-source: all constructs came from one [[self-report-measures|self-reported survey]], and no marker variable was included, so common method variance remains possible.
- Sampling was non-probability, and the study did not collect domestic or international status, institution type, or location, so the 183 responses describe a cohort, not a prevalence estimate.
- Detection awareness mainly captured knowledge of detection limits, and perceived risk centered on wrongful flagging and unfair penalties; neither measured AI usage frequency or tool familiarity.
- Intention and behavior covered a continuum of outsourcing-related misconduct rather than paid ghostwriting alone.
- The null instructor-involvement path had low achieved power (0.067) and cannot be read as evidence that instructors do not influence risk perception.

## Citation

Senali, M. G. (2026). [Extending the theory of planned behaviour to explain contract cheating in the age of generative AI: evidence from Australian higher education](https://doi.org/10.1007/s10639-026-14145-3). Education and Information Technologies, 31(17), 9387-9424.
