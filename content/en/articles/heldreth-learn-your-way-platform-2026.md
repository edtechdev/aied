---
title: "An experimental evaluation of an AI-powered interactive learning platform"
created: "2026-11-11T07:36:47-05:00"
updated: "2026-12-22T15:59:27-05:00"
type: article
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
audience: [researchers, instructors]
sources: ['raw/papers/heldreth-learn-your-way-platform-2026.md']
source_url: "https://doi.org/10.3389/frai.2026.1783117"
doi: "10.3389/frai.2026.1783117"
source_depth: full text
confidence: high
foundations: [ai-literacy]
pedagogy: [scaffolding]
technology: [generative-ai, adaptive-learning, personalized-learning]
assessment: [formative-assessment, feedback]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-14"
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
    date: "2026-12-22"
    agent: hermes-agent
verified: [citation, numbers, links]
---

> **Synthesis:** Heldreth et al. (2026) report that a structured, AI-generated reading environment produced better recall than the same textbook chapter as a PDF — immediately and again three to seven days later — and students rated it more useful. Heldreth and colleagues randomly assigned 60 US high school students to *Learn Your Way*, which turns the chapter into five formats with embedded quizzes and feedback, or to the PDF. The catch is that the comparison bundled reformatting, practice and choice together: the PDF had no quizzes or feedback, so the trial cannot say which ingredient mattered, and the platform's developer ran the evaluation. Within those limits, [[personalized-learning|personalized]] reading with [[feedback|feedback]] beat a static [[secondary-education|high school]] textbook, the arrangement many classrooms still default to.

## Key Findings

1. **Students learned more with the platform, and kept the edge.** The platform group outscored the textbook group on the end-of-session test and was still ahead on a follow-up taken three to seven days later.
2. **Nothing decayed in between.** Both groups scored about the same share correct at the follow-up as at the first test, so the platform's advantage persisted rather than fading.
3. **Students preferred the platform on every statement asked.** They found it more useful for learning, felt more comfortable taking the assessment, and were more confident it would make them effective; all seven agreement items moved the same way after correction.
4. **Time on task did not explain the difference.** Platform students spent longer on average, but extra minutes were not associated with higher scores in either group.
5. **Using more formats was not better.** Every platform student read the immersive text and used the quiz feature; those who added slides, mind maps, audio or video did not score significantly higher than those who did not.
6. **The groups started equal.** Reading comprehension, topic familiarity, interest and expected difficulty were equivalent before the session.
7. **The comparison bundles several changes at once.** The textbook condition had no quizzes, feedback or reformatting, so the trial cannot attribute the gain to AI rather than to practice with feedback.

## What the study did

Sixty high school students aged 15–18 from the Chicago area were recruited through a research vendor, Bold Insight, and compensated for study time, travel and the follow-up survey. Recruitment deliberately drew from rural (17), urban (18) and suburban (25) areas. The sample was 52% male, 47% female and 1% non-binary, and students came from all four high school grades. A reading-comprehension screener admitted students scoring within one standard deviation of the mean, and the study excluded students who needed test-taking accommodations. Participants were then randomly assigned, thirty to each condition. Baseline checks confirmed the groups were comparable: [[reading-education|reading comprehension]] averaged 6.5 and 6.7 out of 10, and topic familiarity, interest and perceived assessment difficulty did not differ significantly.

The experiment was a single 90-minute in-person session. Students were told to imagine their [[teacher-role|teacher]] had asked them to learn the chapter and then take an assessment; the material was a neuroscience textbook chapter, "Brain Development During Adolescence," selected by a panel of [[pedagogy|pedagogy]] experts. The textbook group read it in a web-based PDF reader. The platform group chose a grade level and interests such as music or video games, then began in Immersive Text. All participants had up to 40 minutes with the material and had to spend at least 20. The learning phase was followed by a roughly 10-minute immediate assessment, a 5-minute learning-experience questionnaire and a 30-minute [[qualitative-research|qualitative]] interview. Three days later each student received a brief follow-up test by email, and 58 of the 60 completed it within the three-to-seven-day window.

Assessments were written by pedagogy experts against [[bloom-taxonomy]]. The immediate test combined short answer, single-answer and multi-answer multiple choice, and matching items, and was scored out of 12 points; the follow-up held one short-answer, one single-answer multiple-choice and one matching item and was scored out of 6. Short answers were scored with a 3-point [[rubrics|rubric]] by a pedagogy expert, with a second rater scoring one third of the responses blind to condition. Because the distributions were non-normal, outcomes were tested with one-sided Wilcoxon-Mann-Whitney tests; experience ratings were adjusted with the Benjamini-Hochberg procedure at a 0.05 false discovery rate. Generalized additive models tested whether time on task or the length of the follow-up delay predicted scores, and interviews were analyzed thematically until the team judged the themes saturated.

## What the platform is designed to do

Learn Your Way presents five formats from one chapter, and the authors describe it as an experimental research platform, not a classroom product. Immersive Text chunks the material into smaller sections, re-levels it to the chosen grade and adds embedded questions, section quizzes (QuizMe), AI-generated images and summaries, a timeline and memory aids. Slides add fill-in-the-blank reflection prompts; Video is a narrated slide deck; Audio Lesson stages the content as a conversation between an AI-powered teacher and a virtual student who asks questions and voices common [[misconceptions|misconceptions]]; and Mindmap arranges the knowledge as a zoomable hierarchy. Students could open the original PDF at any time, and the entry screen asked for a grade level and interests so the generated text could be adapted.

The design rests on two claims. The first is that multiple representations of the same content build a richer mental model than one, drawing on Mayer's multimedia learning principles and dual coding. The second is that choosing among representations supports autonomy, which [[self-determination-theory|self-determination theory]] treats as a precursor to [[motivation|intrinsic motivation]] and effort. A third thread in the design is [[self-regulated-learning|self-regulation]]: tracking progress and reviewing gaps is meant to support [[metacognition|metacognitive]] monitoring. Before the trial, pedagogy experts rated the transformations against a shared rubric covering accuracy (fidelity to the source), coverage (whether all key concepts were addressed) and learning-science principles; every modality averaged 0.9 or higher on a 0–1 scale.

## What the scores and surveys showed

On the 12-point immediate assessment the platform group averaged 9.2 against 8.2 for the textbook group, a median of 9.5 against 8.0, and on the 6-point follow-up 4.7 against 4.0, medians 5.0 against 4.0. Both differences were significant, with rank-biserial effects of r = 0.24 and r = 0.25 (p = 0.029 and p = 0.03). Expressed as shares of the available points, that is 77% and 78% for the platform group against 68% and 67% for the textbook group: the advantage was present at the first test and not lost over the delay. The authors describe the effects as small to medium by convention but note that moving from 8.2/12 to 9.2/12 is the difference between a D and a C.

Time is the obvious alternative explanation, and it does not fit. Platform students averaged 30:49 in the tool against 22:05 for reading, with maxima of 40:50 and 32:49, but the generalized additive models found no significant smooth term for learning duration in either condition, and the length of the delay within the 3–7 day window did not predict follow-up scores either. The duration model explained 13.4% of the deviance on the immediate test and 9.1% on the follow-up; the delay model explained 8.2%.

Neither did variety. All 30 platform students used Immersive Text and QuizMe; 17 also used Slides, 14 Mindmap, 6 Audio and 4 Video. Students who stayed with Immersive Text alone (12 of them) averaged 8.6 immediately and 4.4 at follow-up, against 9.6 and 4.8 for the 18 who added at least one other format (17 at follow-up). Neither difference was significant (p = 0.144 and p = 0.396), and the number of formats used was not correlated with recall (Pearson's r = 0.24 immediately, r = 0.17 at follow-up). The small Immersive Text plus one modality group (4 students) averaged 10.8 immediately, the highest of the three usage groups.

On the learning-experience survey, students in the platform group rated the tool's usefulness for learning at 3.6 against 3.1 on a four-point scale (p = 0.001, r = 0.40). All seven agreement statements also favored the platform after correction: comfort taking the assessment 4.60 against 3.83 (r = 0.49), the tool making them more effective than their current tools 4.17 against 3.07 (r = 0.53), willingness to recommend it 4.53 against 3.97, enjoyment 4.27 against 3.67, desire to use it in the future 4.43 against 3.83, perceived understanding 4.50 against 4.07, and feeling they performed well 4.30 against 3.83. The largest gaps by effect size were perceived effectiveness and comfort in the assessment.

## What students said, and what the trial cannot settle

Students' interviews pointed at the same features the [[quantitative-research|quantitative]] results cannot isolate. They described reading the same material in different formats as making it stick, and described the chunking and [[scaffolding|scaffolds]] in Immersive Text as reducing the sense of being overwhelmed. Several textbook students, asked what their ideal tool would look like, described features already in the platform — visual formats, shorter sections, checkpoints and quizzes — and some said they tried to summarize or annotate the chapter themselves to make it manageable.

All 30 platform students used QuizMe, and students described its feedback as explaining why an answer was right and offering hints rather than simply advancing. The audio and video formats found a specific niche: the 6 students who used the audio lesson and the 4 who used video described it as a way to study while doing routine tasks such as cooking, cleaning or driving. The authors flag that as an open question rather than a benefit, citing uncertainty about multitasking and comprehension, and suggest supporting auditory formats with metacognitive strategies such as reflection.

The authors read the pattern as evidence that the benefit comes from multiple representations plus learner choice, not exposure to more formats. Their explanation for the null modality finding runs two ways: splitting 30 students into subgroups left the analysis underpowered, and students often treated Slides and Video as review after primary work in Immersive Text. They argue that isolating one format from student choice "would fundamentally detach the intervention from its core theoretical foundation."

What the trial cannot do is separate the ingredients. The textbook condition was a PDF reader with no quizzes, no feedback and no transformations, so the comparison bundles content transformation, interactive assessment and choice into one treatment. The authors state that a feature-matched control with non-AI quizzes is needed to isolate the contribution of the generative transformations, and they do not claim that using more modalities causes better learning. The result also sits between two earlier findings the authors cite: a generative vocabulary-context experiment (Leong et al., 2024) found motivation gains but no performance difference, while a text-to-podcast system (Do et al., 2025) found enjoyment and significant gains for some subjects. This trial's contribution is to show the combined package beating a static textbook, not to adjudicate between those mechanisms.

## What this means for practice

- **Instructors.** The intervention that produced these gains was not a [[conversational-ai|chatbot]] answering questions but a structured reading environment with chunking, embedded practice and feedback. Adopting the assessment layer may matter more than adopting a model.
- **Instructional designers.** Choice among formats is part of the theory of change, but the data do not show that more formats are better. Build a small set of strong representations and a quiz layer that explains answers, and expect learners who use extra formats to treat them as review.
- **Administrators.** The gains are modest in standardized terms (the authors' own framing is a move from 8.2 to 9.2 out of 12 on one chapter), come from a 40-minute lab session, and were tested in an evaluation run by the platform's developer. Treat this as a proof of concept for personalized support, not as evidence that the platform will move grades over a semester.
- **Researchers.** Demand a feature-matched control, ideally with non-AI quizzes in the comparison condition, and an independent outcome measure. A trial of an AI platform against a static PDF measures the whole package, as these authors say.

## Limitations

- **Lab and scope.** The study ran in a laboratory with 60 vendor-recruited students from the Chicago area, one neuroscience chapter, one age band (15–18) and a single 90-minute session; students who needed test-taking accommodations were screened out, and the authors call for field studies in more subjects and age groups.
- **No feature-matched control.** The textbook condition had no quizzes, feedback or transformations, so the gains cannot be assigned to [[generative-ai|generative AI]] rather than to interactive assessment and choice.
- **Small effects and a short follow-up.** The rank-biserial effects were small to medium by conventional standards (r = 0.24 and 0.25), the follow-up covered 3–7 days with 58 of 60 participants (29 per condition), and 30 students could not support strong subgroup claims.
- **Self-report and in-house measures.** Experience measures are [[self-report-measures|self-reported]] agreement ratings, and the outcome tests were built and scored by the study's own pedagogy experts, with one expert scoring all short answers.
- **Exploratory modality analysis.** Modality exposure was not manipulated; the comparison split 30 platform students into groups of 12 and 18, and the authors call the analysis exploratory and underpowered.
- **Developer-run evaluation.** Six of the ten authors were employed by Google LLC, the developer of Learn Your Way; the study was funded by Google LLC, which was involved in study design, data collection, analysis, interpretation, writing and the decision to submit, and the other four authors worked for the research vendor Bold Insight. No independent replication is reported.

## Citation

Heldreth, C., Akrong, D., Vardoulakis, L. M., Miller, N. E., Haramaty, Y., Belinsky, L., Hackmon, L., Ortiz Tapia, A., Tootill, L., & Siebert, S. (2026). [*An experimental evaluation of an AI-powered interactive learning platform*](https://doi.org/10.3389/frai.2026.1783117). Frontiers in Artificial Intelligence, 9:1783117. https://doi.org/10.3389/frai.2026.1783117
