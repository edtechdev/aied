---
title: "Perceptions of Teacher- Versus AI-Generated Feedback: Experimental Findings on the (Implicit) Bias of Teachers Against AI"
created: "2026-09-18T14:20:00-04:00"
updated: "2026-12-15T17:21:00-05:00"
type: article
foundations: [teacher-role]
assessment: [feedback, ai-feedback-quality, formative-assessment]
ethics: [trust, bias-mitigation, ai-use-disclosure]
pedagogy: [self-regulated-learning]
methods: [quantitative-research]
research_method: [experiment, survey]
level: [higher ed, secondary]
audience: [researchers, faculty developers, instructors, learners]
page_kind: [evaluation]
sources: ['raw/papers/perceptions-teacher-vs-ai-feedback-bias-2026.md']
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Mertens, Jansen, Steinbach, Fleckenstein, and Meyer (2026) ask whether teachers' lower ratings of [[ai-feedback-quality|AI feedback]] reflect the quality of the [[feedback|feedback]] or only its label. They isolate the provider effect by holding content constant: a sample of English-speaking teachers recruited through Prolific read three argumentative student essays of low, medium, and high quality, each accompanied by two feedback messages that were both generated with GPT-4-turbo and then randomly labeled as [[teacher-role|teacher]]-generated or ChatGPT-generated. Perceptions were rated on message credibility, usefulness, and fairness, alongside provider-directed items on trustworthiness, effort, benevolence, and willingness to rely, plus a forced-choice preference after each essay. A mixed design additionally randomized whether participants first received a written explanation of how ChatGPT works. Teachers rated identical feedback more positively under the teacher label: it was more credible, more useful, and fairer, and 73% preferred the teacher-labeled message. The explanation intervention changed nothing. The authors read the pattern as ingroup favouritism under social identity theory, an implicit bias that survives when feedback quality is controlled.

## Key Findings

1. **The design holds content constant and varies only the label.** Every message was produced with GPT-4-turbo; the manipulation was the attribution shown to the participant. Each teacher saw three student texts, each paired with two feedback messages, one labeled "teacher-generated" and one labeled "ChatGPT-generated", with feedback–label pairings, presentation order, and text order fully randomized. The study used a mixed factorial design: provider label was within-subjects, and a between-subjects factor randomly gave half the sample an explanation of ChatGPT's functionality.
2. **401 in-service teachers completed the study.** Recruitment via Prolific Academic drew more participants; after exclusions for timing out, failing attention checks, and not actively teaching, the final sample was mostly female and predominantly teaching in the United Kingdom, including [[k-12]] students. The experiment ran from February to May 2024.
3. **Identical feedback was rated less credible, less useful and less fair under the AI label.** Teacher-labeled versus AI-labeled means were higher on message credibility, [[technology-acceptance-model|perceived usefulness]], and perceived fairness, and every difference was statistically significant.
4. **Effects survived every covariate in the models.** The main effect held after controlling for age, gender, perceived LLM expertise, teaching level, subject taught, country of residence, and frequency of LLM usage, and the models left most of the variance to the crossed random effects of participant, student text, and feedback message.
5. **Provider-directed items showed the largest gaps.** When the item stem referred explicitly to the provider, teacher-labeled feedback was rated more trustworthy, judged to have taken more effort, and judged more likely to be relied on, with a small benevolence advantage; all differences were statistically significant.
6. **Preference split roughly three to one.** Asked which message they would prefer to pass on to a student, nearly three-quarters chose the teacher-labeled feedback and the rest the ChatGPT-labeled feedback, consistently across all three texts.
7. **The label effect appears on individual messages, not just at the average.** Bonferroni-adjusted tests comparing the same message under two labels returned small-to-medium effects in favor of the teacher label; for usefulness on one message the teacher-labeled mean was higher than the AI-labeled mean.
8. **The transparency intervention did not work.** Providing written information about what ChatGPT is, how it produces output, and what users should keep in mind produced no interaction with the provider label on any outcome, and preference was statistically indistinguishable between the explanation group and the no-explanation group. A manipulation check confirmed the groups did read the material differently, with the explanation group spending longer on the instruction page.
9. **The sample was familiar with AI, and the mechanism remains open.** Many participants had used ChatGPT for classroom preparation, some in class, and some had discussed AI use with colleagues; self-rated knowledge of LLM processes and benefits was middling on a five-point scale, while a minority used LLM applications several times a week or more and a few knew none. The authors frame social identity ingroup favouritism as one plausible mechanism but did not measure ingroup identification, so professional threat, pre-existing AI attitudes, competence attributions, and heuristic processing of a salient label remain live alternatives.

## The design: identical feedback, randomized labels

The problem the study targets is a confound: earlier work compared different messages, so a lower rating for AI feedback could mean the AI wrote worse feedback rather than that teachers distrusted [[generative-ai|generative AI]]. Mertens and colleagues removed that ambiguity by generating the feedback themselves. Three argumentative essays from a previous project, written by 16-year-old English-as-a-foreign-language learners responding to a TOEFL iBT prompt about television advertising aimed at children, spanned low, medium and high [[writing-education|writing quality]]. For each, two feedback messages were generated with GPT-4-turbo, both prompted in line with principles of effective feedback, and shown under a teacher label with a symbolic pen cue or a ChatGPT label with the logo.

Participants rated each message immediately: message credibility on a five-point scale with clarity and engagement subscales, perceived usefulness and fairness on seven-point scales adapted from the Feedback Perception Questionnaire. A second block named the provider in the stem, covering competence and trustworthiness, benevolence, perceived effort and willingness to rely, and a forced-choice item asked which message the teacher would prefer to give a student. These are explicit self-report [[evaluative-judgment|judgments]]; the bias is called implicit because it operates through a label the participant may not consciously weigh. The extra-information condition, built on the explanation-for-trust approach, gave balanced detail on the model's capabilities and limitations.

## Results: what changed when only the label changed

Across all three texts and both messages the direction was the same: the same sentence-level feedback was less credible, less useful and less fair when attributed to ChatGPT, with small-to-medium effect sizes and fairness and usefulness gaps larger than the credibility gap. The provider-directed items moved further, especially perceived effort and willingness to rely, so teachers were judging not only the message but who stood behind it. How [[feedback|feedback]] is perceived is an input to whether it is acted on at all, which makes a label-driven dip practically consequential rather than merely attitudinal.

Only teachers were sampled, so the study speaks to one rater group. Learner-side evidence is comparably mixed: student and pre-service teacher samples have judged human feedback more useful than AI feedback, while other studies report openness to AI feedback. Crucially, the earlier rater studies confounded source with content; the contribution here is showing that even with quality fixed the human label wins. The framing of [[trust|trust]] in [[human-ai-collaboration|human–AI collaboration]] means this cannot be read as teachers detecting that AI feedback was inferior, because it was not: it was the same text.

## Source aversion or accuracy judgment?

The theoretical account is social identity theory: teachers belong to a professional ingroup sharing norms and expertise about [[assessment|assessment]], while an AI system is an outgroup entity, so knowing a message came from an ingroup member acts as a heuristic cue that raises acceptance. On this reading the preference is ingroup favouritism, not a considered verdict on quality.

Three rival explanations stay on the table. Intergroup threat theory predicts AI may trigger realistic and symbolic threat to a [[learner-identity|professional identity]] in which feedback is a core duty, so teachers might devalue feedback they privately judge as good. Competence attribution assumes a [[llm|language model]] cannot yet write feedback on a par with an expert, so teachers lean on that assumption instead of the text. Heuristic processing of a salient label is possible because the [[research-methods-aied|study design]] makes the label the only thing that differs, and delayed-disclosure studies show trust dropping when people learn material they thought human came from AI. Because ingroup identification was never measured, none of these mechanisms is tested, and the paper says it cannot yet say which drives the effect — which matters, because transparency-based remedies assume a trust deficit while identity- or threat-based remedies would need framing and contact instead.

## What it implies for AI feedback credibility

The practical reading is uncomfortable for rollouts that assume acceptance follows quality. If a school buys an [[ai-feedback-quality|AI feedback]] tool whose output is genuinely good, adoption can still stall because the same output is discounted at the point of use. The authors recommend reflection on implicit assumptions about AI, structured experimentation, gradual implementation and involvement in developing and evaluating the tools — approaches to [[bias-mitigation|bias mitigation]] that treat the barrier as psychological rather than technical.

They are careful about what not to conclude. A degree of skepticism is constructive: caution prompts teachers to review, adapt and contextualize machine output with their students in mind, the professional judgment that keeps AI use educationally meaningful. The finding also concerns a disclosed label; in real classrooms the source is often blurred, an AI draft edited and sent by a teacher, and the authors expect content to weigh more than provenance there. Their design deliberately made the label salient, maximizing the very cue under study.

## What this means for practice

- **Instructors.** Review and adapt AI feedback before it reaches students instead of delivering it automatically: identical GPT-4-turbo messages were rated less credible (4.02 versus 3.82), less useful (5.99 versus 5.55) and less fair (5.98 versus 5.51) once the label named ChatGPT.
- **Instructors.** Disclose how an AI draft was used and what you changed in it, because 73% of teachers preferred to pass on the teacher-labeled message and the largest gaps appeared on provider-directed items such as perceived effort (5.62 versus 4.32) and willingness to rely.
- **Teacher educators.** Run structured, hands-on experimentation with these tools and surface teachers' implicit assumptions about AI, since the paper reads the effect as ingroup favoritism or heuristic processing rather than a considered verdict on feedback quality.
- **Administrators.** Frame AI as a collaborator inside the teaching team rather than a separate entity when introducing feedback tools, and design the rollout around teacher review rather than automatic delivery — a degree of skepticism is the professional judgment that keeps AI use educationally meaningful.
- **Researchers.** Replicate the identical-feedback, randomized-label design with a measure of teachers' identification with the teaching ingroup, because no mechanism — identity, threat, competence attribution or heuristic processing — is tested by the present data.

## Limitations

The sample is convenience-recruited through Prolific from English-speaking teachers, over half in the United Kingdom, so it is not representative, and the authors consider the findings time-sensitive, captured in [[generative-ai|generative AI]]'s early adoption phase in 2024 when attitudes and norms were still forming. K-12 teachers showed a slightly stronger teacher-label preference, noted but not interpreted, since no hypothesis covered it. The task is artificial: participants rated isolated messages for essays they had no relationship with, on a website, under explicit labels — not how attribution works in a classroom. All outcomes are self-reported, so [[self-report-measures|self-report measures]] may overstate deliberation and cannot show whether the discount would change what teachers actually pass on; usefulness ratings need not translate into use. The outcome set, [[feedback-literacy|credibility, usefulness and fairness]], is one operationalization of feedback perception and excludes affective dimensions. The paper is a preprint under review, so the reported estimates may change, and the mechanism — identity, threat, competence attribution or heuristic processing — is untested by these data.

## Citation

Mertens, U., Jansen, T., Steinbach, M., Fleckenstein, J., & Meyer, J. (2026). [*Perceptions of Teacher- Versus AI-Generated Feedback: Experimental Findings on the (Implicit) Bias of Teachers Against AI*](https://osf.io/preprints/psyarxiv/s25rn_v1). Preprint, under review.
