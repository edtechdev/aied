---
title: "Balancing scaffolding and agency: how AI story suggestions shape children’s writing processes and narrative development"
created: "2026-11-30T07:15:11-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
authors: ["Han, A.", "Huang, J.", "Cai, Z.", "Han, S.", "Peppler, K."]
published: "2026"
venue: "Journal of the Learning Sciences"
source_url: https://doi.org/10.1080/10508406.2026.2750127
doi: "10.1080/10508406.2026.2750127"
sources: ['raw/papers/han-ai-story-suggestions-childrens-writing-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [case study, interviews]
page_kind: [evaluation]
level: [primary education, middle school]
audience: [instructors, educational technology developers, researchers, curriculum designers]
discipline: [writing education, learning sciences]
technology: [generative-ai, llm]
assessment: [process-oriented-assessment, evaluative-judgment]
methods: [mixed-methods-research, qualitative-research]
foundations: [agency, cognitive-offloading, human-ai-collaboration]
pedagogy: [scaffolding, sociocultural-learning, icap-framework, student-ai-interaction, storytelling-in-education, creativity, metacognition]
ethics: [multilingual-learning, equity-in-ai-education]
connected_concepts: [scaffolding, agency, sociocultural-learning, icap-framework, student-ai-interaction, creativity, cognitive-offloading, multilingual-learning]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Han and colleagues ran two four-day story-writing workshops with 19 [[multilingual-learning|multilingual]] children at a community center, giving one cohort a platform that returned five [[generative-ai|AI story suggestions]] on request and the other the same platform with fixed prompts and no generated content. Children with the generative version spent more of their composing time planning (49.9% against 39.8%) and wrote more lexically diverse stories (69.40 against 59.22) but less coherent ones, with lower referential cohesion and narrativity. Condition was tied to cohort rather than assigned at random, so the trade-off is a hypothesis about [[scaffolding]], not an effect estimate, and the study's real contribution is locating it in the planning stage.

Children's narrative writing is a [[sociocultural-learning|sociocultural practice]] before it is a scored product: the story is where a child tries out voice, perspective and narrative control. Generative writing tools now intervene at exactly the moment that voice forms, offering characters, settings and plot turns before the child has had to invent them, and the design question is whether a suggestion extends the composing process or replaces the part of it that develops the writer. Han and colleagues built two versions of one platform to separate those possibilities, and measured the writing process rather than only the finished story.

## Key Findings

- **Generative suggestions raised vocabulary and cost coherence, in the same texts.** Stories written with suggestions scored higher on lexical diversity (69.40 against 59.22), while referential cohesion ran the other way (24.50 against 51.67) and narrativity favored the prompt-only condition (55.00 against 70.22). Only the lexical difference cleared the conventional significance threshold.
- **Suggestions moved time out of translating and into planning.** Children with generative suggestions spent 49.9% of writing time planning against 39.8%, and 47.5% translating against 59.8%.
- **Revision barely happened in either version.** Less than 3% of total writing time went to revising in both conditions; most stories were single drafts with little reorganization.
- **Acceptance was editorial rather than verbatim.** The overall acceptance rate was 62%, ranging from 30% to 90% per child, and 73% of accepted suggestions were modified before entering the story.
- **Children protected plot decisions and ceded setting details.** Setting suggestions were accepted 78% of the time and plot suggestions 48%; requests ran 8.3 per writing session (range 2–15), 67% of them during planning, and broke down as character 34%, plot 28%, setting 22% and vocabulary 16%.
- **Ownership did not move.** Self-reported ownership was 72.00 with suggestions and 75.56 without, a difference the authors report as not significant, and word concreteness was effectively identical (80.90 against 80.00).

## What the comparison actually was

Nineteen children in grades 2–8 (M = 10.1 years, SD = 2.2) attended four one-hour sessions at a nonprofit community center serving Latinx families, with a 3:1 student-to-staff ratio. Days two and three were composition days on the platform; day one was a survey, an AI-literacy lesson and a descriptive writing task used to build writing profiles (five competent, eight developing, six struggling).

The two versions of the platform, StoryBot, were pedagogically identical: same interface, same lessons, same narrative framework, same classroom facilitation. SmartStory added a "Give me some ideas" button that returned five suggestions for characters, settings or plot from a locally hosted model in Meta's Llama family. StepStory replaced that with fixed reflective prompts and required the child to generate every element.

The comparison, though, is between cohorts. SmartStory ran in the spring workshop with 10 children (mean age 9.8) and StepStory in the summer workshop with 9 (mean age 10.4), two months apart, so condition is confounded with group, timing and cohort differences. No child experienced both versions, assignment was not randomized, and the analysis compares 10 against 9 on six outcome measures, one of which reached p = 0.02. The authors are explicit that at this size the effect sizes are descriptive trends and that "inferential claims are not warranted"; they also pooled time allocation across all children in a condition rather than averaging per-child percentages, so a child who wrote for longer weighs more in the 49.9% and 39.8% figures.

## How suggestions reorganized the composing process

The group comparisons, as reported: lexical diversity M = 69.40 (SD 9.67) against 59.22 (SD 7.07), t = 2.64, p = 0.02, d = 1.16; referential cohesion 24.50 (SD 18.48) against 51.67 (SD 36.81), p = 0.07, d = 0.91; narrativity 55.00 (SD 21.03) against 70.22 (SD 28.38), p = 0.21, d = 0.62; ownership 72.00 (SD 19.52) against 75.56 (SD 14.72), d = 0.20, p = 0.68.

Four [[student-ai-interaction|interaction modes]], derived from the [[icap-framework|ICAP framework]], accounted for almost all of what children did with the AI: Passive Receiver (15.3% of SmartStory interactions, absent without suggestions), Active Accepter (33%, also absent), Constructive Writer (20.4% in SmartStory, 95.4% in StepStory), and Interactive Collaborator (28.4% against 4.6%). The percentages are shares of interactions, not of children; one child's session contained several modes, which is why the paper's own prose sometimes slips into describing "students in this category" as if the modes were people.

The distribution says something about what the interface invited. Passive receivers tended to appear at moments of fatigue or uncertainty ("I just picked the first one because it was good enough"), and for some struggling writers out of anxiety about deviating from the machine ("I used what it gave me because I was afraid I'd mess it up if I tried to change it"). That is [[cognitive-offloading|cognitive offloading]] in its plainest form. Yet four of the six struggling writers also said the prompts kept them from giving up, and the two competent writers in the SmartStory cohort used the extra planning time to compare suggestions against their own story plans.

The Interactive Collaborator contrast is partly definitional. In SmartStory the code captured sustained multi-turn dialogue with a model that built on the child's input; in StepStory it captured short, pre-scripted, single-turn exchanges with a rule-based agent. The 28.4% against 4.6% gap therefore measures affordance as much as behavior, and the paper's claim that generative AI "uniquely enabled" dialogic co-construction rests on that coding decision.

## When acceptance is authorship

The most useful number for the agency question is the 73%: children who accepted a suggestion usually rewrote it. Their modifications were local and purposeful, adjusting emotion, temporal placement and character voice to fit a plan already in place, which is [[agency]] exercised at the sentence level. Acceptance fell from 79% early in the workshop to 39% by the end, though the authors note this could reflect growing familiarity with the task and confidence rather than the scaffold teaching judgment.

The limit is that adaptation ran in one direction. Children adjusted AI content to their existing storyline rather than restructuring the story around a new possibility. The authors' explanation for the near-absent revision is that front-loaded planning creates a sense of completion: when idea generation and elaboration are externally supplied, revision shifts from discovery to transcription. That is the sharpest version of the tension the study set out to examine.

## What this means for practice

- **Instructors.** Have children commit a plan before the idea button is available, and require a sentence on what they changed. Children described deciding when to ask ("I want to try it by myself first, but if I get stuck, I'll ask for help from AI"), a judgment that instruction can shape even when the tool cannot.
- **Instructors.** Protect the plot. Children accepted setting details readily and plot turns reluctantly, so a tool that suggests plot is taking the part of [[creativity|invention]] children most want to keep.
- **Educational technology developers.** Build integration scaffolds, not just generation: prompts that tie a suggestion to what is already written, and a visible consistency check, since vocabulary gains arrived with a cohesion loss.
- **Educational technology developers.** Schedule a second pass. Revision was near zero in both versions, and the generative one rewarded forward motion, so a reflection checkpoint before export is a design fix rather than an instructional one.
- **Writing instructors.** Vocabulary was the smallest request category (16%) and the clearest measured gain, so treat suggestions as a language resource while checking that new words land inside the child's story rather than beside it.

## Limitations

- Condition was confounded with cohort: two workshops, two months apart, 10 children against 9, no randomization and no child in both conditions.
- The sample spans ages 8–14 and grades 2–8, and developmental differences in writing and metacognition within that range are not modeled.
- This was not a pre–post design, so nothing here shows learning gains; each child contributed one story from one workshop.
- Mode percentages are shares of interactions, so the typology describes moments rather than learners.
- "Interactive" was operationalized differently by condition, which inflates the contrast between the two platforms.
- Automated indices (MTLD, Coh-Metrix percentiles) are lexical and structural proxies; narrative-quality judgments rest on qualitative review of a few texts.

## Citation

Han, A., Huang, J., Cai, Z., Han, S., & Peppler, K. (2026). [*Balancing scaffolding and agency: how AI story suggestions shape children’s writing processes and narrative development*](https://doi.org/10.1080/10508406.2026.2750127). *Journal of the Learning Sciences*.
