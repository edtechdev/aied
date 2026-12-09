---
title: "A Study on the Design and Application of Teaching Agents to Promote Deep Thinking in Junior Secondary School Students"
created: "2026-11-30T06:24:18-05:00"
updated: "2026-11-30T06:24:18-05:00"
type: article
authors: ["Wang, J.", "Ma, X.", "Wang, T."]
published: "2026"
venue: "Open Journal of Social Sciences, 14(11), 704-730"
source_url: https://doi.org/10.4236/jss.2026.1411039
doi: "10.4236/jss.2026.1411039"
sources: ['raw/papers/wang-teaching-agents-deep-thinking-junior-secondary-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [quasi-experiment, design and evaluation study]
page_kind: [framework, evaluation]
level: [middle school, k 12]
audience: [instructors, instructional designers, researchers]
discipline: [information technology, cs education]
technology: [pedagogical-agent, generative-ai, llm]
assessment: [self-report-measures, learning-gains, assessment-validity]
methods: [design-based-research, quantitative-research, mixed-methods-research]
foundations: [critical-thinking, human-ai-collaboration]
pedagogy: [project-based-learning, scaffolding]
ethics: []
connected_concepts: [pedagogical-agent, project-based-learning, scaffolding, critical-thinking, human-ai-collaboration, self-report-measures, design-based-research, secondary-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Wang and colleagues built a teaching agent on the Coze platform and wrapped it in a six-stage project model, then ran two three-week projects with 58 eighth graders in one class and 56 in another at a single Chinese secondary [[k-12|school]], using the second class as a traditional-instruction comparison. After the two rounds the experimental class scored 86.50 on a 26-item deep-thinking scale against 77.80 for the comparison class, a gap of 8.70 points wide enough that its confidence interval excluded zero. The gain holds across the design's limits, but the design compares an agent plus an entire teaching model against ordinary instruction, and the outcome is what students report about their own thinking.

Junior secondary [[information-technology|information technology]] lessons in China are widely described as producing imitation rather than thought: students copy procedures, projects decay into verification exercises, and assessment rewards the finished artifact. [[pedagogical-agent|Teaching agents]] — role-constrained LLM assistants with preset prompts, workflows and knowledge bases — are promoted as the remedy, on the argument that they lower the prompt-engineering barrier for teachers and can be configured to withhold answers in a way a general chatbot will not. Whether they change how students think, rather than how much students produce, has been asserted more often than tested.

## Key Findings

- **The experimental class finished 8.70 points ahead, from a level start.** Post-test means were 86.50 against 77.80, and the same comparison at pre-test was 79.10 against 81.07, with no dimension differing.
- **All four dimensions separated at the end.** Multi-perspective 19.91 against 17.70, integrative 23.09 against 20.29, critical 20.12 against 18.41, and creative 23.38 against 21.41.
- **The comparison class lost ground rather than holding still.** Its overall score fell from 81.07 to 77.80, a change the authors report as not significant, but creative thinking dropped from 22.79 to 21.41 in a change that was.
- **[[critical-thinking|Critical thinking]] moved only after the agent was redesigned.** In the first round it went from 19.05 to 19.52 and was the single dimension that failed to separate. After the prompts were rewritten to make students judge the agent's output, the second round put the experimental class at 20.12 against 18.41.
- **Response varied by student, and the paper does not quantify it.** A scatter of initial against final scores sorts the experimental class into four quadrants — "Potential Breakthrough", "Strength Growth", "Stable Performance" and "Individual Attention" — with no counts, cutoffs or effect sizes for any of them.

## What the comparison actually tests

The post-test comparison was t = 4.382, P = .000, 95% CI [4.77, 12.63]; at pre-test it was t = −.910, P = .365. Dimension tests at post-test: multi-perspective t = 3.854, integrative t = 4.748 (both P = .000), critical t = 3.001 and creative t = 2.990 (both P = .003); the comparison class's overall fall was mean change −3.27, d = −.28, P = .090, with creative thinking d = −.35, P = .007. Round one's critical thinking item was t = −1.214, P = .230.

The paper is candid about its own contrast. The control group completed the same two projects "through the school's traditional approach—teacher explanation and demonstration followed by the students' imitative practice—without the teaching agent and without the six-stage scaffolding." The estimate therefore belongs to the package of agent, [[scaffolding|scaffolding]] protocol and [[project-based-learning|project-based learning]] structure, not to the agent alone. A school that buys an agent but keeps its usual lesson sequence has tested nothing this study measured.

The unit of assignment is the class: one intact Year 8 group of 58 and one of 56 at one [[secondary-education|secondary school]], taught by the same teacher with the same timetable and project themes. Holding teacher and content constant removes some confounds and leaves the class-level ones — peer composition, timetable slot, the teacher's relationship with that particular group — untouched. The authors concede this in their closing section: the intervention was delivered at class level while measures were taken at student level, the analysis did not model within-classroom dependence, and "the results should therefore be regarded as exploratory associations."

The rounds carry different evidential weight, as [[design-based-research|design-based research]] iterations do. Round one reports only a paired-samples test inside the experimental class, so its 79.10 to 83.98 rise cannot be separated from three weeks of practice with the same instrument; between-group evidence appears only at the end of round two. The text also contradicts itself on baseline, with one passage explaining that "the two groups were not equivalent at baseline" while the pre-test table reports no significant differences.

## Why critical thinking needed a second design pass

The first round's failure is the most instructive result in the paper. Students met the agent for the first time, treated it as an "authoritative answerer," and asked it receptive questions rather than challenging its output; classroom observation recorded little comparison or dialectical probing. The authors' reading is that novelty and a degree of technological awe kept the class in learning-and-adaptation mode. Their diagnosis of the tool was blunter: the agent's [[student-ai-interaction|interaction design]] was geared toward providing solutions rather than inviting doubt.

The redesign was specific. Code fill-in-the-blanks and debugging of deliberately incorrect code replaced direct answers, and prompts such as "Do you agree with the AI's proposal?" and "Can you identify any issues in the AI's response?" put the student in the position of judge. Critical thinking then produced its first significant post-test difference. That sequence is plausible, but it is confounded with time and subject: round two was a programming project, three weeks later, with students who had already spent a month with the tool. Nothing isolates the prompt change from practice, familiarity or the shift from writing to code.

The dimension pattern fits a tool that is good at structure. Multi-perspective and integrative thinking (t = −5.134 and t = −3.083 in round one) are the kinds of work an agent can scaffold directly, and both moved early and stayed up. Critical and creative thinking require a student to resist or surpass the model, which a single agent with fixed response patterns is poorly placed to provoke; the authors reach for multi-agent systems here, a conjecture rather than a finding.

## What the scale measures

The outcome is a purpose-built instrument: 26 Likert items on four dimensions, subdivided into 12 second-level dimensions assembled from Bloom's taxonomy, Facione's critical thinking disposition test, Williams' creativity scale and the Chinese curriculum standards, with items 6, 13, 19 and 26 reverse-scored. A pilot with 166 Year 8 students at a partner school returned 160 valid questionnaires, an overall Cronbach's α of .899, subscale α from .724 to .748, a KMO of .848 and a Bartlett's test at χ² = 1989.649, df = 325, P = .000. Those are pilot figures, not estimates from the trial classes.

The authors then state the limit plainly: it is a [[self-report-measures|self-report instrument]] that captures "their self-reported deep-thinking levels, rather than their demonstrated performance on objective tasks." A student who endorses more items about considering other viewpoints is the finding; whether that student reasons better on an unfamiliar problem is not measured. Self-report is also exposed to demand characteristics, and here the students knew which class had the agent and had spent a month being told it was the point of the project. The classroom observations and the teacher and student interviews corroborate the direction of the change, but they are reported as narrative rather than coded against the scale.

## What this means for practice

- **Instructors.** Configure the agent to withhold answers before deploying it. The design that produced the critical-thinking gain gave students broken code to repair and asked them to adjudicate the agent's proposals; the design that failed answered questions.
- **Instructional designers.** Budget a second iteration. The first version improved three dimensions and left critical thinking flat; the fix came from rewriting prompts and workflows, not from swapping models.
- **Administrators.** Treat an agent rollout as a [[human-ai-collaboration|teaching model]] change, not a software purchase. The measured condition included six stages of project structure and a redesigned interaction protocol.
- **Researchers.** Pair a self-report scale with a performance task and report class-level clustering. With one class per arm, a between-group t-test on individual scores overstates the precision of the estimate.
- **Educational technology developers.** Build the challenge into the conversation. An agent that always has an answer trains students to accept one, which is the opposite of what the critical-thinking dimension is meant to capture.

## Limitations

- One school, two intact classes and a single teacher, assigned by natural group; the teacher could not be blind to condition, and class-level effects cannot be separated from the intervention.
- The contrast combines the agent with a six-stage project model, so no claim about the agent alone survives the design.
- The outcome is self-reported thinking tendency on an instrument written for this study, with no objective task and no delayed post-test; the two projects ran across a single term, too short to show whether reported gains persist.
- Round two changed both the agent and the subject matter, so the critical-thinking improvement cannot be attributed to the prompt redesign rather than to time, familiarity or the shift to programming.
- The individual-difference analysis stops at quadrants on a scatter plot: no counts, no log data, and the authors themselves call for backend logs and interviews to explain students who did not benefit.

## Citation

Wang, J., Ma, X., & Wang, T. (2026). [*A Study on the Design and Application of Teaching Agents to Promote Deep Thinking in Junior Secondary School Students*](https://doi.org/10.4236/jss.2026.1411039). *Open Journal of Social Sciences*, 14(11), 704-730.
