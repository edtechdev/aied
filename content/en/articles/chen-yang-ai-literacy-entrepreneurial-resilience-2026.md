---
title: "Fostering Sustainable Entrepreneurship Education: How AI Literacy Shapes College Students' Entrepreneurial Psychological Resilience"
source_url: "https://doi.org/10.3390/su182312423"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/chen-yang-ai-literacy-entrepreneurial-resilience-2026.md']
confidence: low
contributors: [editor]
evidence_context: educational
discipline: [business education]
level: [higher ed]
methods: [quantitative-research]
research_method: [structural equation modeling]
audience: [instructors, researchers]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---
> **Synthesis:** Chen and Yang surveyed 668 Chinese college students who had completed at least one entrepreneurship course and tested a chain in which AI literacy is modeled as raising the perceived effectiveness of that education, which raises creativity, which raises resilience. Every link was positive and is reported as statistically significant, but most of the association between AI literacy and resilience was direct rather than carried by the two mediators, and the education-effectiveness leg was the weakest. All four constructs were self-reported at a single sitting, so the sequence is a hypothesis laid over correlations, and the resilience measure borrows items written about paid employment.

## Key Findings

1. **AI literacy and resilience moved together, but nothing here orders them.** Students who rated their AI capabilities higher also rated themselves better able to recover from setbacks, with eight background variables in the model and the association reported as significant. One questionnaire at one sitting cannot say which came first.
2. **Most of the association was direct, not mediated.** The two indirect routes carried roughly two-fifths of the total; about three-fifths travelled the direct route. The title promises a pathway, but the mediators do modest work.
3. **Perceived course effectiveness was the weakest leg.** AI literacy explained only about a sixth of the variation in how effective students found their courses, and the route through that judgment was the smallest of the three indirect paths. The authors concede the explanatory power was low.
4. **Creativity carried more than twice as much as the education route.** The strongest single link ran from perceived course effectiveness to creativity, not from AI literacy to anything.
5. **Background advantage tracked resilience more closely than the model's own variables.** Students at higher-tier universities and with an entrepreneur in the family reported stronger resilience; gender, age, hometown, major, study stage and prior venture experience did not.
6. **Those background findings did not survive a change of scale.** Re-run with a different four-item resilience measure, university tier and family background lost significance and prior entrepreneurial experience turned significantly negative, which the authors call instability rather than explain away. The core paths, direct and indirect, kept their direction and significance, and checks for curved relationships and endogeneity did not overturn them.

## Study Design & Method

The study is a cross-sectional online survey of Chinese [[undergraduate-education|undergraduate]] and postgraduate students, run on the Credamo panel in March and April 2026 and screened for at least one entrepreneurship course and some AI experience. Nine hundred and fifty responses came in; 96 were dropped for finishing in under two minutes, 112 for failing one of three attention checks, and 74 for inconsistent answers, leaving 668 valid cases, about 70%. They came from 389 universities, one to ten each. Just under a third were at Double First-Class universities, 55.5% at other public universities, 9.3% at private ones and 4.2% at vocational institutions; 66.17% were women, 52.40% majored in social sciences, and 45.81% had no entrepreneur in the family.

All four constructs are self-report on seven-point scales adapted from published instruments. AI literacy is a second-order construct over four three-item dimensions: awareness, usage, evaluation and ethics. Resilience uses six items from a work-resilience scale, perceived effectiveness five, and creativity four. The resilience and creativity items were written for jobs, so respondents were told to answer about coursework and simulated ventures; the authors concede the occupational framing may have persisted.

Estimation used partial least squares structural equation modeling in SmartPLS, with 5,000 bootstrap resamples and eight controls on the outcome. Robustness work covers an alternative four-item resilience scale, a Gaussian copula check for endogeneity, quadratic terms, and three common-method checks: a first factor at 30.5% of variance, collinearity under threshold, and a small latent method factor.

## Why the pathway is a hypothesis rather than a finding

Conservation of resources theory supplies the ordering. AI literacy is cast as a personal technological resource, perceived course effectiveness as a contextual resource supplied by the university, creativity as a trait resource, and resilience as the psychological resource at the end. Resources are invested to gain further resources, so the chain runs technological, contextual, trait, psychological.

They are equally consistent with other orderings. Creativity could make a course feel more effective rather than the reverse; resilience could make a student more creative under criticism; or one disposition could lift every self-report at once. Because all four variables were measured in the same session by the same people, the arrows are choices rather than observations. The authors say as much: the ordered relationships are not causal in the strict sense and reflect only an interdependent pattern.

The place where the ordering matters most is also where it is weakest. The paper's stated gap is that earlier work ran through anxiety or self-efficacy and never through educational pathways, yet the pathway it supplies — perceived course effectiveness — is the leg that carries least. What the data best support is the modest claim that students who feel competent with AI also feel their course taught them something.

## An outcome that is not learning

Entrepreneurial psychological resilience is not a learning outcome. The six items ask whether the respondent has trouble recovering from a setback, manages difficulties one way or another, can be "on my own" at work, takes stressful things in stride, and feels able to handle many things at once. Even answering about coursework, a student reports a self-image of coping, not a demonstrated capacity, and nothing connects it to grades, to the quality of a business plan, or to whether anyone later starts a venture.

The authors separate their students from working professionals on the grounds that most have never traded, so their resilience is preparatory and their adversity simulated: failed projects, critical feedback, uncertain decisions. They concede that real entrepreneurship involves money, market failure, legal exposure and team conflict, and that these results cannot be generalized to it. The distinction is right, and it shrinks the claim — this is a study of how students describe themselves inside a course.

The theoretical machinery inherits the problem. Calling AI literacy a resource and resilience another makes the relationship sound like plumbing, but both are measured by asking students to agree with statements about themselves. A generally upbeat student will agree with all four sets of items, and the model reads that as a chain of resources. The common-method checks reduce this worry without removing it.

## Connection to the broader knowledge base

The study belongs with the [[ai-literacy|AI literacy]] literature, and its four-dimension operationalization is the useful part: awareness, usage, evaluation and ethics are scored separately, so any claim about AI literacy can be checked against which part moved. The evaluation dimension is essentially [[human-in-the-loop-ai|human oversight]] of outputs, choosing among candidate solutions a system produced. The theoretical move — delegating routine work frees capacity for better work — is the favorable reading of [[cognitive-offloading]], while the overreliance literature reads the same move as a risk, and nothing in this design distinguishes the two.

## What this means for practice

- **Entrepreneurship instructors.** Teach evaluation and ethics explicitly, as part of the [[curriculum-design|curriculum]], rather than assuming tool training covers them. They are what separates using a model from supervising one.
- **Programme leaders.** Do not present this as evidence that an AI literacy module makes students more resilient. The measured path through course effectiveness was the weakest in the model, and nothing here manipulated what a course contained.
- **Student support staff.** Treat the background findings as questions, not criteria. University tier and family business background moved under one measure and not the other, so they will not bear targeting.
- **Researchers.** If the claim is that education builds resilience, measure it before and after, ideally with an unaided task. The paper's own robustness work shows how much the answer depends on which scale you pick.
- **Anyone citing it.** Keep the outcome in view: self-reported coping in simulated coursework, not learning gains and not venture survival.

## Limitations

- Cross-sectional, single-source, self-report: those three are the binding constraint, and the authors name them.
- The serial order cannot be tested, and null endogeneity checks only reduce the worry.
- The sample came from a commercial survey panel and was screened for prior entrepreneurship education and AI experience, over-representing students with interest and resources; two-thirds were women and over half had an entrepreneur in the family.
- Reliability for the four AI-literacy dimensions sat between 0.61 and 0.69, below the conventional threshold, which the authors defend because three-item scales get a lower bar; two resilience items loaded weakly and were kept for content coverage.
- The ethics review was waived rather than approved, and the data are available only on request, so the analysis cannot be re-run independently.

## Citation

Chen, X., & Yang, B. (2026). [*Fostering Sustainable Entrepreneurship Education: How AI Literacy Shapes College Students' Entrepreneurial Psychological Resilience*](https://doi.org/10.3390/su182312423). *Sustainability*, 18, 12423.
