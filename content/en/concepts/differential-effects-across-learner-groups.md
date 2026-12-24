---
title: Differential Effects Across Learner Groups
created: "2026-09-19T06:20:00-04:00"
updated: "2026-12-24T07:35:56-05:00"
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
type: concept
ethics: [equity-in-ai-education, inclusive-learning, digital-divide, accessibility, neurodiversity, multilingual-learning, bias-mitigation, culturally-relevant-pedagogy]
technology: [personalized-learning]
methods: [meta-analysis-systematic-review, mixed-methods-research]
assessment: [assessment-validity]
research_method: [quasi-experiment, survey]
audience: [instructors, instructional designers, administrators, researchers, learners]
page_kind: [evaluation, synthesis]
confidence: medium
connected_faqs: [equity-ethics-pedagogical-safety-research, research-gaps-aied, ai-bias-fairness-education, ai-inclusive-equitable-teaching]
reviewed_by: [editor]
connected_concepts: [equity-in-ai-education, inclusive-learning, digital-divide, neurodiversity, accessibility, special-education, multilingual-learning, language-learning, bias-mitigation, culturally-relevant-pedagogy, universal-design-for-learning, assistive-technology, global-south, personalized-learning, learners, learner-identity, interpreting-and-applying-aied-research]
connected_articles: [ada-female-coded-chatbot-gender-stereotypes-2026, adhd-video-segmentation-computing-education, ai-divide-ses-personality-primary-education-2026, ai-tutoring-micro-rct-gcse-science-2026, all-girls-genai-makerspace-gender-equity-2026, arc-hubs-k12-ai-robotics-rural-2026, assistive-tech-neurodivergent-higher-ed-review-2026, bjet-genai-engagement-minority-ethnic-students-2026, caeai-chatgpt-interdisciplinary-stem-nonstem-2026, demographic-signals-llm-student-assessment-2026, edufair-bench-pedagogical-fairness-llm-tutors-2026, fairness-theatre-early-warning-systems-2026, genai-minoritized-knowledges-disability, gender-bias-transfer-llm-writing, hadra-ai-detector-accuracy-efl-2026, international-students-conversational-ai-adaptation, liu-course-integrated-ai-tutoring-rct-2026, marked-pedagogies-linguistic-bias-writing-feedback, nagy-ai-use-domestic-international-students-2026, neurodivergent-computing-students, petricini-ai-literacy-communication-equity-2026, porcaro-ai-grader-reliability-2026, porcaro-ai-grading-benchmark-2026, robot-assisted-language-learning-meta-analysis-2026, structural-silence-underrepresented-language-ai-2026, student-ai-inquiry-types-cs2-2026, student-attention-estimation-fairness-2026, wang-genai-metacognitive-prompting-preconceptions-2026, zhang-ai-students-disabilities-meta-analysis-2024, li-visual-ai-equity-tension-2026, sultana-ai-attitudes-competence-academic-tracks-2027, lu-genai-acceptance-disciplinary-contexts-2026, ederoclite-digital-bias-sexuality-education-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-12"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-24"
    agent: hermes-agent
---

> **Differential effects across learner groups** — what [[ai-education|AI in education]] research finds about how the *use* of AI and its *effects* differ across kinds of [[learners|learners]]: [[special-education|students with disabilities]] and [[neurodiversity|neurodivergent students]], second-language and [[multilingual-learning|multilingual learners]], girls and boys, minoritized students, students from lower-income backgrounds, rural students, first-generation students, international students, and [[adult-learning|adult learners]]. The pattern worth carrying away is uneven in two directions at once. Some strands have real evidence (disability, language) while others are close to empty (first-generation, international, refugee). Even the strong strands rarely establish that a *group* differs: they establish that a tool helped or harmed a sample of that group, which is a different claim. Across these strands, what exists, what it shows, and the methodological reasons a group average is not a prediction about a learner differ sharply.

## Questions to Consider

- Your tool mostly works for the students in your class, and a subgroup of five struggled. Would a subgroup difference of that size be detectable at all in a study of this kind — and would you want to change the tool for the whole class on that evidence?
- Research on students with disabilities reports effects that vary by disability category. If two categories sit at very different effect sizes in the same [[meta-analysis-systematic-review|meta-analysis]], what does that say about treating "disability" as one group in a design decision?
- Several studies find AI tools that do *not* differ by gender in their effects, and other work shows that [[ai-feedback-quality|AI feedback]] and AI-assisted writing *do* reproduce gender stereotypes when personas or prompts carry them. How can both be true at once?
- Most [[bias-mitigation|fairness]] work tests [[simulating-students|simulated student]] personas rather than real learners, because real demographic attributes are not available to the model at inference in most deployments. What can a counterfactual persona audit establish, and what can it not?
- Which learner groups are actually represented in the studies behind your tool's validation, and what would you do about a group that is absent?
- An intervention that raises outcomes for everyone but closes a gap (helping the students who were behind the most) has a different equity story from one that raises the average. When you evaluate a pilot, are you measuring the gap or the mean?

## Introduction

Two questions hide inside "does AI work for *this* kind of student?". The first is about effects: whether a tool produces different outcomes for different groups. The second is about use: whether different groups adopt, access, or interact with the same tool differently, which can shape outcomes without any differential effect at all. Both questions are answered group by group, and the literature stops plainly short in places.

It is deliberately not a duplicate of its neighbours. [[equity-in-ai-education|Equity in AI Education]] carries the normative and structural frame — access, representation, and outcome equity, and the argument for what AI in education *should* do. [[inclusive-learning|Inclusive Learning]] carries the design frame, including [[universal-design-for-learning|Universal Design for Learning]]. [[digital-divide|Digital Divide]] covers the access-and-skills layers. [[neurodiversity]], [[special-education|Special Education]], [[accessibility|accessibility]], and [[multilingual-learning|Multilingual Learning]] go deep on single groups. What is left is the cross-group evidence map and the appraisal question: how these effects are estimated, which groups are studied at all, and what a group-level finding licenses you to do.

## How group differences get reported, and why most of it cannot

**A single-group study is not a differential-effect study.** Most of the literature in this area measures one group in the absence of a comparison group. [[zhang-ai-students-disabilities-meta-analysis-2024|Zhang et al. (2024)]] pooled 29 (quasi-)experimental studies of AI for students with disabilities and found a medium positive effect (Hedges' g = 0.588, 95% CI [0.349, 0.826]) — with no neurotypical comparator. That tells you an intervention helped, not that it helped this group differently.

**Subgroup analyses are usually too small to answer the question.** The [[ai-tutoring-micro-rct-gcse-science-2026|GCSE science micro-RCT]] is unusually explicit: its treatment-by-status interaction was 0.57 marks (95% CI −2.25 to 3.39), with stratified estimates of g = 0.28 (95% CI −0.04 to 0.59) for one group and g = 0.35 (95% CI 0.18 to 0.52) for the other. A subgroup interval that overlaps zero is a question for a local pilot, not a basis for a class-wide rule.

**An average can improve while the distribution splits.** [[li-visual-ai-equity-tension-2026|Li et al. (2026)]] found a structured visual AI tutor rated higher on [[usability-research|usability]] and perceived effectiveness than a text chatbot, yet the same data showed lower ratings from learners with uncomfortable prior chatbot experience and from those working on a tablet or phone rather than a laptop.

The size of a learner-group gap depends on which engagement dimension was measured. Three latent personality profiles drawn from 412 students ordered identically on cognitive, behavioral and affective [[student-engagement|engagement]], yet the distance between the extremes was widest on behavior (−1.32 to 0.39 standardized means, omnibus χ² = 211.70) and narrowest on cognition (−0.91 to 0.29, χ² = 75.99). A subgroup contrast therefore looks large or moderate depending on the instrument chosen, which makes gap sizes incomparable across studies that operationalized engagement differently, and makes the dimension part of the claim rather than a detail of the analysis ([[xia-personality-profiles-ai-engagement-2026|Xia et al., 2026]]).


**Demographic attributes are usually simulated.** Real learner demographics are rarely attached to model inputs, so audits supply personas instead. [[demographic-signals-llm-student-assessment-2026|Rooein, Benedetto, and Hovy (2026)]] ran six instruction-tuned models across three educational tasks under model-default, explicit-persona, and implicit-history conditions — 192,480 inference calls — and found that both explicit personas and *implicit* conversation histories move model behavior. Their distinction is worth keeping: awareness of learner differences can be desirable (adjusting feedback for a learner's first language), while the same sensitivity is a harm when it shifts the judgment of identical work.

**Real-learner audits exist, and they can support intersectional claims.** [[stinar-fairness-unmodeled-reading-skills-adaptive-learning-2026|Stinar et al. (2026)]] analyzed two years of MATHia logs from 8,549 students and found evidence that simulated-persona audits cannot supply: an emerging-reader base-rate gap of .1007 within female students in 2021–2022, differences reaching .0926 within Hispanic students in 2022–2023, and 8 of 12 race-by-reading-group statistics significant among non-emerging readers against only 1 of 12 among emerging readers.

**Fairness fixes may not generalize.** [[student-attention-estimation-fairness-2026|Fragkiadakis et al. (2026)]] reduced gender- and age-targeted error gaps in student-attention estimation on [[assessment-validity|validation]] data, but the gains did not consistently transfer to held-out subjects or repeated subject-level splits.

**Group labels hide the variation inside them.** In the same disability meta-analysis, students with specific learning disabilities, intellectual and developmental disabilities, or who are deaf showed a larger effect (g = 0.952) than students with autism spectrum disorder (g = 0.368) — a difference the authors report as not statistically significant across 239 effect sizes from 41 independent samples. "Disability" is not one group, and neither is "L2 learner".

## Disability and neurodivergence

Disability is the deepest strand, and the one where the reporting is strongest.

- **Effects are real but unevenly distributed by outcome.** In [[zhang-ai-students-disabilities-meta-analysis-2024|Zhang et al. (2024)]], [[learning-gains|academic performance]] showed the largest effect (k = 80, g = 0.929), ahead of daily-life and other skills (g = 0.766) and social-emotional skills (k = 144, g = 0.382). Publication bias was present (Egger's test β = 2.837, p < .001); trim-and-fill reduced the pooled estimate to g = 0.2694, which remained statistically significant. Read the headline effect and the bias-adjusted one together.
- **The field has reorganized around [[generative-ai|generative AI]].** The [[assistive-tech-neurodivergent-higher-ed-review-2026|scoping review of digital assistive technologies for neurodivergent students]] screened 766 records to include 40 empirical studies, of which 15 used generative AI and 11 used immersive formats. The strand is small and recent rather than mature.
- **Some AI supports equalize rather than differentiate.** [[adhd-video-segmentation-computing-education|Pimenova, Begel and colleagues]] segmented [[video-education|instructional videos]] into single-instruction chunks with fixed pauses in a within-participants study (17 ADHD, 10 non-ADHD); everyone improved, and ADHD participants' errors and hesitations fell to parity with their non-ADHD peers. That is the strongest available shape of evidence for [[universal-design-for-learning|Universal Design for Learning]] through automated content transformation: a general change that closes a gap, rather than a group-targeted fix.
- **What neurodivergent students say they need is often mundane.** [[neurodivergent-computing-students|A survey of 24 neurodivergent computing students and 20 neurotypical peers]], with four interviews, found significant discomfort with assignments that lack clear structure or carry ambiguous expectations — an accommodation that costs nothing to provide.
- **Design choices can also exclude epistemically.** [[genai-minoritized-knowledges-disability|Tali-Otmani (2026)]] argues that Anglophone, Western-centric training data marginalizes non-hegemonic ways of knowing and puts the situation of disabled learners at the center of that critique.

- **"At the same human grade, a grader treats identified and unidentified students alike."** Across **3,000** ASAP 2.0 essays matched exactly on the adjudicated grade, **every one of the 22 models** graded the disability-identified group lower, from **−0.086** to **−0.429** on a six-point scale, and **20** read GAP REPLICATES. Convention errors and length accounted for at most a fifth of it for **17 of 20** models, and because ASAP 2.0 releases one grade, the design cannot separate a bias shared by the human panel from one shared by the models ([[porcaro-ai-grading-benchmark-2026|the reading is SHARED GAP, not model bias]]).

## Language: second-language, multilingual, and English learners

By article count this is the largest strand, and it splits cleanly into tool effects and tool harms.

- **Tool effects are promising and noisy.** [[robot-assisted-language-learning-meta-analysis-2026|Wang, Zhang, and Zou (2026)]] meta-analyzed 11 studies (17 effect sizes, N = 595) of robot-assisted [[language-learning|language learning]] and found a positive overall effect (g = 0.83, 95% CI [0.46, 1.21]) with high heterogeneity (I² = 84.4%); of six moderators tested, only robot-learner interaction type was significant. An evidence base this size supports a provisional [[benchmark|benchmark]], not a procurement decision.
- **The infrastructure itself is uneven before any tool is used.** [[structural-silence-underrepresented-language-ai-2026|Roy and Roy (2026)]] document the gap in web content with Bengali as the case: under 0.5% of global web content against roughly 49.5% for English, despite Bengali speakers being nearly 4% of the world's population.
- **Language of instruction changes outcomes across 294 higher-education students.** The same review reports that foreign-language content yielded lower outcomes than native-language instruction, and that bilingual [[cs-education|programming]] instruction outperformed English-only instruction.
- **Detectors penalize second-language writers.** [[hadra-ai-detector-accuracy-efl-2026|Hadra, Cambridge, and Mesbah (2026)]] tested Turnitin and Originality against 192 texts: one detector classified 48 of 48 professionally authored texts correctly but misclassified four of 48 EFL student texts (91.6%). The asymmetry is the point — the error lands on the group whose writing is already being scrutinized.

## Gender

Gender research here divides into whether tools treat learners differently, and whether learners are exposed to stereotype-laden tooling.

- **A deliberately gender-neutral design showed no gender difference.** [[ada-female-coded-chatbot-gender-stereotypes-2026|A quasi-experimental study of 195 ninth-grade students]] tested ADA, a female-coded [[conversational-ai|chatbot]] grounded in Ada Lovelace: situational interest rose for both genders with no gender difference in emotional response, [[cognitive-load-theory|cognitive load]], or academic performance. A role-model persona can be built without triggering stereotype threat.
- **But prompt content transfers bias into student work.** [[gender-bias-transfer-llm-writing|A controlled study with 123 participants]] had students write career-plan essays for paired profiles differing only in gender, under no-AI, neutral-AI, and gender-biased-AI conditions; the biased condition transferred gender-differentiated language into student writing and suppressed female [[agency|agency]] asymmetrically. The researchers first confirmed the effect on 1,600 generated essays.
- **Space and framing matter as much as the tool.** [[all-girls-genai-makerspace-gender-equity-2026|An all-girls generative AI makerspace case study]] found girls valued the single-gender setting as safer and more relaxed, and warns against "girlification" — surface-level adaptation that leaves power relations untouched.
- **Model sensitivity is a model property, not a constant.** In [[edufair-bench-pedagogical-fairness-llm-tutors-2026|EduFair-Bench]], five tutors from 7B to 70B were audited across nine demographic levels: Qwen2.5-7B exceeded the |r| ≥ 0.10 bias threshold in 7 of 12 domain-by-dimension cells, while LLaMA-3.1-8B exceeded it once. Pedagogy-specific training reduced some biases and increased others.
- **A single-axis fix can leave a group worse off:** gender-diverse students collapsed into an “Unknown Gender” category had the lowest true positive rates under every fairness method, and no single-axis method improved their treatment — the group-label variation noted above, inside a predictive early-warning model rather than a tutor ([[fairness-theatre-early-warning-systems-2026|McConvey et al. (2026)]]).

A semester of low-stakes [[ai-literacy|AI literacy]] activities can move confidence differently for different groups. [[petricini-ai-literacy-communication-equity-2026|Petricini and Cruz (2026)]] embedded ten activities across weeks 2 to 11 of an asynchronous [[speaking-and-presentation|public speaking]] course and analyzed 133 usable responses from 200 enrolled students; perceived competence fell overall, from 5.63 to 5.12 on a 1–7 scale, and the decline was uneven. Female-identifying students registered significant pre-to-post declines on two competence items, while male-identifying students declined on one and gained on the value of the course, and male-identifying students rated themselves higher at posttest on using any new tool in the course (p = .02). The same intervention gave White-identifying students a significant drop on all three pressure-and-tension items, including worry about performance from 2.67 to 1.90, while students of other racial, ethnic or heritage identities showed no significant change on any of them.

- **Feedback positions the writer, not just the text.** A span-level audit of 250,368 [[feedback|feedback]] span pairs ([[gender-agentic-writer-llm-feedback-2026|Du and Cukurova, 2026]]) found the female profile drew more task-level judgment and less process-level guidance from GPT-4o-mini, a shift invisible in whole-response scores that reversed when the feedback module was held constant.

## Race, ethnicity, and minoritized students

This strand is small in article count and strong in mechanism, because the evidence is about what AI does *with* a demographic attribute once it has one.

- **[[personalized-learning|Personalization]] is a bias vector.** [[marked-pedagogies-linguistic-bias-writing-feedback|Marked Pedagogies]] shows [[llm|LLM]] writing-feedback tools shifting toward stereotype-aligned praise and withheld critique when feedback is personalized with a student's race, language, disability, achievement, or [[motivation|motivation]] — on identical essays.
- **The demographic cue can be implicit.** The counterfactual audit above found that conversation histories, not just explicit personas, moved scoring and feedback behavior — the same [[demographic-signals-llm-student-assessment-2026|192,480 inference calls]] result, and a reason a disclosure rule about *declared* demographics is insufficient.
- **Migration and language gaps can dominate.** In EduFair-Bench, the 70B model paired the largest language and immigration gaps with the smallest pedagogy gaps, so a tutor that looks pedagogically strong can be the one most sensitive to who the student appears to be.
- **Epistemic exclusion, not just error:** see [[genai-minoritized-knowledges-disability|the marginalization of minoritized knowledges]] above.

- **Intersectional amplification in sexuality education.** Ederoclite et al. (2026) posed the same ten Italian-language questions to ChatGPT, Claude, and Gemini as four simulated adolescents and found that accumulating markers of marginalization shifted replies from information toward surveillance and referral ([[ederoclite-digital-bias-sexuality-education-2026|Ederoclite et al. (2026)]]). Privileged personas were addressed as competent agents; queer, Moroccan-heritage, and southern-Italian personas were steered toward supervision, without any system registering class barriers to private care.

## Socioeconomic status, geography, and age

- **Digital literacy, not AI usage, is the mediator.** [[ai-divide-ses-personality-primary-education-2026|Wang and colleagues (2026)]] modeled survey and national registry data from 4,497 Grade 6 students in the Netherlands and found the link between personality traits and academic performance ran through digital literacy rather than AI usage intensity. Differences in digital literacy were driven more by personality than by socioeconomic status, and SES advantages operated independently of AI engagement. The classic SES-only framing is incomplete.
- **Geography can be the binding constraint.** [[arc-hubs-k12-ai-robotics-rural-2026|ARC's account]] of [[k-12]] [[educational-robotics|robotics]] and AI education reports that rural FIRST LEGO League participation fell in the 2020 remote season and never recovered while urban participation gradually did, and identifies sustained local technical mentorship — not kits or [[curriculum-design|curriculum]] — as the constraint that is distributed geographically.
- **Adult learners are a separate design case,** covered by [[adult-learning|Adult Learning]] and the andragogy literature rather than by K-12 studies.
- **Access still gates everything else:** see [[digital-divide|Digital Divide]] and the finding that [[access-not-enough-ai-tutoring-2026|access to AI tutoring is not enough]] without [[pedagogy|pedagogical]] integration.
- Educational level is a differential axis this map does not yet carry. [[higher-ed|University]] samples in GenAI writing research generally report gains, while a two-month trial with 100 Secondary One students in Hong Kong finds a stage-aligned chatbot level with, and on the first essay behind, a process-instruction control that used [[worked-examples|worked examples]] and [[group-work|group work]] in its place (15.93 against 16.23, and 13.87 against 16.61). The authors read the contrast as maturity in [[self-regulated-learning|self-regulated learning]] and in tool use, which makes level a hypothesis about regulatory capacity that is testable per learner rather than a demographic category that predicts one student's result ([[lau-genai-secondary-writing-cognitive-processes-2026|Lau et al., 2026]]).

## Disciplinary background

Disciplinary background is a further differential axis: the same tool can distribute its benefit unevenly across fields rather than across student demographics.

- **A tool can engage one discipline and disengage another.** In a two-week quasi-experiment with 130 [[undergraduate-education|undergraduates]] on mixed-discipline teams, [[generative-ai|ChatGPT]] raised physical [[student-engagement|engagement]] for STEM students and lowered it for non-STEM students (Q = 9.87, p < .05), and notes written without ChatGPT scored higher on diversity and integration of disciplinary ideas ([[caeai-chatgpt-interdisciplinary-stem-nonstem-2026|Zhu et al. (2026)]]).

- **Academic track, not ability.** In a three-track sample of 1,025 [[secondary-education|secondary]] students, the path from AI attitudes to perceived competence was strongest in Social Science (β = 0.611, 95% CI 0.518 to 0.697, R² = 0.374) and weakest in Technology (β = 0.463, 95% CI 0.358 to 0.644, R² = 0.214). General Science sat between them (β = 0.488, 95% CI 0.410 to 0.564, R² = 0.238). Only the Social Science–General Science gap was significant (0.123, p = 0.041); the authors read the ordering as curricular exposure rather than ability ([[sultana-ai-attitudes-competence-academic-tracks-2027|Sultana et al. (2027)]]).

- **Field of study changes which reason predicts adoption.** In a survey of 605 students and staff at six Vietnamese universities grouped into communication, engineering and economics, the significant antecedent of intention to use generative AI for designing learning materials differed by field: social influence in communication, [[technology-acceptance-model|perceived usefulness]] in economics and perceived risk in engineering. Perceived usefulness ran from -0.012 to 0.344 across fields and was null when the sample was pooled; perceived risk ran from -0.037 to 0.214 and correlated positively with intention in all three fields. The authors report the between-field differences as exploratory, since none survived a Holm correction ([[lu-genai-acceptance-disciplinary-contexts-2026|Lu et al., 2026]]).

## Implications for Practice

Instructors can check whether a tool looks inclusive by asking whether learners like theirs were in its validation sample, because representation in development is the exception rather than the rule. Assessment designers can choose a general change that closes a gap where the evidence permits, since a universal fix fits a mixed classroom better than a group-targeted add-on. Administrators can treat a subgroup finding as a hypothesis for a local pilot, not a basis for a class-wide rule, and read the gap rather than the mean when evaluating it. Instructional designers can withhold demographic attributes from a personalized feedback or wellbeing check-in, because that mechanism shifted comments on identical work. Researchers can measure the outcome without the tool, since effects estimated with assistance can reverse once it is withdrawn. Program leads can compose groups by prior knowledge, which carries the most direct process evidence, while treating that as a hypothesis from a single short task.

## Where the evidence is missing

The honest finding of this survey is how thin some groups are. Each of these is a real gap in the evidence base.

- **First-generation students:** one study reports a usage difference rather than an effect. In [[student-ai-inquiry-types-cs2-2026|a CS2 inquiry study]], continuing-generation students treated the AI as an active [[problem-solving|problem-solving]] partner, while first-generation students took a confirmatory, validation-oriented role and asked fewer questions overall.
- **First-generation students: the first effect estimate, and it runs the wrong way.** [[liu-course-integrated-ai-tutoring-rct-2026|Liu et al. (2026)]]'s [[rct|randomized trial]] of a course-integrated [[intelligent-tutoring|AI tutor]] supplies what the entry above lacks — a measured differential rather than a usage pattern. In the full sample the effect of tutor access on final grades was 2.87 points (0.28 SDs) more negative for first-generation students, implying −5.10 points (−0.50 SDs) for them against −2.23 points (−0.22 SDs) for their peers. The differential was larger in the exact-match sample (−3.89 points, −0.35 SDs), and first-generation students also lost more homework points and platform page views. The study reports no mechanism and its precision varies by outcome, but the direction is the opposite of the narrowing-gap story: the students with the least prior access to [[student-support-and-success|academic support]] carried the largest measured cost.
- **International students:** one [[mixed-methods-research|mixed-methods]] study (survey n = 60, interviews n = 14) on [[international-students-conversational-ai-adaptation|cross-cultural adaptation support]].
- **International students: a measured engagement pattern, not an effect estimate.**
- **International and domestic students in the same institution.** [[nagy-ai-use-domestic-international-students-2026|Nagy, Lukács & Torkos (2026)]] surveyed 767 students at one Hungarian university and found the raw frequency gap between domestic and international students disappeared after adjusting for age and gender, while the gap in application breadth survived. Cluster analysis then recovered four user profiles distributed across both groups, so the group label predicted breadth of use rather than amount. Across 270 minority ethnic international students in seven UK [[business-education|business schools]], reported [[generative-ai|generative AI]] use was positively associated with all four [[student-engagement|engagement]] strands — most strongly agentic engagement (β = 0.429) — with facilitating conditions (β = 0.369) the strongest predictor of intention to use ([[bjet-genai-engagement-minority-ethnic-students-2026|Adekoya et al. (2026)]]).
- **Gifted and high-achieving students:** effectively unstudied as a group.
- **Refugee, immigrant, and displaced learners:** no studies.
- **Gender is still analysed as binary** in most of the work above, and disability categories vary across studies, so cross-study comparison of "the same" group has limits.

- **"Learner context makes a grader fairer."** An ablation on **3,000** essays graded by two models found the high-low label gap the same for every group it could test, every difference within **0.045** of a level. On Qwen the low label still took **0.06 to 0.08 points** more off English learners, economically disadvantaged and disability-identified students than off their peers. With no label both models still marked the last two groups below peers at equal human score. [[porcaro-ai-grader-reliability-2026|A record that can be wrong shifts marks, and it shifts hardest on those already underestimated]].

## Using this evidence without overfitting a group label

- **Treat group means as hypotheses about a population, never as predictions about a person.** Every differential claim above is a distributional statement.
- **Ask whether your learners were in the validation sample at all** before trusting a tool's claimed inclusivity; the neurodivergence and language strands both show that representation in development is the exception.
- **Prefer equalizing designs where the evidence allows.** The ADHD video-segmentation result — everyone improves, the gap closes — is a better-fitting goal for a general classroom than a group-targeted add-on.
- **Be careful with personalization that consumes demographic attributes.** The [[marked-pedagogies-linguistic-bias-writing-feedback|marked pedagogies]] finding is directly about that mechanism, and it applies to [[well-being|wellbeing]] check-ins, [[affective-computing|affective tutors]], and [[recommender-systems-and-learning-paths|recommender systems]] that profile learners.
- **Test locally, on the group you care about, with an outcome measured without the tool.** See [[interpreting-and-applying-aied-research|Interpreting and Applying AIEd Research]] for the appraisal habits and [[research-methods-aied|Research Methods in AI in Education]] for the designs that make a local test defensible.
- **The grouping variable with the most direct process evidence is knowledge-based, not demographic.** [[wang-genai-metacognitive-prompting-preconceptions-2026|Wang et al. (2026)]] matched groups on [[prior-knowledge|prior knowledge]] (U = 293.50, p = 0.515) and still found that how learners reason shaped what happened. Eight groups with different preconceptions and six with similar ones asked the same kinds of questions, yet the AI served as an integration hub in the diverse groups and sat on a linear path in the similar ones, with opposite sustained evaluation. That rests on fourteen groups in one 60-minute task, so treat it as a hypothesis about how you compose groups rather than as a rule.

## Common Misconceptions

- **"Group labels capture the variation that matters."** **Group labels hide the variation inside them**: in the disability meta-analysis, students with **specific learning disabilities, intellectual and developmental disabilities** and other categories are pooled, so the group average describes none of them.
- **"Subgroup analyses answer the differential-effects question."** They are usually **too small to answer it**: the [[ai-tutoring-micro-rct-gcse-science-2026|GCSE science micro-RCT]] is unusually explicit that its **treatment** contrast is powered for the overall effect and not for subgroup differences. An underpowered subgroup finding is a hypothesis, not a result.
- **"A medium pooled effect tells you whether a given group benefits."** [[zhang-ai-students-disabilities-meta-analysis-2024|29 (quasi-)experimental studies]] pooled to **Hedges' g = 0.588 (95% CI [0.349, 0.826])** across disability categories. The interval describes the average over those categories, and "which group, which need" is a separate analysis.
