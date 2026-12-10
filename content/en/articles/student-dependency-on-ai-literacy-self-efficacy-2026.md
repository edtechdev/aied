---
title: "Understanding Student Dependency on AI: The Role of AI Literacy, Academic Self-Efficacy, and Resource Management Strategies"
doi: "10.3390/educsci16071123"
created: "2026-08-21T13:05:00-04:00"
updated: "2026-12-10T07:18:37-05:00"
type: article
foundations: [ai-literacy, cognitive-offloading]
pedagogy: [help-seeking, motivation, self-efficacy, self-regulated-learning, student-engagement]
technology: [generative-ai]
audience: [learners]
research_method: [survey]
level: [higher ed]
sources: ['raw/papers/student-dependency-on-ai-literacy-self-efficacy-2026.md']
confidence: medium
contributors: [editor]
ai_assist:
  - model: "deepseek/deepseek-v4.1-flash-1017"
    role: revision
    date: "2026-12-10"
    agent: hermes-agent
---

> **Synthesis:** Maizel and colleagues surveyed 478 students at Israeli higher-education institutions to ask why some learners come to depend on AI tools. They split [[ai-literacy|AI literacy]] into four components rather than one score, added academic and AI-specific [[self-efficacy|self-efficacy]], and added three [[self-regulated-learning|self-regulated learning]] strategies, then regressed reported dependency on all eight predictors and clustered students on literacy and dependency. Skill-based literacy predicted more dependency, with using and understanding AI the strongest predictor in the model; both kinds of self-efficacy and effort [[regulation|regulation]] predicted less, and general [[help-seeking|help seeking]] predicted more. The model explained 27.3% of the variance. Four profiles emerged, including one with high literacy and high dependency that scored poorly on every self-regulatory measure.

## Key Findings

1. **Skill predicted dependency, and it was the strongest thing in the model.** Using and understanding AI carried the largest association with reported dependency of any predictor; detecting AI pointed the same way, more weakly. Both skill dimensions were also positively correlated with dependency on their own, before any controls.
2. **Confidence went the other way.** AI self-efficacy predicted lower dependency once the skill dimensions were in the model, and academic self-efficacy did the same and more strongly, the second-largest association in the model. Academic self-efficacy was also negatively correlated with dependency on its own; AI self-efficacy was not.
3. **Effort regulation buffered, and help seeking did not.** Students who reported persisting at difficult or tedious work reported less dependency; students who reported seeking academic help reported more. Time and study management showed nothing either way, which the authors had predicted.
4. **Splitting literacy into four parts paid for itself.** The model explained 27.3% of the variance in dependency, against 22.1% when AI literacy entered as a single aggregate score.
5. **There were four profiles, not one continuum.** High literacy with low dependency (156 students, 32.6%), moderate with moderate, low with low, and high literacy with high dependency. The two high-literacy profiles had almost the same literacy mean and dependency means more than two points apart.
6. **The high-literacy, high-dependency profile had the weakest self-regulation.** It averaged 4.48 for time and study management against 5.19 for the high-literacy, low-dependency profile, and trailed it on academic self-efficacy and effort regulation as well. Help seeking did not separate the profiles.

## Design: reported reliance rather than measured use

The design is a cross-sectional online survey fielded in August and September 2025 through Panel4All, a commercial Israeli panel of about 100,000 adults. It yielded 492 responses; 14 lacked the dependent variable and were dropped, leaving 478. Most were women (362, or 76%), most were studying for a BA (379, or 79%), and the mean age was 25.8. Dependency is five items from Morales-García's scale (α = 0.85) asking about overreliance rather than frequency — one is "I postpone my learning tasks when there is a technical problem with AI". The authors are emphatic that frequent use and dependency differ, and the instrument makes the difference concrete: this measures behavioral attachment, not hours spent.

The predictors deserve taking one at a time. AI literacy is the twenty-item MAILS, four subscales, total α = 0.91, with reliabilities of 0.95 for using and applying, 0.89 for knowing and understanding, 0.78 for detecting, and 0.64 for ethics and emotional regulation. That last figure matters: ethics is the least reliable measure here and the one that produced no association either way, so its null is uninformative. The MSLQ resource-management subscales are adequate except help seeking, at α = 0.67 on four items; academic self-efficacy is eight items at α = 0.94. Every measure is a [[self-report-measures|self-report]] scale, and the paper concedes that the model rests on students' descriptions of themselves.

The analysis is one simultaneous regression with eight predictors; variance inflation factors run from 1.08 to 1.87, inside the conventional ceiling of five. Clustering is K-means on standardized literacy and dependency scores, chosen at four groups after inspecting two- through six-cluster solutions; the silhouette coefficient is 0.64 and the smallest group holds 85 students. Follow-up comparisons are one-way ANOVAs with Tukey corrections. None of this supports causal language, and the authors say so.

## Why skill and confidence pull in opposite directions

The regression's internal pattern is the study's real contribution. Capability enters positively, confidence negatively, one regulatory strategy negatively and another positively — a configuration the authors read through [[cognitive-offloading|cognitive offloading]] and compensatory internet use: skill lowers the cost of delegating work, so skilled students delegate more, while AI substitutes for confidence, so confident students feel less need to over-rely.

The AI self-efficacy result deserves the closest look. At the bivariate level it correlated with dependency at essentially zero; the association appears only once the skill dimensions are controlled. That is a suppression pattern, and it fits the authors' story: at a given level of skill, more confidence goes with less reliance, while students who are both look unremarkable in a simple correlation because the two tendencies cancel. A less flattering explanation fits too: AI self-efficacy correlates 0.48 with using and understanding AI and 0.59 with detecting AI, so the negative coefficient may partly be what remains once variance shared with skill is removed. The authors do not test that alternative, and the two readings imply different interventions.

What the study adds is the claim that these are not two literatures but one construct with two faces: the dimensions describing capability behave as enabling capacities, the dimension describing belief as a compensatory resource, and the two move dependency in opposite directions. That complements calls to treat AI literacy as multidimensional and cuts against the assumption that more [[pedagogy|pedagogical]] emphasis on tool skill is protective. The design cannot adjudicate direction, though: a student who relies heavily may also practice more, and score higher on skill.

The cluster analysis makes the point at the level of persons, where it is harder to dismiss. The high-literacy, low-dependency and high-literacy, high-dependency groups are separated by almost nothing on literacy (3.85 and 3.87 on a five-point scale) and by more than two points on dependency (1.44 and 3.59). Both sit at the top of the distribution, so extra skill does not distinguish them; academic self-efficacy (6.14 against 5.57), time and study management (5.19 against 4.48) and effort regulation (5.82 against 4.95) do, on seven-point scales. The authors' phrase is an illusion of competence: technical mastery without the regulatory habits that make reliance selective — exactly the profile license-based adoption metrics cannot see.

Help seeking behaves oddly in both analyses, and the authors handle it honestly. It predicts more dependency in the regression but does not differ across profiles, and the MSLQ subscale asks about help from peers, instructors and teaching assistants, not from AI. The coefficient therefore cannot be read as students substituting a chatbot for a tutor. The plausible reading, untested, is that students open to academic support are also open to adding a tool to that repertoire; whether that is instrumental or executive help seeking is not recoverable here.

## What this means for practice

- **Instructors.** Assess the reasoning, not the artifact: require process documentation, staged drafts or a short oral defense, so the work a student could not do without the tool becomes visible.
- **Faculty developers.** Do not stop at [[prompt-engineering|prompting]] workshops. Prompt technique trains the dimension most strongly associated with dependency; pair it with explicit instruction in judging when to hand a task over and when to keep it, and with exercises in verifying output.
- **Instructional designers.** Build scaffolds that make offloading legible: revision histories, reflection prompts before and after tool use, and tasks designed to be done without AI, so effort regulation gets practiced rather than assumed.
- **Administrators.** Measure dependency, not usage: seat counts and license analytics cannot separate the high-literacy, low-dependency student from the high-literacy, high-dependency one, whose self-regulation is weakest.
- **Researchers.** Add an AI-specific help-seeking instrument and a behavioral usage measure; the MSLQ subscale measures human help, leaving the most counterintuitive coefficient without a mechanism.

## Limitations

- Cross-sectional, single-occasion, self-reported data with no procedural remedy for common-method bias; reverse causality and unmeasured third variables cannot be ruled out.
- Recruitment through a commercial panel in one country and one window (August–September 2025); panel members may differ from the wider student population in exactly the technological engagement measured here.
- No behavioral indicators of AI use — frequency, task type, time spent — so the profiles are patterns of perceived literacy and perceived dependency, not categories of users.
- Two measures are weak: the ethics and emotional-regulation subscale (α = 0.64) and the help-seeking subscale (α = 0.67), the latter also capturing only human sources of help.
- Most of the variance in dependency is unexplained, which the authors acknowledge; personality, prior digital habits and instructional context are unmeasured.
- The paper's own limitations paragraph still describes AI literacy as analyzed in aggregate, although the reported model used four subscales — a revision seam that makes the reliability discussion harder to follow than it should be.

## Citation

Maizel, H., Kalman Halevi, M., Sarid, M., & Tutian, R. (2026). *[Understanding Student Dependency on AI: The Role of AI Literacy, Academic Self-Efficacy, and Resource Management Strategies](https://doi.org/10.3390/educsci16071123)*. Education Sciences, 16(7), 1123.
