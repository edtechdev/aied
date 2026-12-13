---
title: "The effects of generative AI on collaborative problem-solving and team creativity performance in digital story creation: an experimental study"
created: "2026-12-13T09:40:00-05:00"
updated: "2026-12-13T09:40:00-05:00"
type: article
published: "2025"
doi: "10.1186/s41239-025-00526-0"
page_kind: [evaluation]
research_method: [experiment, interviews]
evidence_context: educational
discipline: [information technology]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, curriculum designers, researchers]
sources: ['raw/papers/wei-genai-collaborative-problem-solving-story-creation-2025.md']
source_url: "https://doi.org/10.1186/s41239-025-00526-0"
source_depth: full text
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
verified: [citation, numbers, links]
foundations: [human-ai-collaboration, cognitive-offloading]
pedagogy: [collaborative-learning, creativity, problem-solving, project-based-learning, problem-based-learning, storytelling-in-education, reflection]
technology: [generative-ai, conversational-ai, multimodal]
assessment: [rubrics, group-work, self-report-measures]
methods: [mixed-methods-research, quantitative-research, qualitative-research]
ethics: []
connected_concepts: [storytelling-in-education, collaborative-learning, creativity, cognitive-offloading, human-ai-collaboration]
connected_articles: []
---

> **Synthesis:** Wei, Wang, Lee and Liu (2025) taught a 20-week [[storytelling-in-education|digital storytelling]] (DST) course to sixty Educational Technology majors at a Chinese normal university and compared two ways of producing the same six projects. One arm used a bundle of [[generative-ai|generative AI]] tools — ChatGPT (GPT-4o) for script development, Midjourney (version 6) for still images, Runway (Gen-2) for animation and CapCut for editing and voice-over — while the other used Photoshop, After Effects and Premiere Pro. The authors measured [[problem-solving|collaborative problem-solving]] with a 17-item self-report instrument, judged team [[creativity|creative performance]] with three expert raters on a four-dimension rubric, surveyed perceptions, and interviewed 10 students from the AI arm. Both arms improved CPS over the term, and the AI arm improved by roughly twice as much on the effect-size convention the authors use, with the between-group difference surviving adjustment for pretest scores. All four creativity dimensions favored the AI arm, but the study's reported effect sizes for that comparison are internally inconsistent, the creativity outcome was measured only after the intervention, and the two conditions were assigned by class rather than by student, so the results describe two production workflows rather than a clean estimate of what generative AI adds on its own.

## Key Findings

1. **Both conditions improved collaborative problem-solving, but the AI condition improved about twice as much.** The conventional arm made a moderate gain over the term and the AI arm a large one, by the effect-size benchmarks the paper itself prints.
2. **The CPS advantage survived adjustment for pretest scores and appeared on every subscale.** Participation, perspective taking, social regulation, task regulation and learning and knowledge building all differed between conditions, not only the total score.
3. **Team creativity favored the AI arm on all four rubric dimensions.** The largest gap was on user experience and the smallest on sustainability, which fits a workflow that makes visual iteration cheap without changing much about a story's long-term viability.
4. **The printed creativity effect sizes cannot be squared with the printed F ratios.** The direction of every difference is unambiguous, but the magnitude column in that table is unreliable and should not be quoted.
5. **Students in the AI arm understood the tools' limits and wanted to keep using them.** Agreement was highest for insight generation and time saving, and lowest, though still positive, for use in anonymous student support.
6. **Over-reliance was the only concern above the scale midpoint.** Worries that the tools would limit social interaction or stunt transferable skills such as teamwork and leadership fell below the midpoint.
7. **Interviews credited efficiency, output quality and reflection, and flagged emotional flatness.** Students described faster production, more professional-looking results and more group discussion, while also reporting that generated content sometimes felt robotic and wondering whether they had become too dependent.

## A bundled treatment tested over twenty weeks

The course followed Robin and Pierson's four DST stages across six projects — story scenario, storyboard, static images, animation, editing and finalization, then sharing and publishing — with each project run through a problem-based sequence of identifying a goal, gathering information, defining the problem, generating and evaluating solutions, and deciding. Both arms completed the same projects on the same themes with the same teacher, which controls the curriculum and the instructor but leaves the technology confounded with everything that travels with it: four new tools, a new prompt-based workflow, and the novelty of using them.

That confounding is the study's central interpretive limit. The experimental condition was not "generative AI" in the abstract but a specific pipeline in which ChatGPT drafted and revised narrative, Midjourney rendered stills from text prompts, Runway animated them, and CapCut synthesized voice-over. The control condition was a manual pipeline in the same software categories. A difference between them is a difference between workflows, and the paper's own discussion leans on exactly that reading when it describes real-time feedback and simultaneous access to materials as the mechanism.

Assignment is the second limit. The paper says all participants were randomly assigned, but the procedure describes two intact classes randomly assigned to conditions, with 30 students in each. With two clusters, any class-level difference — timetable, prior cohesion, instructor familiarity — is confounded with condition, and analyzing 60 individuals as if they were independent overstates the precision of every test reported.

## The CPS gain is credible in direction, modest in size

The CPS result is the most defensible finding because it rests on a within-person pretest-posttest comparison in both arms and a covariate-adjusted between-group comparison. The conventional arm moved from 3.66 to 3.90 (t = 3.53, p < 0.01, d = 0.64); the AI arm moved from 3.70 to 4.20 (t = 6.44, p < 0.001, d = 1.18). With pretest CPS as the covariate, the adjusted means were 3.90 and 4.20 (F = 10.69, p < 0.01, partial η² = 0.16), and the subscale tests ran from F = 4.67 for task regulation to F = 7.05 for social regulation, all at p < 0.05 or better. Two things temper it. First, the adjusted difference is about a third of a point on a five-point self-report scale, which is a real but modest shift in reported collaboration, and self-report is a weak proxy for observed collaborative behavior. Second, the control arm improved substantially on its own, which is what a well-taught project course should produce.

The authors make an interesting argument about why the control still gained: manual production forces students to deliberate at each stage without instant feedback, which may build independent judgment. That reading, if it holds, means the AI arm's advantage in [[collaborative-learning|collaborative learning]] came from a workflow that sped up the shared task rather than from better collaboration. They use that to recommend a hybrid approach rather than a replacement. That recommendation is reasonable but not tested here; no arm combined the two workflows, so it is an inference from the pattern of gains rather than a finding.

The subscale results are uniformly positive, which is either evidence that the treatment worked across the construct or a sign that a single self-report instrument administered by the course instructors captured a general halo toward the new tools. The instrument was administered by the course team at the end of term, and the paper describes no blinding of respondents to the study's purpose.

## Creativity scores and the problem of who judged them

Team creative performance was scored by three experts — two in educational technology, one in DST research — on novelty, relevance, user experience and sustainability, with sustainability and user experience weighted 30% each and the other two 20%. Agreement was high (ICC = 0.89), which is a genuine strength: the outcome is a judged product rather than a self-rating.

Three problems remain. The comparison is post-test only, so a group that began with stronger visual or narrative instincts would look identical to a group that benefited from the tools. The paper does not state whether raters were blind to condition, and the products themselves would make blinding difficult, since AI-generated imagery and animation are visually distinctive. And the effect-size column does not match the F statistics, which suggests either a transcription error or a different quantity being reported; the means and standard deviations are internally coherent and should be the basis for any citation.

The dimension means were novelty 5.80 against 7.20, relevance 6.55 against 7.40, user experience 6.47 against 7.27, and sustainability 6.97 against 7.70 on a ten-point scale, with general team creativity at 25.78 against 29.57 (F = 64.51, p < 0.001). The dimension pattern is nonetheless plausible and worth noting: user experience produced the largest F among the four dimensions, which fits a workflow in which iteration on images and animation becomes cheap, while sustainability — long-term viability of the creative output — was the smallest difference, which fits a rubric dimension that generative tools do less to change.

## Students liked the tools and worried about dependence

The perception data are descriptive and cover the AI arm only; no control group comparison is reported, so they document how students who used the tools felt, not an effect of using them. Within that limit the pattern is consistent: high confidence in what the tools do for efficiency (M = 4.45, SD = 0.71), insight generation (M = 4.48, SD = 0.60) and digital competence (M = 4.40, SD = 0.59); lower confidence in emotionally sensitive uses such as anonymous student support (M = 3.88, SD = 0.69); and a specific, moderate worry about dependence (M = 3.38, SD = 0.98) that sits well above the doubts about lost interaction (M = 2.68, SD = 1.00) and stunted transferable skills (M = 2.65, SD = 1.08). That ordering is the one [[cognitive-offloading|over-reliance]] literature would predict: students accept the efficiency and register the dependence.

The interviews sharpen the same picture. Students named faster production, better-looking output, more reflection prompted by critique, more group discussion and easier task division as gains. The costs they named were dependence and the flatness of generated content — one student's "robotic" remark is the paper's clearest statement of what the rubric may not capture, since a product can score well on novelty and user experience while feeling emotionally thin. That gap between judged quality and felt authenticity is the most useful thing in the qualitative data, and it is the part a rubric-based design most needs to address.

## What this means for practice

- **Instructors.** Treat a generative AI pipeline as a way to buy iteration time — more drafts, more image variants, more revision cycles — rather than as a substitute for the deliberation that manual production forces; the control arm's own gains suggest that deliberation is doing work worth preserving.
- **Instructional designers.** Budget for the whole bundle, not one tool: the treatment here was four tools with distinct roles across scripting, stills, motion and audio, and the reported mechanism (real-time feedback, simultaneous access to materials) depends on that division of labor.
- **Curriculum designers.** Keep the collaborative structure explicit. The CPS gains came through a problem-based sequence applied to shared artifacts, so the AI tools sat inside an existing collaborative design rather than replacing it.
- **Assessment designers.** Establish a baseline creative product before the intervention and keep raters blind to condition, because post-only expert ratings of visually distinctive AI output cannot separate tool effects from pre-existing team skill.
- **Faculty developers.** Address over-reliance directly in the workshop, since it was the one concern students themselves raised above the midpoint, and pair tool training with critique routines that keep judgment with the team.

## Limitations

- The sample is sixty Educational Technology majors in two classes at one Chinese university, and the classes rather than the students were assigned to conditions, so condition is confounded with class and the student-level analysis overstates precision.
- Team creative performance was measured only after the 20-week course, with no baseline product, so pre-existing differences in team skill or visual sense are not ruled out.
- The paper reports high inter-rater agreement but does not state whether the three expert raters were blind to condition, which matters because AI-generated imagery and animation are easy to recognize.
- The partial η² values in the creativity table (0.45 to 0.86) are incompatible with the accompanying F ratios for a two-group design, so the reported magnitudes should be treated as unreliable even though the direction of every effect is consistent.
- Perception and interview data cover the AI arm only, with 10 interviewed students and no control comparison, so they describe reactions to the tools rather than an effect of the tools on attitudes.
- The treatment bundled four tools and a new prompt-based workflow, so the study cannot isolate generative AI from novelty, additional tool training, or the extra instructor support the experimental condition likely required.

## Citation

Wei, X., Wang, L., Lee, L.-K., & Liu, R. (2025). [The effects of generative AI on collaborative problem-solving and team creativity performance in digital story creation: an experimental study](https://doi.org/10.1186/s41239-025-00526-0). *International Journal of Educational Technology in Higher Education*, 22, 23.
