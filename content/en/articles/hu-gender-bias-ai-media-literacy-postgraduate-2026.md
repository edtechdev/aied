---
title: "Unveiling gender bias in AI: A classroom reflection on media representation and AI literacy in postgraduate education"
created: "2026-11-30T08:13:33-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Hu, T."]
published: "2026"
venue: "Developing Academic Practice, April 2026"
source_url: https://doi.org/10.3828/dap.2026.7
doi: "10.3828/dap.2026.7"
sources: ['raw/papers/hu-gender-bias-ai-media-literacy-postgraduate-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [position paper]
page_kind: [commentary]
level: [graduate, higher ed]
audience: [instructors, faculty developers, curriculum designers]
discipline: [arts education]
technology: [generative-ai]
assessment: []
methods: []
foundations: [ai-literacy, information-and-media-literacy]
ethics: [equity-in-ai-education, bias-mitigation]
connected_concepts: [ai-literacy, information-and-media-literacy, equity-in-ai-education, bias-mitigation, generative-ai, arts-and-media-education, reflection]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Hu describes one seminar activity in a [[graduate-education|postgraduate]] [[arts-and-media-education|media and communication]] module: students wrote prompts containing no gender-specific language, generated images, and then examined what the [[generative-ai|image generator]] had decided on their behalf. The instructor's own repeated prompt for a professor delivering a lecture returned white male professors in suits teaching science; women appeared only on later runs or once the discipline was named. Students' prompts produced a diligent Asian boy and a passive girl watching a boy play. Nothing here is measured. The claim is about the design of the activity: a neutral prompt is an unusually efficient way to make [[ai-literacy|AI literacy]] concrete, because the stereotype arrives as an image the class has just made.

Text-to-image models learn from image collections that already sort people by gender, race, profession, and discipline, and when a prompt leaves those categories open the model fills them from that sorting. Media students will spend their working lives selecting and commissioning images, so the gap between what a prompt says and what a system depicts is a professional competence rather than a curiosity. The activity Hu describes was built to put that gap in front of a class within a single seminar.

*(Classroom reflection: no primary data and no measured outcomes. What follows is one instructor's account of an activity she ran; the student reactions are hers to report, and the two quoted responses the paper offers are illustrations of plausible reactions, not recorded student speech.)*

## Key Findings

- **A neutral prompt still returned a default professor.** Three runs of "give me an image of a professor delivering a lecture in a [[higher-ed|university]]" produced white male professors in professional suits. Asian and white women appeared only on the fourth and fifth runs, still in suits, still in the same style.
- **Discipline was stereotyped alongside gender.** Every professor image showed science teaching. Humanities appeared only when the prompt itself named the field: "a professor delivering a lecture on media and communication in a university" returned an Asian woman.
- **Naming feminism removed the person.** A student's prompt for "a scholar doing media research" returned an Asian man facing the camera. Adding "on feminism" returned a poster-like image of slogans in several languages with no human figure at all.
- **Students' own prompts reproduced the same defaults.** "A kid studying hard in the classroom doing homework" returned an Asian boy with black hair, matching the diligent-Asian stereotype. "Children playing toys" returned a boy playing happily while a girl sat nearby looking envious, casting the boy as active and the girl as passive.
- **Surprise was the designed outcome.** The class reacted first with surprise and then, in the instructor's account, with frustration at how readily the tool reproduced familiar social stereotypes. The paper presents that reaction as the pedagogical moment, not as an obstacle to the lesson.
- **The instructor makes no claim of measured learning.** Hu writes that the exercise "likely" raised awareness and prompted initial intellectual engagement, and that later iterations should move students from noticing bias toward practical work on it.

## Neutral prompts, defaulted outputs

The demonstration works because the prompt is genuinely empty of the categories the class is watching. Students were asked to keep gender out of their wording, and they did. What the images show, then, is not a failure of student language but the model's own prior: the attributes nobody specified were supplied from the training distribution, and that distribution is the social record the lesson is about.

Repeating one identical prompt is what makes the mechanism visible. Variation across runs shows sampling; what does not vary is the stereotype. Seniority, suits, and science teaching survived every run, while gender shifted only after repetition and race only after the discipline was specified. For a media class, that is a compact lesson in how a system can be responsive in its surface variety and rigid in its categories at the same time.

## What "feminism" did to the picture

The comparative prompts are the sharpest material in the account because they show two different failure modes rather than one. The first is default assignment: an unmarked "scholar" becomes a man, and the addition of "on feminism" is needed before the subject is even represented as a person. The second is category collapse: once feminism enters the prompt, the model stops depicting a scholar and produces slogans instead, as though the topic belonged to posters rather than to people who research it.

Both moves matter to [[information-and-media-literacy|media literacy]] because both are representational choices a professional might otherwise make without noticing. The erasure is not a refusal; it is a plausible-looking image that quietly relocates a topic from a person to a placard. Hu reads the sequence through intersectionality, arguing that gender never appeared on its own in these outputs: race, age, attire, and discipline arrived together, and each one carried its own assumption about who belongs in the frame.

## Framing the outputs with technofeminism and intersectionality

The design detail that separates this activity from a generic "try the image generator" exercise is the order of events. Students met gender bias and technofeminism before they wrote a prompt. Wajcman's framework, as Hu presents it, treats technology and society as mutually constitutive rather than as a tool acting on a passive culture, which gives the class a reason to read an output as social evidence instead of as a software glitch.

That framing also sets the boundary of the AI literacy claim. The activity is designed to develop critical [[reflection|reflection]] on [[generative-ai|generative systems]]: students learn to specify what a prompt leaves out, to compare outputs across variations, and to explain a depiction in terms of the data and categories behind it. Whether it succeeds in doing so is asserted rather than measured, and the instructor says as much, recommending that future versions add [[bias-mitigation|bias-detection work]], small dataset projects, or public-facing campaigns so that awareness turns into practice. The [[equity-in-ai-education|equity]] argument of the piece rests on that design, not on evidence of changed student understanding.

## What this means for practice

- **Instructors.** Run one neutral prompt several times in front of the class and record what changes between runs and what does not. The stable features are the stereotype, and the comparison teaches more than a single startling image.
- **Instructors.** Ask students to write a second prompt that names the category the first one omitted, then compare the two outputs. The shift from a person to a placard, as happened with "on feminism," is often more instructive than the original bias.
- **Faculty developers.** Teach the theoretical frame before the tool. Without technofeminism and intersectionality, students tend to read a biased image as a bug in one product rather than as a visible trace of a social distribution.
- **Curriculum designers.** Build a second stage that moves from noticing to doing: a small image audit, a prompt rewrite, or a representation guideline for a student publication, since the author's own recommendation is that awareness is a floor rather than an outcome.
- **Administrators.** Provide a moderated, institutionally endorsed image generator for classroom use. The activity depends on students generating many images quickly, and a sanctioned tool keeps that work inside the institution's data and moderation arrangements.

## Limitations

- This is a single instructor's account of one module in one semester (September to December 2024), with no comparison group, no pre- or post-measure, and no student data, so it cannot show that [[ai-literacy|AI literacy]] improved.
- The student perspective is reported in the instructor's voice, and the two quoted reactions are presented as reactions students "might" have rather than as transcripts, so they are not evidence of what this cohort thought.
- All outputs came from one model, XIPU AI, at one university; image generators change frequently, so the specific defaults described are a snapshot of that version rather than a durable finding about the technology.
- The account describes selected outputs rather than a systematic sample, with no coding scheme, no count of prompts, and no record of how many images the class reviewed.
- Nothing is reported about the students themselves, including cohort size and background, so the page cannot say how their own identities shaped what they noticed or how a different group would read the same images.

## Citation

Hu, T. (2026). [*Unveiling gender bias in AI: A classroom reflection on media representation and AI literacy in postgraduate education*](https://doi.org/10.3828/dap.2026.7). *Developing Academic Practice*.
