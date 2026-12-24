---
title: "Beyond conversation length: Conversation openings, cognitive engagement, and support orientations in student-AI chatbot interactions"
created: "2026-12-24T06:12:25-05:00"
updated: "2026-12-24T06:12:25-05:00"
published: "2026"
type: article
authors: ["Xiaoyu Zhuang", "Aneesha Bakharia"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3357"
source_url: "https://doi.org/10.65106/apubs.2026.3357"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis, thematic analysis]
methods: [mixed-methods-research]
level: [higher ed]
audience: [educational technology developers, instructors, learning analytics designers, researchers]
foundations: [learning-design]
pedagogy: [help-seeking, icap-framework, scaffolding, student-ai-interaction]
technology: [conversational-ai, generative-ai]
assessment: [feedback]
sources: ["raw/papers/zhuang-conversation-openings-student-ai-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zhuang and Bakharia (2026) ask whether a longer conversation with a [[conversational-ai|chatbot]] signals deeper learning, and find that it does not. They examined [[student-ai-interaction|student-AI interaction]] in 2,212 threads from RiPPLE, a resource-creation and peer-evaluation platform at the University of Queensland, coding whole-thread cognitive engagement with an adapted [[icap-framework|ICAP framework]] and sorting each opening message into a descriptive typology. Threads opened by requests for strategy guidance, conceptual explanation, error understanding, or [[feedback|feedback]] on a draft resource more often reached moderate or deep engagement; openings asking the bot to evaluate an existing resource were nearly always shallow yet still tended to run long. Leximancer analysis of student messages showed questioning, improvement, examples, feedback, and concepts as overlapping support orientations. Because student-AI interaction is not the same as cognitive effort, the authors argue that [[learning-design|learning design]] should push students to state their reasoning and co-construct understanding with AI, not simply keep chatting.

## Key Findings
1. **Strategy and explanation openings had the deepest threads.** Strategy Guidance led, with 47.79% of its threads reaching moderate or deep depth.
2. **Resource Evaluation openings were overwhelmingly shallow.** Nearly all such threads (98.96%) were Off-task or Passive, despite many continuing for many turns.
3. **Continuing a conversation was not evidence of thinking.** Opening type was more strongly associated with cognitive depth (Cramér's V = 0.289) than with whether the thread lasted many turns.
4. **Resource Review Feedback was the most common opener.** It accounted for 22.29% of threads, ahead of Resource Evaluation.
5. **Students mostly asked questions and sought improvements.** In the semantic map, question was the largest theme (1,448 hits), with improve close behind, then example, feedback, and concept.
6. **Support orientations overlapped rather than forming separate categories.** Question and improve sat close together and both covered checking, clarification, and revision.
7. **Automated coding was least reliable for Active contributions.** Against the human coders, model agreement for Active threads fell to κ = 0.62, the weakest of the categories.

## How the study was built
The data come from RiPPLE, a University of Queensland platform where students create resources, evaluate peers' work, and practice across courses. Chatbots powered by [[generative-ai|generative AI]] sit inside those activities for real-time support. The team analyzed 2,212 anonymized threads collected under ethics approval.

Each whole thread was coded for cognitive engagement using an adapted Chi and Wylie framework. Off-task and Passive threads counted as low depth, Active as moderate, and Constructive and Interactive as deep. Two human coders and a large language model coded a sample independently, and the full set was then classified automatically and reviewed by hand. Human agreement was strong, while model agreement was lower and weakest for Active contributions.

Normalized first messages formed unique openings, sorted by a fixed-order rule set into categories such as Resource Evaluation, Resource Review Feedback, Error Understanding, Strategy Guidance, and Conceptual Explanation. Chi-square tests checked whether opening type was associated with depth and, separately, with threads of at least four turns. A second analysis mapped 3,691 messages from 1,340 threads and 687 students with Leximancer.

## Openings that went deep, openings that went long
Openings framed as requests for strategy guidance, conceptual explanation, error understanding, and feedback on the student's own resource were more often followed by moderate or deep engagement. Strategy Guidance threads had the largest moderate-or-deep share, at 47.79%. The association was statistically significant, but the authors treat it as correspondence rather than cause.

Resource Evaluation threads behaved differently. Nearly all were classified as low depth, yet 37.50% contained at least four turns. Opening type tracked depth more strongly than length. Persistence and cognitive engagement are therefore related but distinguishable: a long conversation can stay at checking and rating.

This matters for [[help-seeking|help-seeking]] because asking AI for help becomes a learning strategy only when the learner states uncertainty, evaluates the response, and keeps ownership of the answer. A long exchange built on generic requests can look like engagement in platform logs while leaving reasoning untouched.

## What students were asking for
The semantic analysis produced five themes: question, improve, example, feedback, and concept, with overlapping hits rather than exclusive categories. Question was the largest, grouping concerns about answers, correctness, clarity, and checking. Improve covered explanation, suggestions, writing, clarity, wording, structure, and specificity, and sat close to question. Example covered application content such as code, data, SQL, and database. Concept sat near the lower boundary of question and example, while feedback formed a small peripheral cluster.

The themes describe overlapping support orientations: clarifying, checking answers, revising, asking for examples, and working through concepts. Students move among them within one task, so an opening only partly predicts later depth.

The authors suggest embedding [[scaffolding|scaffolds]] at chat initiation that require students to articulate reasoning, such as "What are you uncertain about, and why?" or "Revise your answer using this feedback and explain the change." Future work would link chatbot logs to [[learning-analytics|learning analytics]] on activity traces such as resource edits and submissions.

## What this means for practice
- **Instructors.** Ask students to open with their uncertainty or reasoning rather than a generic request, and judge threads by explanation and revision, not length.
- **Educational technology developers.** Design starters and entry points that prompt reasoning, error diagnosis, and revision, and avoid treating turn count as engagement.
- **Learning analytics designers.** Combine conversation traces with activity logs and classify cognitive depth, since long threads can be shallow.
- **Faculty developers.** Train staff to read chatbot use qualitatively, since long Resource Evaluation threads can be shallow.

## Limitations
- Observational, associational design with repeated threads from the same students not modeled: causal inference is not possible.
- Automated whole-thread ICAP coding may compress variation within a conversation; model–human agreement was lowest for Active (κ = 0.62–0.66).
- The rule-based typology may carry boundary uncertainty, and the data cannot show whether openings were selected, typed, or adapted.
- Semantic themes rest on co-occurrence and researcher interpretation, cannot represent student intention, and come from one platform and university.

## Citation

Zhuang, X., & Bakharia, A. (2026). [*Beyond conversation length: Conversation openings, cognitive engagement, and support orientations in student-AI chatbot interactions*](https://doi.org/10.65106/apubs.2026.3357). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 899–904).
