---
title: "Unpacking the impact mechanism of generative AI-based learning analytics technology on student learning engagement: the mediating role of community of inquiry and the moderating role of digital literacy"
created: "2026-12-21T11:05:25-05:00"
updated: "2026-12-21T11:05:25-05:00"
published: "2026-04-24"
type: article
authors: ["Hao Dong", "Ximeng Chen", "Jianglong Shen"]
venue: "International Journal of Educational Technology in Higher Education"
doi: "10.1186/s41239-026-00591-z"
source_url: "https://doi.org/10.1186/s41239-026-00591-z"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, interviews, structural equation modeling]
methods: [mixed-methods-research, quantitative-research, qualitative-research]
discipline: [learning sciences]
level: [undergraduate, higher ed]
audience: [instructors, researchers, administrators, instructional designers]
foundations: [ai-literacy]
pedagogy: [community-of-inquiry, student-engagement]
technology: [generative-ai, learning-analytics]
assessment: [feedback]
ethics: [digital-divide]
sources: ["raw/papers/dong-unpacking-impact-mechanism-generative-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, community-of-inquiry, digital-divide, feedback, generative-ai, learning-analytics, self-regulated-learning, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Dong et al. (2026) ask why [[generative-ai]]-based [[learning-analytics]] technology (GLAT) produces uneven effects on student engagement, arguing that the three presences of the [[community-of-inquiry]] carry much of the effect while a learner's capability to read the system's [[feedback]] sets how much of the resource is used. The study surveyed 400 [[undergraduate-education|undergraduates]] at nine Chinese [[higher-ed|universities]] in two waves and interviewed twelve students, combining partial least squares structural equation modeling with fuzzy-set [[qualitative-research|qualitative]] comparative analysis. GLAT predicted [[student-engagement]] directly, and teaching, cognitive and social presence each carried part of that effect. Higher self-reported [[ai-literacy|digital literacy]], which the authors treat as absorptive capability, strengthened every path and pointed to a possible [[digital-divide|capability gap]]. Four configurations were sufficient for high engagement, including one where strong inquiry presence worked with light technology use. The authors frame this as a resource, capability, performance chain. The design is cross-sectional and single-country, so the ordering of influence rests on theory more than on observed change.

## Key Findings

1. Generative AI-based learning analytics had a direct positive association with learning engagement beyond the indirect routes tested.
2. Cognitive, social and teaching presence each partially mediated the link between the technology and engagement.
3. Teaching presence carried the largest mediated share, ahead of cognitive and social presence.
4. Digital literacy moderated the technology's effect on each presence and on engagement itself: the same tool yielded more for better-prepared students.
5. Four combinations of technology use, inquiry presence and digital literacy were sufficient for high engagement, and no condition alone was necessary.
6. Strong inquiry presence was sufficient for high engagement where technology use was light, and strong cognitive and social presence could offset weak digital skills.

## The mediation mechanism

Dong et al. (2026) start from the Resource-Based View, treating GLAT as a strategic learning resource whose value stays latent until a learner and a learning community convert it; the CoI framework is the conversion mechanism. Their PLS-SEM estimates match that ordering. The direct path from GLAT to engagement was β = 0.317, and the model explained a combined R2 of 0.514. GLAT predicted teaching presence most strongly (β = 0.405), then cognitive presence (β = 0.372) and social presence (β = 0.287); teaching presence also predicted engagement most strongly (β = 0.338). Indirect effects ran through teaching presence (0.137), cognitive presence (0.098) and social presence (0.056), totaling 0.291, or 57.1% of the reported total effect (β = 0.510). The instructor-facing side thus did most of the mediating work, shifting attention from content generation toward how analytics reach teacher action.

## Capability as the boundary condition

Digital literacy entered as a second-order construct covering technical operation, data interpretation, metacognitive self-regulation and social use, and behaved as the absorptive capacity the RBV requires. Interaction terms were positive for cognitive presence (β = 0.117), social presence (β = 0.084), teaching presence (β = 0.134) and engagement (β = 0.102); a Johnson-Neyman probe placed significance at 0.412 standard deviations above the mean. Multi-group tests sharpened this: the direct effect was stronger for science and engineering students (β = 0.382) than for liberal arts students (β = 0.267); the mediated share was 62.4% among juniors and seniors against 48.7% among freshman and sophomore students, with no gender differences. Interviews show the mechanism at the point of interpretation: one student could not read the charts a GLAT task produced, abandoned it, then gained traction after a workshop. The authors concede that digital literacy was modeled as a composite, so which sub-skill matters most remains open.

## Four routes, not one

The fsQCA analysis asks which combinations of conditions are sufficient. No single condition reached the necessity threshold of 0.90, teaching presence coming closest at 0.892, so the authors read engagement as jointly produced. Four configurations were sufficient (solution consistency 0.856, coverage 0.623): GLAT with cognitive and teaching presence plus digital literacy; the same with social presence instead of cognitive; all three presences without the technology; and GLAT with cognitive and social presence but low digital literacy. Predictive tests on a held-out half produced consistency 0.837 and coverage 0.598, and interviews with engaged students who barely used the tool corroborated that route. The result qualifies any claim that technology is the active ingredient. It also sits in tension with the paper's mediation story, because the same self-report data support both an average model and a claim of equifinality.

## What this means for practice

- **Instructors.** Treat the dashboard as a prompt for action: teaching presence carried the largest mediated share, so a timely small-group intervention converts analytics into engagement more than a better summary does.
- **Instructional designers.** Build GLAT into collaborative tasks, such as peer review where AI gives first-pass [[feedback]] that groups then debate, so the tool works through social presence instead of around it.
- **Institutions.** Fund capability alongside deployment. Students who could not read the charts abandoned the tool, so coaching in data interpretation should target groups with weaker measured effects, including liberal arts students; treat the [[digital-divide]] as a design constraint.
- **Educational technology developers.** Design for first-time comprehension: explain visualizations, state the next step, and make output legible to students with weak data skills, who gain least from identical prompts.
- **Researchers.** Report configurational evidence alongside regression models, and disaggregate digital literacy and [[self-regulated-learning]] to identify which capability is worth training.

## Limitations

- The survey was cross-sectional despite a two-week interval between waves, so it cannot show whether engagement followed presence or produced it.
- Participants came from nine universities in Xi'an, Chengdu and Nanning and rated their own tool use, presence and engagement; common-method corrections do not remove shared perceptual bias.
- GLAT was measured as a single construct and digital literacy as a composite, so distinct roles of feedback type or sub-skill could not be tested; self-report measures dominate.
- The fsQCA configurations and the path model rest on the same cases, and the twelve interviewees came from the survey sample; triangulation confirms coherence more than independence.

## Citation

Dong, H., Chen, X., & Shen, J. (2026). [Unpacking the impact mechanism of generative AI-based learning analytics technology on student learning engagement: the mediating role of community of inquiry and the moderating role of digital literacy](https://doi.org/10.1186/s41239-026-00591-z). International Journal of Educational Technology in Higher Education, 23(1), 14.
