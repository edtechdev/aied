---
title: "Individual Differences in Reliance on Generative AI in Schoolwork: The Role of Executive Functioning Difficulties, Perceived Usefulness, and Habitual Use"
created: "2026-09-18T15:20:00-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
foundations: [cognitive-offloading]
pedagogy: [self-regulated-learning, metacognition, self-efficacy]
technology: [generative-ai, llm]
methods: [quantitative-research]
research_method: [survey, structural equation modeling]
level: [secondary, k 12]
audience: [researchers, instructors, instructional designers, learners]
page_kind: [evaluation]
sources: ['raw/papers/genai-reliance-executive-functioning-2026.md']
confidence: high
connected_notebooks:
  - title: "Generative AI reliance and executive functioning"
    url: https://notebooklm.link.google/Q0iPRc8FGXFu
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Klarin, Hoff, and Daukantaitė ask which adolescents turn to [[generative-ai|generative AI]] in their schoolwork as a preferred route rather than one option among several — reliance, defined as preferring GenAI over one's own effort or [[teacher-role|teacher]] support together with difficulty initiating schoolwork without it. Two Swedish community samples of [[learners|adolescents]], 849 lower [[secondary-education|secondary]] (analytic n = 735) and 898 upper secondary (analytic n = 839) students, completed the BRIEF2 self-report of everyday [[executive-function|executive functioning]] (EF) difficulties alongside brief scales for [[technology-acceptance-model|perceived usefulness]], habitual use and reliance. Using structural equation modeling the authors test a sequential mediation: EF difficulties → perceived usefulness → habitual use → reliance. EF difficulties were positively associated with all three generative AI measures, the sequential indirect path through perceived usefulness and habitual use was significant in both age groups, and the direct path survived — perceived usefulness carried the most consistent indirect association, while the habitual-use-only pathway was weak. The authors deliberately read reliance as agnostic: for students who struggle with planning, task initiation and [[cognitive-psychology|working memory]], turning to GenAI may be adaptive compensation rather than a habit risk. That reframes the question from whether students use AI to which students need support using it well.

## Key Findings

1. **EF difficulties track every GenAI-related measure, in both school groups.** Executive-function difficulties went with higher perceived usefulness, more habitual use and greater reliance in both groups; the association was consistently strongest for reliance itself, though every link was modest rather than large.
2. **Perceived usefulness sat at the centre of the model.** It was strongly tied to habitual use and to reliance, and habitual use was the strongest correlate of reliance; both structural paths, from usefulness into habitual use and from habitual use into reliance, were strong.
3. **A sequential indirect pathway replicated across both groups.** The route from EF difficulties through perceived usefulness and then habitual use to reliance was significant in both groups, though the indirect effect was small in absolute size in each.
4. **Perceived usefulness was the more consistent mediator.** The indirect path through perceived usefulness alone held in both groups, whereas the path through habitual use alone was unreliable among younger students and barely reliable among older ones — despite habitual use being reliance's strongest correlate.
5. **EF difficulties retained a direct association with reliance.** With both mediators in the model the direct path stayed significant in both groups, signaling that perceived usefulness and habitual use do not fully explain the link and that other mechanisms remain open.
6. **The three-factor measurement model was needed, reliable and mostly invariant.** Perceived usefulness, habitual use and reliance fitted better as three factors than one or two, and the structure held across school groups — though not in latent means, so only associations could be compared.
7. **Use was near-universal and skewed toward reliance.** Only 13.3% of lower secondary and 6.1% of upper secondary students never used GenAI for schoolwork, and ChatGPT dominated among users. The [[meta-analysis-systematic-review|literature review]] grounding the model draws on cognitive-offloading evidence, but the design is cross-sectional.

## How reliance and executive functioning were measured

Reliance is the paper's central construct and the authors separate it carefully from neighbours. It is defined as a dispositional tendency to turn to GenAI in preference to one's own effort or teacher support, together with difficulty initiating schoolwork without it, and it is measured with just three items (for example, preferring an AI tool over asking the teacher, and "I have difficulties initiating tasks without the use of AI") rated 1–5. Crucially, the authors position the measure as agnostic about outcomes: reliance is not [[cognitive-offloading|cognitive offloading]] in the harmful sense, not overreliance (accepting AI output without independent evaluation) and not cognitive substitution (removing effort a task was meant to exercise). Whether a reliance score is adaptive or maladaptive depends on whether output is evaluated, whether the effort saved is reinvested, and whether the task was meant to exercise the outsourced ability — questions the three-item scale cannot answer.

Executive functioning (EF) is measured with the Behavior Rating Inventory of Executive Function, Second Edition (BRIEF2) Self-Report Form, a 55-item instrument for ages 11–18 with seven clinical scales (Inhibition, Self-monitoring, Shift, Emotional Control, Task Completion, Working Memory, Planning/Organization) feeding three indices and a Global Executive Composite. Only the GEC is used, matching the study's aim of capturing overall everyday EF difficulties rather than specific domains — a choice the authors also flag as a limitation. Higher scores mean greater difficulty. Perceived usefulness (seven items) and habitual use (three items, adapted from Limayem et al. 2007) complete the model, the latter capturing automaticity rather than mere frequency.

## Design, sample and analysis

The study is part of the [[well-being|well-being]] in the school environment project at Lund University and uses two cross-sectional Swedish community samples analyzed separately because lower secondary (compulsory) and upper secondary (non-compulsory) schooling are distinct developmental and educational contexts. The lower secondary sample was 849 students (M age = 14.8 years, 49.4% girls, four schools, 72% response rate); the upper secondary sample was 898 students (M age = 17.4 years, 55.2% girls, one school of about 1,350, 67% response rate). After excluding invalid responders and the 13.3% and 6.1% who never used GenAI, the analytic samples were 735 and 839. Surveys were administered digitally during class in about 20 minutes, with opt-out consent from guardians and digital informed consent from students; the study was approved by the Swedish Ethical Review Authority (2021-01666, 2024-01276-02) and funded by the Swedish Research Council (2025-05241).

Analysis proceeded through confirmatory factor analysis to establish that perceived usefulness, habitual use and reliance were distinguishable constructs, measurement-invariance testing across school groups, Pearson correlations, and structural equation modeling with maximum likelihood estimation (robust ML sensitivity checks matched the main results). Latent variables were used throughout, and indirect effects were judged significant when the 95% confidence interval excluded zero. [[self-report-measures|Self-report]] was the only measurement channel for every latent variable, which the authors treat as a substantive limitation.

## Results: which predictors carry the weight

Two things stand out. First, EF difficulties are reliably but modestly associated with how adolescents perceive and use [[generative-ai|GenAI]]: the correlations with perceived usefulness, habitual use and reliance are small-to-moderate, and the total sequential indirect effect (β = .08–.10) is small. Second, the mediators among themselves are tightly bound — perceived usefulness to habitual use (β = .72–.76) and habitual use to reliance (β = .60–.69) are very large paths. The consequence is that the model's explanatory muscle lies largely in the habit-and-usefulness chain, not in the EF→GenAI edge.

The comparison of specific indirect effects is the paper's most delicate result. Habitual use has the strongest bivariate and structural association with reliance, yet its role as a mediator from EF difficulties is inconsistent — significant only in the older group and borderline in the younger. Perceived usefulness, less dramatic on its own, mediated in both groups. The authors' reading is that perceived usefulness is the more robust individual-difference link between EF difficulties and reliance, and they highlight its conceptual fit: GenAI [[scaffolding|scaffolds]] exactly the operations — task initiation, planning, organization, working memory, summarization — that students with greater EF difficulties find costlier, which plausibly inflates how useful the tool feels.

## Reading the finding: compensatory strategy or habit risk

The authors resist the deficit framing that a bare reliance score invites. Because reliance is defined without reference to evaluation or substitution, and because GenAI supports precisely the executive operations these students struggle with, greater reliance "need not in itself indicate maladaptive use" and may reflect adaptive compensation for demands the student would otherwise fail to manage. Repeated [[self-regulated-learning|self-regulation]] research is invoked here: GenAI can act as an adaptive scaffold that helps students initiate tasks and overcome obstacles, and the habit literature (dual-process accounts of automatic versus deliberative control) explains why an initially deliberate choice can harden into a default. The tension the paper leaves open is that the same automaticity that supports a struggling student can also crowd out the effortful processing learning depends on — recent experimental work finds weaker comprehension and retention when an unrestricted [[conversational-ai|chatbot]] substitutes for thinking (Bastani et al. 2025; Kreijkes et al. 2026), whereas hint-first chatboxes do not. Reliance, overreliance and cognitive substitution are the three constructs a future measure must prise apart, and reliance should not be assumed to displace teacher or peer [[help-seeking|help seeking]], which evidence suggests persists alongside GenAI adoption.

For [[student-experience|students]] with EF difficulties the practical message is therefore a design and support message rather than a prohibition message. If the students most likely to lean on GenAI are those for whom schoolwork's executive demands are highest, then support aimed at "effective AI use" should acknowledge variation in EF and self-regulatory capacity, and should ask how and why a student uses the tool rather than only whether they do. Banning or blanket-warning approaches treat reliance as uniform and risk withdrawing a genuine scaffold from the students who benefit most, while ignoring the students for whom reliance quietly substitutes for the effort a task was meant to build.

## Implications, limitations and what does not transfer

Implications follow the individual-differences frame. The consistency of the pattern across both school groups, and the replication of the EF→perceived-usefulness association from the authors' earlier study (Klarin et al. 2024), suggest the associations are not an artifact of one age band. Still, the paper is candid about its limits. The data are cross-sectional, so no temporal ordering or causality can be claimed and reciprocal paths are plausible — reliance and [[cognitive-offloading|offloading]] could themselves shape students' perceived EF difficulties. The upper secondary sample came from a single school, so replication across settings with different policies and [[pedagogy|teaching practices]] is needed. Every construct is self-reported, raising common-method-variance and shared-response-bias concerns, and the BRIEF2 GEC cannot show whether specific EF domains (working memory versus inhibition, say) behave differently. The models were not adjusted for gender, age, achievement, socioeconomic background or neurodevelopmental conditions such as [[neurodiversity|ADHD and autism]], so unmeasured confounds may inflate the associations. The three-item reliance measure is new and needs further psychometric validation against cognitive offloading, cognitive substitution, overreliance and academic help seeking. Finally, the model captures only some of the relevant factors — broader acceptance frameworks add social influence, facilitating conditions and hedonic [[motivation|motivation]], and stable traits such as personality may matter too. Confidence in the article rests on the large samples, high response rates, latent-variable modeling and replicated EF–usefulness link, not on any [[learning-gains|learning-outcome]] claim, which the design cannot support.

## What this means for practice

- **Educators.** Ask how and why a student uses [[generative-ai|GenAI]], not whether they do: reliance tracked executive-function difficulties in both samples (r = .33 lower secondary, .28 upper secondary) and may be adaptive compensation, so bans or blanket warnings risk withdrawing a scaffold from the students who need it most.
- **Educators.** Pair tool access with the two safeguards the reliance measure cannot see — evaluating the output and reinvesting the effort saved — because reliance as measured is defined without reference to [[cognitive-offloading|overreliance]] or cognitive substitution.
- **Learning designers.** Build support around the operations students report as hardest (task initiation, planning, organization, working memory) and add hint-first or gated help, since [[technology-acceptance-model|perceived usefulness]] turned into habit at β = .72–.76 and habit into reliance at β = .60–.69.
- **Researchers.** Validate the new three-item reliance scale against overreliance, cognitive substitution and academic [[help-seeking|help-seeking]] before using it as an outcome, and collect at least one measurement channel besides [[self-report-measures|self-report]].

## Limitations

- Both samples are cross-sectional Swedish community surveys completed in a single ~20-minute in-class sitting, so no temporal ordering is identifiable and reliance could equally shape students' perceived executive difficulties.
- The upper secondary sample came from one school of about 1,350 students (67% response rate; analytic n = 839), so the age-group comparison is not replicated across settings, policies or teaching practices.
- Every construct is self-reported on the same instrument, inviting common-method variance, and executive functioning was captured only as the BRIEF2 Global Executive Composite, so domain-level differences (working memory versus inhibition) cannot be tested.
- The models were unadjusted for gender, age, achievement, socioeconomic background or neurodevelopmental conditions, and the three-item reliance measure is new and not yet validated against its neighboring constructs.

## Citation

Klarin, J., Hoff, E., & Daukantaitė, D. (2026). [*Individual Differences in Reliance on Generative AI in Schoolwork: The Role of Executive Functioning Difficulties, Perceived Usefulness, and Habitual Use*](https://osf.io/preprints/psyarxiv/2rafb). PsyArXiv preprint, version 6, published 2026-09-17. (Lund University)
