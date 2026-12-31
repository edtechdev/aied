---
title: "Fostering pre-service teachers’ social and emotional learning and professional identity through self-explanation-integrated CIDI-based GenAI digital storytelling"
created: "2026-12-27T04:31:00-05:00"
updated: "2026-12-31T13:10:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/ma-sel-genai-digital-storytelling-2026.md"]
authors: ["Zhi-Qiang Ma", "Xin-Ya You", "Kai Zhang", "Qing Wu", "Gwo-Jen Hwang"]
venue: "Educational Technology & Society"
doi: "10.30191/ets.202607_29(3).sp08"
source_url: "https://doi.org/10.30191/ets.202607_29(3).sp08"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment, interviews]
methods: [quantitative-research, qualitative-research]
discipline: [teacher education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [storytelling-in-education, social-emotional-learning, scaffolding, metacognition]
technology: [generative-ai, pedagogical-agent]
assessment: [rubrics]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Ma, You, Zhang, Wu, and Hwang (2026) compared two versions of a six-week [[generative-ai|generative AI]] [[storytelling-in-education|digital storytelling]] assignment for 177 pre-service teachers at one Chinese university: a conventional CIDI workflow and a version that inserted [[self-explanation|self-explanation prompts]] at every stage. Both groups built an audio picture book with the same multi-agent chatbot, so the study isolates the prompts, not the AI. The self-explanation group produced higher-scored picture books and slightly stronger professional identity, yet stress-mindset scores rose in both groups and the authors caution that highly structured support may weaken critical reflection on generated content.

## Key Findings

1. Picture books from the self-explanation group scored higher, 25.50 against 22.17 on the study's rubric.
2. Gains appeared in narrative, digital, and oral communication, while written communication did not differ.
3. Professional identity was slightly higher, but only the experience-with-the-profession dimension separated the groups.
4. Stress-mindset scores rose from pretest to posttest in both groups, and the groups did not differ at either point.
5. Both groups most often called the agents "assistants," but the self-explanation group favored authoritative metaphors and the conventional group collaborative ones.
6. Interview accounts in the self-explanation group showed less skepticism about AI output, which the authors read as a possible early sign of over-reliance.

## One pipeline, two levels of prompting

The participants were 177 pre-service teachers enrolled in an introductory course on artificial intelligence in education at Jiangnan University. They were randomly assigned to a self-explanation group of 90 or a conventional group of 87, and both were taught by the same instructor over six weeks of weekly 180-minute sessions. In weeks two through four they created an audio picture book on the theme "When Emotions Strike: How Pre-Service Teachers Can Cope with Stress."

The creation tool was a multi-agent system built on CrewAI with Deepseek language models. A virtual chatbot fronted role-specialized agents, including a psychologist, a script writer, an illustrator, and an editor, which handled information gathering, script design, review, and final production. Learners stayed the primary decision-makers; the agents drafted and revised content on request. The only experimental difference was that the self-explanation group answered reflective prompts at each Clarify, Ideate, Develop, and Implement stage, such as why a plot or character was chosen and whether the final product met its purpose.

## Performance rose most where the tool worked

The picture book rubric covered communication, narrative, and digital competence, and two raters scored all works with substantial agreement. The self-explanation group averaged 25.50 points against 22.17 for the conventional group. Differences were largest for digital and narrative competence, with a smaller gap in oral communication. Written communication did not differ.

The authors attribute this pattern to the prompts forcing learners to explain their reasoning back to the agents, which they link to [[metacognition]] and knowledge integration. The rubric scores reflect an artifact the agents helped produce, not a knowledge test, so they show the works were better, not that the teachers learned more. Professional identity moved only slightly, 3.88 against 3.78 on a five-point scale. Only the experience-with-the-profession dimension separated the groups; knowledge of professional practices, role models, self-efficacy, and career preference did not.

## Stress rose for everyone

Neither condition reduced stress. The eight-item stress-mindset scale showed no difference between groups before or after the course. Within each group, posttest scores were significantly higher than pretest scores, from 3.24 to 3.40 in the self-explanation group and from 3.29 to 3.53 in the conventional group. The authors interpret the rise as increased technostress and name a [[scaffolding|scaffolding]] paradox: the multi-agent support intended to lighten the task also carried complexity and coordination demands that could themselves become a burden.

That reading is the study's most important caution for [[human-ai-collaboration]], because the technology was meant to support rather than replace the learner. The scale also covered beliefs about AI-related stress only, not hallucination, bias, or over-reliance, which the authors list as a limitation. The abstract's claim that social-emotional learning improved in both groups rests on interview accounts; the methods list no social-emotional competence scale, so [[social-emotional-learning]] was not measured before and after.

## Metaphors, and the case against the tidy story

Open-ended metaphor responses and 24 interviews, 12 per group, supplied the qualitative evidence. Both groups most often described the agents as assistants or tools. The self-explanation group leaned toward figures of authority and execution, such as "conductor" and "executor," and its interviews stressed empowerment and efficiency. The conventional group more often used "collaborator," "learning partner," and "double-edged sword," and its interviews raised role threats, privacy, and accuracy more often.

The authors read this as evidence that tightly structured support can shrink critical distance: the more guided students were, the less they questioned the output. Two details qualify the claim. The clearest admission of bypassing thought, "when I don't feel like thinking, I let them give me an answer directly," came from a participant in the conventional group, not the self-explanation group. And metaphor choice is a proxy for stance, not a direct measure of critical thinking, since no critical-thinking test or dialogue log was collected. The interpretation is a well-argued hypothesis about AI-assisted storytelling, not a demonstrated transfer effect.

## What this means for practice

- **Instructors.** Add explanation prompts at each stage of an AI-assisted storytelling task, but check what students can do without the tool; better artifacts did not come with lower stress here.
- **Instructional designers.** Treat the prompt layer as the intervention. Both conditions used the same agents, so the gains trace to the reflective questions rather than to the model.
- **Educational technology developers.** Build prompts for skepticism and editing of system suggestions, and log dialogues; the evidence about weakened critical reflection comes only from metaphors and interviews.
- **Researchers.** Pair rubric scores with a knowledge test and a validated social-emotional measure, and add a no-AI comparison to separate the effect of the tool from that of the prompts.

## Limitations

- The sample came from one university and one course, with 177 students over six weeks, which limits generalization and leaves a novelty effect possible.
- Professional identity, stress mindset, and social-emotional growth relied on self-report, and interviews and metaphors were coded by two researchers without member checking or dialogue logs.
- The design compared prompts against no prompts within a GenAI condition, so it cannot show what the AI added relative to an unaided storytelling task.

## Citation

Ma, Z.-Q., You, X.-Y., Zhang, K., Wu, Q., & Hwang, G.-J. (2026). [*Fostering pre-service teachers’ social and emotional learning and professional identity through self-explanation-integrated CIDI-based GenAI digital storytelling*](https://doi.org/10.30191/ets.202607_29(3).sp08). *Educational Technology & Society, 29*(3), 286–313. https://doi.org/10.30191/ets.202607_29(3).sp08
