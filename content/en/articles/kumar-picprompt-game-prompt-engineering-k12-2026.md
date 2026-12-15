---
title: "PicPrompt: A Game-Based Tool for Teaching Prompt Engineering Through Text-to-Image Generation in K–12 Settings"
created: "2026-11-16T07:34:23-05:00"
updated: "2026-12-15T17:21:00-05:00"
type: article
authors: ["Kumar, P.", "Lim, P.", "Sotelo, A.", "Driscoll, P."]
published: "2026-09-30"
venue: "ASEE Computers in Education"
source_url: https://doi.org/10.18260/B4B8-9A-60472
doi: "10.18260/B4B8-9A-60472"
foundations: [ai-literacy, information-and-media-literacy]
pedagogy: [game-based-learning, collaborative-learning, creativity]
technology: [generative-ai, prompt-engineering, multimodal]
assessment: [self-report-measures, peer-assessment]
research_method: [survey, user study]
discipline: [cs education]
level: [k 12, primary education, middle school, secondary]
audience: [instructors, curriculum designers, educational technology developers]
sources: ['raw/papers/kumar-picprompt-game-prompt-engineering-k12-2026.md']
confidence: low
methods: [quantitative-research, mixed-methods-research]
source_depth: full text
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
reviewed_by: [editor]
evidence_context: educational
---
> **Synthesis:** Kumar, Lim, Sotelo, and Driscoll (2026) built PicPrompt, a multiplayer game in which one player writes a [[prompt-engineering|prompt]] that a text-to-image model turns into a picture and the others race to guess what the prompt said, then vote on the closest guess. It is Pictionary with an image generator standing in for the drawing, and the design intent is that the loop of writing, seeing, guessing, and voting makes prompt craft visible to children. They tested it with 22 students from primary through middle school across three sessions at an informal learning site in February. Self-rated prompt-writing knowledge rose from 2.23 to 2.73 on a four-point scale, a small gain that did not reach significance, and the clearest change was at the floor: students who had never written a prompt fell from 8 of 22 to 1. Enjoyment was high and most students said they would recommend the game. The study has no control group, a nine-grade span playing the same game with the same survey, and a post-survey so fatigued that nearly two-thirds of students left the repeated writing task blank — the authors call the work exploratory, and that is the right reading.

## Key Findings

- **The headline gain is small, positive and not statistically significant.** Mean self-rated prompt-writing knowledge went from 2.23 to 2.73 on the four-point scale, a half-point gain that a nonparametric test also found not significant. The authors report it as a preliminary signal and compute that roughly 60 participants would be needed to detect an effect of that size.
- **The most defensible change is the shift out of "never done this."** Before playing, eight of 22 students said they had never written a prompt for AI; afterward only one placed themselves at the bottom of the scale. Most of the class moved to the middle option, "I learned a little bit", with the rest split between "I'm good at it now" and "I learned some new things".
- **General AI awareness was already high, and prompt skill lagged well behind it.** Mean self-rated AI knowledge was high before play — most students said they knew a lot or some things about AI — while fewer than one in five rated themselves good at prompt writing. That gap is the gap the tool was designed for, and it is the paper's clearest argument that prompt writing deserves its own curricular slot rather than being folded into general [[ai-literacy|AI literacy]].
- **The AI-knowledge comparison is uninterpretable by the authors' own account.** The pre-survey asked how much students know about AI and the post-survey asked how much they learned from the game, so the apparent drop reflects the wording change rather than lost knowledge. The authors say so directly and treat the comparison as uninformative.
- **Strategy recognition barely moved, because students arrived knowing the answer.** "Being specific and detailed" was the most common choice before and after, and the counts of students moving into and out of the correct answer were close to equal. Two in five had selected "I don't know" at baseline, so the ceiling on this item was not knowledge but item design.
- **Helpful error-handling fell, and the authors read the drop as learning.** Students choosing a helpful strategy when an image came out wrong went from most of the class to about three in five, and six students chose "giving up and starting with a completely different idea" after the game against one before. The interpretation offered is that experience taught them some prompts are not worth repairing — plausible, but it is an interpretation of a null result, not a finding.
- **Engagement was the strongest and most consistent result.** Fun averaged 3.95 out of 5, with half the class giving it a perfect score, and more than three in four said they would recommend the game. The distribution was wide, though: five students rated it at 3 or lower.
- **Two of four post-game targets were met, two narrowly missed.** Fun and the recommendation rate cleared their thresholds; confidence and the number of strategies reported per student did not. Describing words and specificity were the strategies most often named, and every student named at least one.
- **Students named the writing-and-testing loop, not the competition, as what taught them.** Of 22 students, 12 gave usable answers to the open-ended question and 10 wrote "N/A" or a single word; among the usable ones, the dominant theme was writing a prompt and immediately seeing the result, with two mentioning the visual feedback specifically. One fourth grader's line — "one small thing can make a big difference" — is the design thesis in a child's words.

## How the study was done

PicPrompt is a browser game. The front end is React over WebSocket connections so every player sees the same state; a Node.js back end manages sessions, turn order and prompt handling, with Firebase Firestore for storage; images come from the Google Imagen 3 API through the Replicate platform. A round has two phases: one player is randomly assigned the Prompter role and cannot be assigned it again until everyone has had a turn, writes a prompt under time pressure, and then the rest of the table guesses the original prompt before voting on which guess came closest. The most-voted guess scores, the true prompt is revealed, and play continues until everyone has prompted. A built-in chat lets players discuss what they see, which the authors treat as the mechanism by which [[peer-assessment|peer feedback]] happens.

The study ran at one partner educational site over three dates in early February 2026 with 22 students spanning grades 2 to 9 — wider than the intended middle-school target. The largest group was fifth grade (27.3%), with third and fourth grades at 18.2% each. Sessions deliberately mixed the full grade range rather than grouping by age.

The design is a single-group pre-post survey delivered through Google Forms, eight items before and thirteen after, combining rating scales, select-all items, single-choice items and open-ended writing. Items used everyday anchors and researchers read them aloud for younger students, but no age-specific versions were produced. Analysis used paired t-tests with Wilcoxon signed-rank checks, McNemar's test for the categorical strategy and error-handling items, Cohen's d for effect size, and two-rater scoring of the repeated "dream bedroom" prompt on three dimensions — number of details, descriptive words, specificity — each 1 to 4, for a total of 3 to 12. Open-ended responses about the most helpful feature were grouped by theme.

## What this means for practice

- **Instructors.** A game format can get a whole class through the prompt-writing loop in one session, and that is worth something on its own. Every student prompted at least once, and the proportion who had never tried fell to a single student. For an introductory lesson, moving students from "never attempted" to "has done it and can talk about it" is a realistic goal; expecting durable skill from one session is not.
- **Instructors.** The peer-voting step is the part that carries the teaching. Writing a prompt and seeing the image teaches cause and effect; guessing someone else's prompt from the image teaches that a viewer's reading is not the writer's intention. That second lesson is what makes word choice and specificity matter, and it is cheap to add to any text-to-image activity.
- **Researchers.** Do not evaluate this with a long post-survey. Two of the paper's outcome measures collapsed because students rushed: nearly two-thirds of post-game dream-bedroom responses were blank or off-topic, and nearly half of the open-ended learning item was unusable. If a teacher or researcher wants evidence, collect the writing task inside the game session while students are still engaged, and keep the instrument to a few items per construct.
- **Curriculum designers.** Mixed-age groups change the task. In the observed sessions younger students leaned on older peers for spelling and strategy, and some older students softened their prompts to suit younger teammates. That may be good for [[collaborative-learning|collaboration]] and bad for measuring individual skill. A grade-banded rollout avoids the confound.
- **Curriculum designers.** Treat prompt engineering as a subject, not a sidebar. The baseline showed children who rate their AI knowledge highly but have never written a prompt. A single game session is a start; a [[curriculum-design|curriculum]] that revisits prompting with rising difficulty across a term is the authors' own next step, along with automated feedback on prompt quality and adjustable visual parameters.

## Limitations

- **Twenty-two students, one site, three sessions, no control group.** Every observed change is compatible with novelty, test-retest effects, or simply a good afternoon; the authors state that they cannot attribute change to PicPrompt and that the study is exploratory by design.
- **The grade span is the more serious problem.** A second grader and a ninth grader played the same game in the same room and answered the same survey. Younger students may have read the Likert anchors differently even with verbal support, and developmental differences in experience are uncontrolled.
- **The primary outcome was underpowered and the effect is small.** With d = 0.35 and p = .118, the study cannot distinguish a real half-point gain from noise, and the authors' own power calculation puts the requirement near 60 participants.
- **The repeated writing measure failed.** Post-game dream-bedroom scores fell from 6.68 to 3.55 out of 12 (p = .001), a decline driven almost entirely by non-response rather than by worse writing, which makes the one objective-ish measure of prompt quality unusable.
- **Two items changed meaning between administrations.** The AI-knowledge item shifted from "how much do you know" to "how much did you learn," and the strategy items changed from a fixed option set to a differently worded one, so the paired comparisons on those constructs are weak even where the statistics are reported.
- **A single session cannot test durable learning,** and the study did not follow students afterward, so nothing here speaks to whether prompt-writing skill transfers to other tools or persists past the session.

## Citation

Kumar, P., Lim, P., Sotelo, A., & Driscoll, P. (2026). [*PicPrompt: A Game-Based Tool for Teaching Prompt Engineering Through Text-to-Image Generation in K–12 Settings*](https://doi.org/10.18260/B4B8-9A-60472). *ASEE Computers in Education, 15*(4), 108–130.
