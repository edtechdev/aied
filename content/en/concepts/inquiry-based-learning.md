---
title: Inquiry-Based Learning
created: "2026-08-22T05:55:16-04:00"
updated: "2026-12-21T16:31:16-05:00"
type: concept
foundations: [critical-thinking]
pedagogy: [active-learning, inquiry-based-learning, metacognition, problem-based-learning, scaffolding, self-regulated-learning]
technology: [generative-ai]
discipline: [stem education]
confidence: high
reviewed_by: [editor]
connected_concepts: [problem-based-learning, project-based-learning, active-learning, critical-thinking, metacognition, self-regulated-learning, scaffolding, cognitive-offloading, generative-ai, llm, stem-education, collaborative-learning, higher-ed, k-12, productive-failure]
connected_articles: [jiang-chatgpt-inquiry-steam-review-2026, dai-chatbots-problem-posing-primary-2026, luo-ibl-patterns-llm-bloom-2026, mujib-ai-ibl-creative-math-2026, zhao-genai-higher-order-thinking-meta-2026, niri-steam-ai-literacy-review-2026, kim-ai-productive-failure-adult-2026, puech-pedagogical-steering-llm-productive-failure-2025, lukesova-clue-before-correction-2026, ai-supported-inquiry-photosynthesis-respiration-2026, ai-information-extraction-undergraduate-thesis-2026, ai-assisted-inquiry-ssi-climate, geoscience-field-learning-genai-2026, facilitator-vs-ai-mediated-pbl-pharmacology-2026, yahya-generative-ai-inquiry-based-learning-review-2026, chang-harnessing-generative-facilitate-epistemic-understanding-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
---

> **Inquiry-based learning (IBL)** — a learner-centered [[pedagogy|pedagogy]] in which students develop understanding by posing questions, exploring independently, and constructing knowledge through a cycle of inquiry, reflection, and revision, with the instructor [[scaffolding|scaffolding]] rather than lecturing. In the AI era, IBL's question-driven, exploration-centered structure has become a focal point: [[generative-ai|generative AI]] and [[llm|LLM]] tools can serve as interactive "co-inquirers" that support questioning and investigation — but only when designed to preserve rather than bypass the cognitive work of inquiry.

## Questions to Consider

- Inquiry-based learning centers on student-driven questions and the inquiry process itself. How is learning driven by your own question different from learning driven by someone else's?
- The question is whether AI serves as a 'co-inquirer' supporting your investigation or as a substitute that bypasses the cognitive work. When you use AI to explore a question, who is doing the inquiring?
- Evidence on AI-supported inquiry is mixed: it improved creative performance and attitudes but not critical [[problem-solving|problem-solving]] in one study, and deepened conceptual understanding without boosting [[ai-literacy|AI literacy]] in another. What does that suggest about what AI alone can and cannot develop?
- If treating AI output as authoritative risks over-reliance and superficial conclusions, how would you teach students to evaluate AI-generated answers as part of the inquiry cycle?
- Inquiry connects to productive failure: [[learners|learners]] explore before instruction, so struggle itself prepares learning. How might AI that withholds answers and elicits multiple attempts support that struggle rather than remove it?
- What is the facilitator's role when AI lowers the friction of asking questions? If students can get answers instantly, what does the instructor now need to scaffold that they didn't before?

## Introduction

Inquiry-based learning centers on student-driven questions and the inquiry process itself, typically moving through phases (orientation → conceptualization → investigation → discussion → conclusion). It is the broader family under which [[problem-based-learning|problem-based learning]] and [[project-based-learning|project-based learning]] are often nested: IBL emphasizes the *questioning and discovery process*, PBL the ill-structured *problem*, and project-based learning the tangible *artifact*.

## How inquiry-based learning appears in the research

Generative AI can score students' epistemic beliefs and generate feedback with high agreement. [[chang-harnessing-generative-facilitate-epistemic-understanding-2026|Chang et al. (2026)]] collected 560 responses to a Korean elementary Views About Scientific Inquiry questionnaire and built prompt sequences that sort answers as naive, mixed or informed and produce three-sentence feedback. Against two human raters, scoring agreement was high and feedback quality averaged near the top of a three-point rubric, strongest when the model echoed a student's words and asked for more. The study tested agreement, not learning: no pre-post data and no observation of students using feedback.

**AI as co-inquirer.** A [[meta-analysis-systematic-review|systematic review]] of ChatGPT for inquiry-based learning in STEAM ([[jiang-chatgpt-inquiry-steam-review-2026|Jiang et al. (2026)]], 24 studies) found ChatGPT used mainly in the conceptualization, investigation, and discussion phases — as learning tool, tutor, learning peer, domain expert, and [[teacher-role|teaching]] assistant. That use improved performance, [[critical-thinking|critical thinking]], [[student-engagement|engagement]], and [[motivation|motivation]], while posing risks of over-reliance, [[hallucination-risk|hallucination]], and superficial conclusions when output is treated as authoritative.

**Problem posing as the starting point.** A quasi-experiment with 97 third-graders ([[dai-chatbots-problem-posing-primary-2026|Dai et al., 2026]]) showed GenAI [[conversational-ai|chatbots]] significantly outperformed search engines for science problem posing, improving question quality and producing more integrated epistemic [[network-analysis|networks]] while lowering [[cognitive-load-theory|cognitive load]].

**Cognitive-level patterns in LLM-driven IBL.** An exploratory study of 117 interview transcripts and interaction records ([[luo-ibl-patterns-llm-bloom-2026|Luo et al.]]) identified 14 interaction patterns across Bloom's cognitive levels, showing how students' prior knowledge shapes LLM use and highlighting the need for scaffolding that targets higher-order thinking stages and mitigates over-reliance.

**Outcomes evidence is mixed.** An AI-supported IBL experiment in [[math-education|mathematics]] ([[mujib-ai-ibl-creative-math-2026|Mujib et al.]]) improved creative mathematical performance and attitudes but not critical problem-solving skills — suggesting AI-IBL mainly supports [[creativity|creativity]] and [[affective-computing|affective]] development. A meta-analysis of 29 experiments ([[zhao-genai-higher-order-thinking-meta-2026|Zhao et al.]]) found GenAI has a moderate positive effect on higher-order thinking, strongest for problem-solving and with 8–16 week interventions and higher [[self-regulated-learning|self-regulated learning]] learners benefiting most. A quasi-experiment with 48 pre-service science teachers in Türkiye ([[ai-supported-inquiry-photosynthesis-respiration-2026|Aydın]]) using an 8-week AI-supported guided inquiry program (integrating problem- and design-based learning) found significant group-by-time gains in conceptual understanding of photosynthesis and cellular respiration, but *no* significant effect on AI literacy or self-perceived [[computational-thinking|computational thinking]]. This is evidence that AI-IBL can deepen domain understanding while the development of AI/CT competencies requires more explicit, targeted design.

[[ai-assisted-inquiry-ssi-climate|Gousopoulos (2026)]] isolated the AI contribution from the inquiry itself in a three-group climate study: AI-assisted inquiry outgained inquiry-only peers on decision-making (d = 0.69), with the largest gains in monitoring and adaptive management (d = 1.37), while basic data collection improved equally across all conditions.

**[[equity-in-ai-education|Equity]] and context.** A conceptual framework bridges generative-AI co-design with [[open-education|open educational practices]] to support inquiry-led STEM teaching in under-resourced contexts, using AI-generated, [[multilingual-learning|multilingual]], contextually relevant [[simulation|simulations]].

**AI-scaffolded evidence comparison.** [[ai-information-extraction-undergraduate-thesis-2026|An and colleagues (2026)]] show how an AI-powered information-extraction system shifts the [[undergraduate-education|undergraduate]] literature review from summarization toward **evidence organization and comparison** — students moving from isolated reading to cross-study comparison and evidence-based justification in support of research-based learning and thesis completion. This concretizes how [[generative-ai|AI]] can scaffold inquiry processes in [[stem-education|STEM]] undergraduate research.

## Why inquiry-based learning matters for AI integration

IBL's question-driven, process-focused structure is the natural home for productive AI use: students learn *with* AI as a partner rather than *from* it as a substitute. The evidence converges on a core tension: AI can lower the friction of information retrieval and question formulation (reducing [[cognitive-load-theory|cognitive load]] and enabling deeper [[reflection|reflection]]), but without design scaffolding it risks over-reliance and bypassing higher-order cognition. The facilitator's role, the design of scaffolds, and the explicit teaching of evaluation skills are the levers determining whether AI deepens or displaces inquiry.

One study substitutes the facilitator rather than adding a tool beside them. In a four-week pharmacology course, 136 second-year medical students were split between facilitator-led and AI-led problem-based learning. Both arms gained significantly on pre/post multiple-choice tests and the between-group difference was not significant (p = 0.474), but facilitator-led groups scored higher on critical thinking (14.75 against 13.09, p < 0.001) and on the [[group-work|group assessment]] [[rubrics|rubric]] (26.51 against 24.74, p = 0.035) ([[facilitator-vs-ai-mediated-pbl-pharmacology-2026|Shetty and Rao, 2026]]). Inquiry outcomes split by kind: content knowledge survived the substitution and the reasoning process did not, which is what it means to say the facilitator is the lever.

### Productive failure and inquiry

[[productive-failure|Productive failure (PF)]] is the most structured cousin of inquiry-based learning: learners explore problems and generate solutions *before* direct instruction, then consolidate. Both share the premise that learner-generated attempts (even failed ones) [[prior-knowledge|activate prior knowledge]] and prepare learners to learn from instruction. The AI-era PF [[research-methods-aied|research]] sharpens how AI should scaffold inquiry without short-circuiting it: [[kim-ai-productive-failure-adult-2026|Kim et al. (2026)]] derive AI design principles for preserving struggle through problem exploration and solution generation; [[puech-pedagogical-steering-llm-productive-failure-2025|Puech et al. (2025)]] show [[intelligent-tutoring|LLM tutors]] can be steered to withhold answers and elicit multiple attempts; [[lukesova-clue-before-correction-2026|clue-before-correction]] tasks exemplify clue-based (vs. direct) scaffolding that keeps learners doing the reasoning. These connect inquiry and PF to the broader imperative that AI must not remove the [[desirable-difficulties|productive struggle]] through which durable learning forms.

The essay draws a distinction the [[productive-failure|productive-failure]] sequence leaves open: between withholding the map and withholding the instruction. Bauschard concedes Kirschner, Sweller and Clark on novices — a student who will judge a machine's chemistry answer has to be taught [[chemistry-education|chemistry]] first — so established knowledge is not what inquiry defers. What the adult withholds is the frame of inherited assumptions, including any prediction about what the work will be worth, while the knowledge needed to attempt the question is taught outright. Withholding the map then becomes a decision about which frame to remove rather than a decision to teach less ([[bauschard-education-agi-world-pedagogy-standing-2026|Bauschard, 2026]]).

In outdoor field settings the same imperative becomes spatial: GenAI can pre-structure what learners notice before they encounter the evidence, so a field-first sequence that withholds generated explanation until observations and initial interpretations are recorded protects the inquiry ([[geoscience-field-learning-genai-2026|Choi, 2026]]).

**A 66-study map places generative AI beside investigation and least often at orientation.** [[yahya-generative-ai-inquiry-based-learning-review-2026|Yahya et al. (2026)]] coded GenAI use onto the five inquiry phases and found support reported most often in investigation (45 studies, 68.2%), then conclusion (29, 43.9%), discussion (28, 42.4%) and conceptualization (27, 40.9%), with orientation last (20, 30.3%). Eleven studies covered all five phases, 19 covered one and nine named none. Only 8 studies (12.1%) measured inquiry skills, and 4 of those had a comparison condition, so this is a map of where tools were placed rather than what inquiry gained.

## Implications for Practice

- Instructors can ask students to commit their own question and tentative method to writing before they open a chatbot, so the tool cannot supply the starting point.
- Instructors can withhold generated explanation until students have recorded observations and first interpretations, since pre-structured noticing removes the evidence the inquiry was meant to encounter.
- Instructors can keep a human facilitator for the reasoning parts of a session, because replacing that role with an AI facilitator held content gains but lowered critical thinking and group-work scores.
- Curriculum designers can name an inquiry-skill outcome for a unit, since most mapped studies report where tools were placed and few measured what inquiry gained.
- Instructional designers can steer a tutor toward clue-before-correction prompts that decline a direct answer and ask for another attempt, which keeps the reasoning with the student.
- Teacher educators can teach the domain knowledge a student needs to judge a machine's answer before expecting inquiry to run with minimal instruction.

## Common Misconceptions

**"AI is a natural fit for inquiry-based learning because both are exploratory."** The fit depends entirely on design: [[generative-ai|generative AI]] and [[llm|LLM]] tools can serve as interactive co-inquirers that support questioning and investigation **only when designed to preserve the student's ownership of the question**. Used otherwise, an exploratory student is following an answer rather than conducting an inquiry, and the two look similar from the outside.

**"Any AI added to an inquiry unit improves it."** The AI contribution has to be isolated from the inquiry itself. [[ai-assisted-inquiry-ssi-climate|Gousopoulos (2026)]] did this with a three-group design in a climate study: AI-assisted inquiry outgained inquiry-only peers on **decision-making (d = 0.69)**, with the evidence located in a specific outcome rather than in the general superiority of the approach.

**"Inquiry is unstructured by definition."** The instructor scaffolds, and the structure is in the question design and the reflection cycle rather than in the delivery of content. Removing the scaffold does not make the inquiry more authentic; it makes it unscaffolded.

**"Student-led questions will be well-formed if students are interested."** Generating a tractable question is the skill being developed, which is why a system that supplies good questions has performed the inquiry skill the activity exists to teach.
