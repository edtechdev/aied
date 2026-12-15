---
title: "AI literacy and vocational students’ complex problem-solving skills: a moderated mediation model of systematic thinking, cognitive load, and perceived school ICT support"
doi: "10.3389/fpsyg.2026.1971672"
created: "2026-11-04T14:09:25-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/huang-ai-literacy-vocational-problem-solving-2026.md']
confidence: high
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
discipline: [vocational education]
level: [higher ed]
audience: [instructors, researchers, administrators, curriculum designers]
foundations: [ai-literacy, critical-thinking]
pedagogy: [problem-solving, cognitive-psychology, career-development-and-readiness, professional-training, self-efficacy]
assessment: [self-report-measures]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Huang et al. (2026) report that a three-wave survey of students at Chinese higher [[vocational-education|vocational colleges]] tested whether [[ai-literacy|AI literacy]] is associated with self-reported [[problem-solving|complex problem-solving]] through two cognitive routes — systematic thinking and cognitive load — and whether perceived school ICT support conditions those routes. The total association was positive, with both direct and indirect paths contributing. Both interactions pointed the same way: at higher perceived ICT support, AI literacy was more strongly tied to systematic thinking and more strongly tied to *lower* cognitive load, so the conditional indirect effects grew across the moderator's range.

## Key Findings

1. The study surveyed 784 students at six higher vocational colleges in Guangdong Province three times, four weeks apart and with no intervention in between, and every construct was self-reported.
2. AI literacy went with stronger systematic thinking and with lighter cognitive load, and both of those in turn went with stronger perceived problem-solving, with associations moderate in size throughout.
3. AI literacy was associated with perceived problem-solving both directly and through the two cognitive routes: the total association was 0.480 and the direct path 0.248, with systematic thinking carrying more of the indirect effect than cognitive load did.
4. Perceived school ICT support strengthened the AI literacy link to systematic thinking: where students saw more support, the association nearly doubled, from 0.387 at low support to 0.582 at high support.
5. It strengthened the cognitive-load route in the same direction and more sharply, from −0.231 at low support to −0.769 at high support, so stronger AI literacy went with much lighter perceived load where support was high.
6. Because both routes steepened, the indirect effects grew with support: through cognitive load the conditional indirect effect ran from 0.038 at low support to 0.127 at high support, and the systematic-thinking route rose as well, though less.
7. Splitting cognitive load into intrinsic and extraneous demands left a positive indirect effect through each, and the two did not differ reliably, so the load result does not rest on one dimension.

## What the three waves buy, and what they do not

The design is a [[quantitative-research|three-wave survey]], not a trial. AI literacy, perceived ICT support and demographics were measured at T1; systematic thinking and cognitive load at T2; self-reported CPS at T3. The four-week gaps separate the measures in time but do not establish change, because no construct was measured twice and no baseline levels were collected.

The outcome is the largest interpretive constraint. CPS was measured with an eight-item self-report scale adapted from Promma et al. (2025) covering problem identification, solution generation, iterative testing and stakeholder analysis (α = 0.928). Students rated their own capability, so "complex problem solving" here means perceived [[problem-solving|problem-solving]] capability, and every path above is an association among [[self-report-measures|self-reports]] from the same people.

The instruments are established ones, translated and back-translated: AI literacy from Wang et al. (2023), 12 items across awareness, use, evaluation and ethics (α = 0.870); systematic thinking from Promma et al. (2025), eight items across structuring, reasoning, prioritizing and information integration (α = 0.949); cognitive load from Leppink et al. (2013), six items (α = 0.835); perceived school ICT support from Wang and Zhao (2021), three items (α = 0.840). The five-factor model fitted well (χ² = 542.029, χ²/df = 2.045, CFI = 0.977, RMSEA = 0.037) and beat every collapsed alternative, so the mediators separate.

## Why the cognitive-load pathway is about effort, not difficulty

The negative *a* and negative *b* multiply into a positive indirect effect, which is easy to misread. Students with stronger [[ai-literacy|AI literacy]] reported *lower* scores on the six-item composite of intrinsic and extraneous demands, and lower demands went with higher perceived CPS. Nothing here says AI literacy makes tasks objectively easier. It says familiarity with what a system can do, how prompts are framed and how outputs are checked removes peripheral effort — repeated searches, badly specified prompts, attention to irrelevant output — leaving working memory for problem representation.

The measure is a composite of intrinsic and extraneous items only. The four germane-load items were dropped because germane load indexes constructive processing rather than task or instructional demand, so the finding applies to those six items and not to cognitive load in all its forms. The item-level CFA nonetheless distinguished the two dimensions (one-factor RMSEA = 0.348; two-factor 0.051), and the sensitivity analysis found positive indirect effects through each separately, with a contrast CI spanning zero.

This is where the study sits closest to [[cognitive-load-theory|cognitive load theory]], and furthest from any claim about [[critical-thinking|critical thinking]] as a disposition. Systematic thinking here is a narrow, four-dimension construct — structuring, reasoning, prioritizing, integrating — and the authors explicitly decline to treat it as systems thinking in the broad sense. The 0.303 path from that construct to CPS is the strongest single coefficient in the outcome model.

## The moderator is small in variance and large in interpretation

Perceived school ICT support adds only ΔR² = 0.012 to the systematic-thinking equation, and its own coefficient there is 0.251. What matters is the shape of the interaction, not its size. The AI literacy → systematic thinking slope nearly doubles from 0.387 to 0.582 between one SD below and one SD above the moderator. The AI literacy → cognitive load slope more than triples, from −0.231 to −0.769.

The mechanism the authors propose is opportunity plus relief from friction. Where students perceive accessible resources and timely help, they can test ideas, compare outputs and retry without spending working memory on unstable platforms or unfamiliar interfaces. Where support is thin, the environment itself becomes a demand.

One caution belongs with that story. The moderator is a three-item student perception, not an audit of institutional infrastructure, so the finding cannot underwrite a claim that buying software or staffing a help desk will move cognitive outcomes. Clustering, as noted below, is unmodelled, and the indices of moderated mediation, 0.039 and 0.058, are the results most exposed to that.

## What this means for practice

- **Vocational instructors.** Teach the cognitive moves, not just the tool. The largest coefficient ran through structuring, reasoning, prioritizing and integrating information, so an assignment that has students state the problem, compare two AI outputs with explicit reasons and rank constraints does more than one that merely uses AI.
- **Curriculum designers.** Build AI literacy as a practical capability across programs rather than a standalone module. The scale spans awareness, use, evaluation and ethics, and the indirect effects assume all four are operating on an industry task.
- **Administrators.** Treat perceived access as part of the learning environment, and measure it before investing. The moderation is about what students believe they can reach and whom they can ask; a support service nobody knows about will not show up in these pathways.
- **Researchers.** Report conditional indirect effects at the moderator's actual ±1 SD values, not at arbitrary "high" and "low" points, and model the college level when sampling is institutional.

## Limitations

- All five focal constructs are self-reported by the same respondents at all three waves, and CPS is perceived capability rather than observed performance; shared-method bias cannot be excluded, and the authors' Harman's test (first component 30.07%) and ULMC analysis are post hoc diagnostics only.
- Each construct was measured once, with no baseline for the mediators or the outcome, and the questionnaire does not establish that T2 and T3 responses referred to the same task; the paths describe between-person associations and cannot support within-person change or causal claims.
- Students were nested in six colleges, but class and college identifiers were unavailable, so clustering was not modeled and the standard errors may be understated.
- The cognitive-load composite excludes germane load by design, and the authors caution against generalizing to cognitive load as a whole.
- Attrition from 920 to 784 (136 cases) could not be tested against baseline characteristics, since nonretained cases had no individual records; selective attrition remains possible.
- The sample is confined to higher vocational colleges in one Chinese province, and [[self-efficacy|self-efficacy]], though discussed as theoretical background, was not measured, so it cannot be ruled out as an alternative mechanism.

## Citation

Huang, M., Huang, M., He, T., Yi, X., & Deng, W. (2026). [AI literacy and vocational students’ complex problem-solving skills: a moderated mediation model of systematic thinking, cognitive load, and perceived school ICT support](https://doi.org/10.3389/fpsyg.2026.1971672). *Frontiers in Psychology, 17*, 1971672.
