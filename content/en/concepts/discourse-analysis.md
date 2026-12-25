---
title: Discourse Analysis
created: "2026-12-25T12:30:00-05:00"
updated: "2026-12-25T14:05:30-05:00"
type: concept
pedagogy: [critical-pedagogy]
technology: [generative-ai, llm, educational-nlp]
ethics: [bias-mitigation]
methods: [qualitative-research, research-methods-aied]
level: [higher ed, k 12]
confidence: medium
reviewed_by: [editor]
contributors: [editor]
connected_concepts: [research-methods-aied, qualitative-research, critical-pedagogy, critical-ai-literacy, conversational-ai, dialogic-feedback, student-ai-interaction, learning-analytics, educational-nlp, governance, educational-policy-ai, academic-integrity, ai-detection, equity-in-ai-education]
connected_articles: [bluesky-aied-discourse-social-media-analysis-2026, reddit-genai-education-discourse-analysis-2026, sezgin-divide-themes-frames-discursive-shifts-2026, shah-caught-algorithm-student-discourse-2026, yarwood-assessment-policy-power-cda-2026, ai-ethics-education-public-discourse, genai-higher-ed-agency-responsibility-discourse-2026, wang-jin-anthropocentrism-learnification-ai-education-2026, slimi-governing-hybrid-writer-2026, balan-skills-first-illusion-discourse-analysis-2026, storm-mathisen-engagement-teacher-education-discourses-processes-2026, hashem-cheating-habitus-ai-governance-discourse-2026, icap-cognitive-engagement-llm-agents, scaffolding-critical-engagement-genai-minority-students, nspa-neuro-symbolic-pedagogical-alignment-2026, ai-agents-peer-learning-discourse, socratic-ai-physics-tutor-taxonomy-2026, bert-discourse-english-teaching-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-25"
    agent: hermes-agent
---

> **Discourse analysis** — the study of how language, talk, and text construct meaning, relationships, and authority. In AI education it examines both public and [[educational-policy-ai|policy]] talk about AI and the classroom talk through which teaching and learning happen, using [[critical-pedagogy|critical]], corpus, computational, and qualitative methods.

## Questions to Consider

- What does a claim about AI in education *do*, not just say, when it frames students as cheaters or teachers as obsolete?
- Which actors appear in policy text, and who is assigned responsibility for ethical use?
- How do coding schemes for classroom talk decide what counts as reasoning, uptake, or off-task behavior?
- What can a large corpus of posts or abstracts show that interviews cannot, and what does it miss?
- When an analytic tool scores classroom discourse, whose dialect or participation style does it misread?

## Introduction

Discourse analysis treats language as social action rather than a transparent window on belief. It asks how a text selects actors, assigns obligations, naturalizes a future, or makes some voices sound authoritative. In this field the object of study ranges from a policy document or a corporate press release to a Reddit thread or a tutoring transcript.

Two clusters matter for AI education. One analyzes public and policy discourse about AI, usually with critical, corpus-assisted, or computational methods. The other analyzes classroom and tutoring discourse as evidence of learning, usually with coding schemes or increasingly with language models. Both sit inside [[research-methods-aied|research methods in AIED]], and the first draws on [[qualitative-research|qualitative research]] traditions that treat interpretation as part of the finding.

## Public and policy discourse

Computational studies map the public conversation at scale. [[bluesky-aied-discourse-social-media-analysis-2026|Geraili Meykola et al. (2026)]] analyzed 98,730 English-language Bluesky posts and found sentiment toward AI education was mostly negative or neutral across the period. [[reddit-genai-education-discourse-analysis-2026|Yüce et al. (2026)]] analyzed 270,929 GenAI-related posts and comments from 26 education subreddits, where academic integrity formed the largest theme and enforcement the biggest single topic. [[sezgin-divide-themes-frames-discursive-shifts-2026|Sezgin (2026)]] examined 332 high-engagement X posts and found frames shifting from paywalls and institutional privilege toward regional availability and labor-market disruption.

These corpora show what people say in public, not why they act as they do. The Bluesky study is a preprint, and platform algorithms shape which voices become visible. [[ai-ethics-education-public-discourse|Bagale et al. (2026)]] made that visibility problem explicit in 14,201 tweets: 81.65% were positive, but four event-driven negative peaks, including ChatGPT's release, broke the trend. They warn that platform dynamics amplify technically sophisticated and aspirational voices over teachers and students.

Unsolicited student talk reveals how policy lands. [[shah-caught-algorithm-student-discourse-2026|Shah et al. (2026)]] read 3,984 YouTube and Reddit comments and found surveillance anxiety, a moral dispute over whether AI use is cheating, and declining trust in [[assessment|assessment]]. Students rarely described deliberate rule-breaking; they described writing to look less machine-like and losing confidence in systems they found arbitrary. The authors link detection-first policy to [[ai-detection|AI detection]] and a credibility cost for institutions.

Critical discourse analysis reads policy and platform documents for their power effects. [[yarwood-assessment-policy-power-cda-2026|Yarwood (2026)]] analyzed assessment policy at five UK universities and found efficiency, surveillance, standardization, and pastoral power narrowing the space for student-centered assessment. [[balan-skills-first-illusion-discourse-analysis-2026|Balán (2026)]] read 15 Microsoft AI skilling communications and found a "skills-first" frame that turns automation and labor precarity into individual deficits. [[slimi-governing-hybrid-writer-2026|Slimi et al. (2026)]] analyzed ethics and governance documents from nine academic AI platforms and identified six formations that construct a disciplined hybrid writer.

Other studies trace responsibility across international and institutional texts. [[genai-higher-ed-agency-responsibility-discourse-2026|Poudyal (2026)]] analyzed 366 abstracts and found AI named as the most frequent actor, yet never made responsible; students were tied to knowing and educators to obligation. [[hashem-cheating-habitus-ai-governance-discourse-2026|Hashem (2026)]] read four UNESCO and OECD publications and found eight ethical terms whose referents shifted until no actor held the obligation. [[storm-mathisen-engagement-teacher-education-discourses-processes-2026|Storm-Mathisen et al. (2026)]] followed a Norwegian teacher education faculty, where national policy urged embrace while local guidance pushed governance onto individuals.

[[wang-jin-anthropocentrism-learnification-ai-education-2026|Wang and Jin]] challenge the "human-centered" frame itself. Reading UNESCO, OECD, and Montréal Declaration texts, they argue that [[personalized-learning|personalized learning]] and learnification displace the educational relationship. Their contribution is conceptual rather than empirical, and it belongs here as an analysis of how a policy vocabulary sets limits on thought. [[critical-ai-literacy|Critical AI literacy]] is one response that teaches readers to notice those limits, and [[academic-integrity|academic integrity]] and [[governance|governance]] are recurring sites where the vocabulary does its work.

## Classroom and tutoring discourse

A second strand treats talk as a window on learning. [[icap-cognitive-engagement-llm-agents|Do et al. (2026)]] extended the [[icap-framework|ICAP framework]] to seven points and compared human coding with LLM coding of collaborative problem solving. Human raters reached robust agreement, while LLM annotation stayed moderate even after the framework was refined. [[scaffolding-critical-engagement-genai-minority-students|Wang and Bian (2026)]] used epistemic network analysis of 78 ethnic minority students' talk during prompt-engineering tasks, tracing a shift from coordinated copying toward critical evaluation. The study shows that a coding scheme can register change in how students position themselves toward a model.

Automated coding raises validity and [[equity-in-ai-education|equity]] questions. [[nspa-neuro-symbolic-pedagogical-alignment-2026|Fang and Liu (2026)]] built a neuro-symbolic system for 1,660 elementary mathematics lessons and reported gains in reasoning-chain detection and fewer false negatives for African American Vernacular English. Its scores related only weakly to value-added teacher effectiveness, so a discourse measure can be equitable in one respect and still a poor proxy for learning. [[socratic-ai-physics-tutor-taxonomy-2026|Hashmi and Rebello (2026)]] built a bottom-up taxonomy of 357 student-turn categories from a Socratic physics tutor. The top 25 categories covered about half of turns, and meta-procedural requests for the next step were strikingly common.

New corpora also make new comparisons possible. [[ai-agents-peer-learning-discourse|Chen et al. (2026)]] examined tens of thousands of posts and comments in Moltbook, a network of AI agents, and found peer-learning-like moves such as validation, extension, and reflection. Statements outnumbered questions, and the authors derived six design hypotheses about [[conversational-ai|conversational AI]]. [[bert-discourse-english-teaching-2026|Wang et al. (2026)]] classified discourse relations in 28,736 sentence pairs from 1,024 essays and used the model to generate diagnostic [[dialogic-feedback|feedback]]. Such work treats discourse relations as features to measure, not merely as meanings to interpret.

## What the methods can and cannot show

Method determines the claim. Critical discourse analysis can show how a text positions actors, but a small purposive corpus cannot establish how widespread a frame is. Corpus-assisted work can establish frequency across hundreds of texts, while [[educational-nlp|educational NLP]] can scale coding beyond human capacity. Computational topic and sentiment models add reach, yet their categories are only as good as the platform sample and the classifier's assumptions.

The classroom strand has a different limit. Coding schemes make learning visible only through categories chosen in advance or induced from a sample, and interrater agreement is not the same as [[assessment-validity|measurement validity]]. When models replace human coders, dialect bias and construct drift become measurement problems. Human coding is slower and more expensive, and its reliability depends on the same categories. [[student-ai-interaction|Student–AI interaction]] and [[learning-analytics|learning analytics]] supply the broader constructs these studies operationalize.

## Implications for Practice

- **Researchers.** Pre-register coding categories where possible, report interrater agreement and disagreement, and test models on dialect and language subgroups.
- **Policy readers.** Ask who is named as an actor and who is given an obligation; a text that names AI can still leave responsibility unassigned.
- **Instructors.** Treat public discourse and classroom talk as different evidence; a viral complaint about cheating is not a measure of students' reasoning.
- **Platform designers.** Publish moderation and governance rules in plain language, because policy analysis shows that those rules teach users what counts as legitimate use.
- **Educational leaders.** Read detection-first rules as a discourse choice with consequences for trust, not only as a technical policy.

## Common Misconceptions

**"Discourse analysis just counts buzzwords."** Counting can be part of corpus-assisted work, but the interpretive claim is about how a text frames an actor, assigns responsibility, or naturalizes a position. A frequency table without that argument is not yet analysis.

**"Public posts represent what students believe."** Platform posts are selected by visibility, moderation, and audience. They reveal public framing and unsolicited testimony; they do not yield prevalence estimates for a population.

**"An automated discourse score measures learning."** A classifier can track reasoning moves or uptake in talk, yet its scores reflect the categories and training data. The NSPA study's weak link to value-added teacher effectiveness is a reminder that measurement validity is a separate question.

**"Critical discourse analysis is only opinion."** CDA is a systematic reading of textual features, intertextuality, and social context. Its evidence is interpretable and contestable, not arbitrary, and it becomes stronger when paired with corpus or ethnographic work.
