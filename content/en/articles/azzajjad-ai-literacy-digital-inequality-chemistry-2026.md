---
title: "Digital inequality and AI literacy among chemistry students: The role of student agency in rural-center, semi-remote, and remote schools"
created: "2026-12-05T10:16:00-05:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
level: [secondary, k 12]
audience: [researchers, administrators, policymakers]
technology: [generative-ai]
foundations: [ai-literacy, agency]
ethics: [equity-in-ai-education]
confidence: medium
sources: ['raw/papers/azzajjad-ai-literacy-digital-inequality-chemistry-2026.md']
source_url: "https://doi.org/10.30862/accej.v9i2.1378"
doi: "10.30862/accej.v9i2.1378"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Azzajjad and Ahmar (2026) surveyed 236 [[chemistry-education|chemistry students]] in grades 10 to 12 across eight [[k-12|schools]] in Donggala Regency, Central Sulawesi, sorted by how far each school sits from central education services. In a partial least squares model, perceived [[digital-divide|digital inequality]] predicted lower AI-assisted learning and lower critical [[ai-literacy|AI literacy]], and both of those predicted more [[agency|student agency]], which in turn predicted a higher perceived learning benefit. The indirect chain is the paper's argument: inequality does not only remove access, it works through the literacy and agency a student brings to the tool. The authors are careful about the ceiling on that claim, since every construct is a five-point self-report and the instrument is domain-general, so the "chemistry students" framing describes the sample rather than the subject matter.

## Key Findings

1. **Inequality tracked both literacies downward.** Perceived digital inequality was negatively associated with AI-assisted learning, at a standardized coefficient of −0.574, and with critical AI literacy at −0.556, and the model explained 33.0% and 30.9% of their variance.
2. **Literacy predicted agency.** AI-assisted learning, at 0.359, and critical AI literacy, at 0.454, were each positively associated with student agency, which the model explained 53.9% of.
3. **Agency carried most of the path to benefit.** Student agency was associated with perceived learning benefit at 0.452, and the two indirect routes through it, 0.162 from AI-assisted learning and 0.205 from critical AI literacy, both excluded zero.
4. **Inequality reached benefit only through the literacy routes.** The two negative indirect paths to perceived benefit were −0.093 through AI-assisted learning and −0.114 through critical AI literacy.
5. **Remoteness showed a gradient, not a cliff.** Mean scores on all four constructs were highest in Rural-Center schools (3.24 to 3.35) and lowest in Remote schools (2.67 to 2.79), with Semi-Remote schools closer to Remote: perceived inequality differed by 0.69 points between Rural-Center and Semi-Remote but only 0.14 between Semi-Remote and Remote.
6. **The inequality path did not differ by location group.** The multigroup comparison found no significant difference in the digital-inequality to AI-assisted-learning coefficient across the three types, though group sizes of 58 to 89 limit the power to detect one.
7. **Everything here is perception.** The instrument is domain-general and self-reported, so the study measures what students believe about their access, literacy, agency and benefit, not tested literacy or measured learning.

## What the study did

The sample was one intact class per school, purposively selected from eight schools in one Indonesian regency: 89 students in Rural-Center schools, 89 in Semi-Remote and 58 in Remote, 129 female and 107 male, mean age 16.3. The instrument measured five reflective constructs on a five-point scale: digital inequality (5 items), AI-assisted learning (5), critical AI literacy (5), student agency (5) and perceived learning benefit (4). None of the items referred to chemistry content, which the authors state plainly: the study is about general AI-related learning perceptions held by chemistry students.

Analysis used PLS-SEM in SmartPLS 4 with 1,000 bootstrap resamples, evaluating the measurement model on loadings above 0.70, composite reliability, average variance extracted and the heterotrait-monotrait ratio, then the structural paths and specific indirect effects. The authors report the conventional benchmarks and apply them honestly: explanatory power was weak for the two literacy constructs and moderate for agency and benefit, so roughly a third of the variance in literacy is left to factors the model does not contain.

## Why the mediation matters

The interesting move is treating [[agency|agency]] as the hinge rather than access. A digital-inequality account that stops at devices would predict that connectivity fixes the problem. This model says the association between inequality and perceived benefit runs through what students can do with the tool and how critically they read it, with the indirect paths carrying real but modest coefficients: −0.093 and −0.114 against a direct literacy-to-benefit path of 0.383 for AI-assisted learning.

The gradient result complicates the usual urban-rural binary. Semi-Remote schools looked much more like Remote schools than like Rural-Center ones on perceived inequality, which fits the first-level digital divide literature the authors cite and suggests that distance from services has a threshold rather than a smooth slope. The absence of a significant multigroup difference is weaker evidence than it appears, since the smallest group is 58 and the authors say so.

## What it cannot say

Two limits bound the contribution. The design is cross-sectional, so the arrows are theoretical: nothing here shows that reducing inequality would raise literacy, or that raising agency would raise benefit. And every construct is self-report, with perceived learning benefit standing in for learning. The authors also note that no significance tests were run on the mean comparisons across location types, so the descriptive gradient should not be read as a tested difference. Within those limits the study is a useful reminder for [[equity-in-ai-education|equity]] work: the variable that connects access to outcome is the student's literacy and sense of control, both of which are teachable in a way that bandwidth is not.

## What this means for practice

- **Instructors.** Teach critical reading of AI output alongside access to it: the literacy route carried the association with perceived benefit, and it is the part a classroom can change.
- **Administrators.** Measure perceived access and literacy separately before rolling out a tool; a device program that leaves both flat is addressing the first-level divide only.
- **Policymakers.** Treat remoteness as a threshold rather than a gradient when allocating support, since the Semi-Remote schools in this sample sat closer to Remote than to Rural-Center on perceived inequality.
- **Researchers.** Pair self-report constructs with a tested literacy measure before claiming that literacy mediates an outcome; this model establishes association and a plausible mechanism, not either causal step.

## Limitations

- Cross-sectional survey of 236 students in one Indonesian regency, so the paths are associations and not causal estimates.
- All five constructs are self-reported on a five-point scale, including perceived learning benefit, which is not a learning measure.
- The instrument is domain-general, so the chemistry framing describes the sample and not the content of the items.
- Group sizes of 58 to 89 limit power, and no significance tests were run on the location means.
- Explanatory power is weak for both literacy constructs, leaving most of their variance unmodeled.

## Citation

Azzajjad, M. F., & Ahmar, D. S. (2026). [Digital inequality and AI literacy among chemistry students: The role of student agency in rural-center, semi-remote, and remote schools](https://doi.org/10.30862/accej.v9i2.1378). *Arfak Chem: Chemistry Education Journal, 9*(2), 887–899. https://doi.org/10.30862/accej.v9i2.1378
