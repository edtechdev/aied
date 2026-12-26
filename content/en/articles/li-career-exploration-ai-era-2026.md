---
title: "College Students’ Career Exploration in the AI Era: Specification-Dependent Indirect Associations Involving AI-Related Confidence and Competence-Related Worry"
created: "2026-12-26T06:10:00-05:00"
updated: "2026-12-26T06:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/li-career-exploration-ai-era-2026.md"]
authors: ["Hailin Li", "Yang Feng", "Leru Zhang", "Shimin Fu"]
venue: "Behavioral Sciences"
doi: "10.3390/bs16122276"
source_url: "https://www.mdpi.com/2076-328X/16/12/2276"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [psychology education]
level: [higher ed, undergraduate, graduate]
audience: [researchers, instructors, faculty developers, administrators]
foundations: [ai-literacy]
pedagogy: [self-efficacy, career-development-and-readiness]
technology: []
assessment: [educational-measurement, self-report-measures]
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
> **Synthesis:** Li et al. (2026) compare two indirect routes from [[self-efficacy|core self-evaluation]] to [[career-development-and-readiness|career exploration]] among Chinese university students: confidence in learning and working with AI, and worry about lacking work-relevant competence. The study analyzes 793 retained survey responses from six universities in one South China university town, using adjusted regressions, bootstrapped products and item-level [[educational-measurement|confirmatory factor models]]. AI-related confidence carried the larger absolute association in the primary model (0.095 against −0.021), and that ordering held across item-set and latent-domain variants. It reversed, however, in a matched four-trait comparison where adding an equal-loading common factor pushed the contrast to −0.294. Because the confidence items overlapped almost completely with broader AI attitude and value beliefs, and recent work on [[ai-literacy|AI literacy]] warns against collapsing such constructs, the authors read the result as a caution about specification. The relative weight of the two channels, they argue, cannot be settled with [[self-report-measures|self-report]] scores alone.

## Key Findings
1. Core self-evaluation was positively associated with career exploration after covariate adjustment, both directly and in total.
2. Confidence in learning and working with AI carried a positive indirect association linking self-evaluation to exploration.
3. Competence-related worry carried a much smaller indirect association, and its sign shifted once other variables were held constant.
4. The confidence advantage persisted across item-content, latent-domain and response-screening variants, including a stricter duplicate-profile screen.
5. Adding an equal-loading common factor to matched four-trait models reversed the contrast between the two channels.
6. Correlated-domain models of worry produced opposing domain-specific products that canceled out in the aggregate score.

## Two channels from self-evaluation to exploration
The primary model rested on 793 students who completed 44 analytic variables, after screening 907 submissions. Core self-evaluation had a positive direct association with exploration, standardized at 0.353, and an adjusted total of 0.427, so the authors put the direct share at approximately 82.7% of the total coefficient. Both intermediate paths followed the expected pattern: self-evaluation predicted AI-related confidence at 0.398, confidence predicted exploration at 0.238, and self-evaluation predicted worry at −0.272.

The [[anxiety-and-stress|worry]] path was unstable. Its zero-order correlation with exploration was close to zero, but after adjustment the coefficient turned slightly positive at 0.075 and added only 0.005 to explained variance. The product is therefore negative, exactly the ambiguity the authors flag: challenge and hindrance appraisals, which would say whether worry motivates or inhibits action, were not measured. The framework draws on social cognitive career theory, yet exploration-specific efficacy, goals, expectations, supports and barriers sat outside the model, so the channels compare measured beliefs rather than a full [[career-development-and-readiness|career development]] model.

## The ordering depends on measurement
Most score-level variants preserved the confidence advantage. Broader composites gave 0.085, excluding the technology-referencing item gave 0.071, and seven general self-evaluation items gave 0.078. The confidence construct itself was less distinctive than its label suggests: it correlated 0.996 with the attitude and value factor, and a score built from those attitude items alone also carried a positive product of 0.060. The authors therefore describe the association as one of broader AI beliefs, not a clean [[self-efficacy|self-efficacy]] effect.

The decisive check was structural. In matched unadjusted four-trait models with the same 29 indicators and covariate treatment, the contrast was 0.124. Adding a constrained orthogonal common factor moved the confidence product from 0.150 to 0.048 and the worry product from −0.026 to +0.342, reversing the contrast to −0.294 while global fit barely changed. Shared covariance can reflect substantive overlap or response method, and no marker variable was available to separate them.

Domain structure mattered as well. A four-domain worry model fit far better than a single-factor model, and its domain products pointed in opposite directions: negative for digital skills and strategic integration, positive for practical competence and career identity. The aggregate score masked that pattern, a warning about [[educational-measurement|measurement]] for anyone scoring competence worry as one number.

## Where the association concentrates
Exploration was split into three activity clusters. The contrast was 0.084 for reflection and occupational information, 0.081 for career-directed online activity, and 0.034 for advice seeking from teachers, advisers and senior students, whose interval included zero. Confidence showed its smallest product for advice seeking, at 0.058. The authors tie this gradient to proximity: online searches for occupational requirements, courses and industry trends resemble the content of technology confidence, whereas asking a person for advice does not.

Course exposure produced no clear group difference. Of the sample, 610 students reported programming, data analysis or AI coursework and 183 did not, and confidence intervals for all group differences included zero. Course content and prior proficiency were unrecorded, so the comparison is descriptive. A reverse regression carried the sharpest caveat: past exploration predicted current AI-related confidence at 0.278, consistent with students who explored first becoming more confident afterward.

## What this means for practice
- **Instructors.** Treat AI confidence and competence worry as separate signals, and check whether a confident student can actually verify AI-generated occupational information.
- **Faculty developers.** Train staff to read career surveys with measurement in mind, since aggregate worry scores hide domains that pull in opposite directions.
- **Researchers.** Prespecify item sets, model shared method variance explicitly and add independent performance measures before claiming one channel outweighs another.
- **Students.** Treat advice seeking as its own step, because confidence transferred least to conversations with teachers, advisers and senior students.

## Limitations
- Cross-sectional, self-reported design with exploration recalled over the preceding six months, so temporal order is unresolved.
- Six universities in a single Chinese university town, with no participant-level institution identifiers, so clustering and generalization could not be assessed.
- Response quality was uncertain: 42 excluded records shared one response pattern, and 36 retained records plus 85 near-identical pairs remained in the sample.
- AI confidence overlapped almost completely with attitude and value beliefs, and a common method factor could not be separated without a marker variable.
- Item definitions, the specification question and the screening rule were finalized after data inspection, and the analyses were not preregistered.

## Citation

Li, H., Feng, Y., Zhang, L., & Fu, S. (2026). [*College Students’ Career Exploration in the AI Era: Specification-Dependent Indirect Associations Involving AI-Related Confidence and Competence-Related Worry*](https://www.mdpi.com/2076-328X/16/12/2276). *Behavioral Sciences, 16*(12), 2276. https://doi.org/10.3390/bs16122276
