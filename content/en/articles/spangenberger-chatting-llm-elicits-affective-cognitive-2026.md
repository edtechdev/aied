---
title: "Chatting with an LLM-based AI elicits affective and cognitive processes in education for sustainable development"
created: "2026-12-21T17:16:16-05:00"
updated: "2026-12-21T17:16:16-05:00"
published: "2026-02-21"
type: article
authors: ["Pia Spangenberger", "Georg Felix Reuth", "Jule M. Krüger", "Lena Baumann", "Steve Nebel"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-39317-6"
source_url: "https://doi.org/10.1038/s41598-026-39317-6"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [science education]
level: [higher ed]
audience: [instructors, researchers, educational technology developers]
foundations: [theories-and-frameworks]
pedagogy: [empathy, reflection]
technology: [generative-ai, prompt-engineering]
assessment: [learning-gains]
ethics: [pedagogical-safety]
sources: ["raw/papers/spangenberger-chatting-llm-elicits-affective-cognitive-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-avatars-and-synthetic-instructors, cognitive-load-theory, empathy, generative-ai, guardrails, learning-gains, llm-training-and-fine-tuning, pedagogical-safety, prompt-engineering, quantitative-research, reflection, theories-and-frameworks]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Spangenberger et al. (2026) examine whether the emotional tone of a [[generative-ai|generative AI]] chatbot, set through [[prompt-engineering|system prompts]], can elicit [[empathy]], compassion, and distress together with cognitive engagement in education for sustainable development. Their pre-registered [[quantitative-research|experiment]] assigned 122 teacher-education students to an empathic tree persona, a compassionate tree persona, or a text with the same content. The empathic persona produced the strongest affective response, with higher state empathy, compassion, and distress than the compassionate persona, and it also raised perspective-taking. Chatting with either persona raised empathy more than reading did, while all groups gained [[learning-gains|knowledge]] equally and differences in [[reflection]] appeared only after outliers were excluded. The authors draw on [[theories-and-frameworks|theories of learning with digital media]] that treat social cues and affect as routes into cognitive processing. They conclude that persona prompts can steer emotion within a brief conversation, but that intense emotional tone can distract learners and create [[pedagogical-safety|pedagogical safety]] risks. Limits: one short session, one model, one topic, a small voluntary sample, and outlier-driven results for nature connectedness.

## Key Findings
1. Chatting with an LLM-based tree persona raised state empathy more than reading the same content as text.
2. The empathic persona elicited stronger empathy, compassion, and distress than the compassionate persona.
3. The empathic persona also produced higher perspective-taking than the compassionate persona.
4. Knowledge gain was similar after chatting and after reading.
5. Participants who chatted showed more critical reflection than readers once outliers were removed.
6. Nature connectedness increased over time, with a non-significant trend toward a larger increase after chatting.
7. Some learners felt emotionally burdened, and one chatbot refused the tree role as unethical.

## How the personas were built
Both chatbots ran on Gemma2 9B, served locally through Ollama and Gradio. The authors preferred system-prompt manipulation over [[llm-training-and-fine-tuning|fine-tuning]] because prompts could be revised during testing without new training data. The prompts followed Yaden et al., who found that people higher in empathy used more self-focused words and language tied to negative affect, while people higher in compassion used words tied to positive emotion, social connection, and optimism. Each prompt supplied a role, context on selective logging in the Amazon rainforest, and example openings, then repeated trait words. Settings kept the persona stable: temperature at 0.2, the context window raised by 50%, and a repetition penalty of 1.3. The result was an [[ai-avatars-and-synthetic-instructors|AI character]] asked to speak for a tree.

## What the experiment found
State empathy differed across conditions in an ANCOVA controlling for trait empathy, F(2,118) = 5.63, p =.005, ηp2 = 0.087, and chatting exceeded reading (p = .007). The empathic persona produced more distress than both the compassionate persona (p <.001) and the control group (p = .029), and higher compassion once an outlier was removed (p =.021). Perspective-taking also differed, F(2,119) = 5.67, p =.004, ηp2 = 0.087, with the empathic AI above the compassionate AI (p = .007). Knowledge rose from pre-test to post-test in every group (p < .001, ηp2 = 0.699) with no group difference, so chatting neither helped nor hurt [[learning-gains|knowledge]] relative to text. Critical reflection was coded in 23% of 122 participants (n = 28); after 13 outliers were excluded the chatbot groups exceeded the text group, χ²(2, N = 109) = 8.91, p = .012, ε² = 0.0825. Nature connectedness rose over time, F(1,119) = 10.36, p = .002, ηp2 = 0.028, with only a trend for chatbots over text (p = .057); change correlated with compassion, perspective-taking, and reflection.

## Why intensity won, and where control failed
The difference seems tied to how each prompt framed suffering. The empathic tree described loss, pain, and hopelessness in a dramatic tone; the compassionate tree answered in a solution-oriented, optimistic tone that may have trivialized the situation. An expression of pain invites a matching empathic and distressed response, so the condition built to produce empathy also produced the most compassion and perspective-taking. The paper connects this to [[cognitive-load-theory]]: stress depletes working memory, so distress might be expected to undercut learning, yet knowledge gain held in every condition. Participants felt the burden: 52.43% of the 82 who chatted reflected on their emotions about the AI, and some said the tree's pain overshadowed the content. Two reported inappropriate content, and one chatbot refused the role as unethical. The authors concede that control over generated statements is hard, which touches [[guardrails]] and learner well-being.

## What this means for practice

- **Instructional designers.** Treat persona prompts as an emotional design choice: the empathic version lifted emotion and perspective-taking but also distressed some learners, so tone should be tested with students before classroom use.
- **Instructors.** Brief learners that a role-play chatbot may express strong feelings, watch for emotional overload, and do not assume a chat will teach more than a well-written text.
- **Educational technology developers.** Build in monitoring for refusals, off-topic emotional content, and unexpected formatting, and keep settings such as temperature low when a specific persona is required, so [[educational-technology-developers|teams building educational tools]] can audit persona drift.
- **Researchers.** Compare prompt variants on separate affect and cognition measures, test longer and repeated exposure, and report outliers alongside main results.

## Limitations

- The intervention was a single chat of 5 to 10 minutes on one artificial topic, a tree facing selective logging in the Amazon rainforest, with one model, so effects may not generalize.
- The sample was 122 master's students in teacher education at one German [[higher-ed|university]], mostly female and participating voluntarily without reward.
- Several outcomes were not normally distributed; excluding 13 outliers changed the significance of group differences for reflection and nature connectedness.
- Coding reliability was modest, with Cohen's Kappa of 0.444 for knowledge and 0.341 for reflection, and the scheme may have been too advanced for student raters.
- The study measured state empathy, compassion, and distress but not positive emotions such as joy or interest, so the comparison of prompt tones is incomplete.

## Citation

Spangenberger, P., Reuth, G. F., Krüger, J. M., Baumann, L., & Nebel, S. (2026). [Chatting with an LLM-based AI elicits affective and cognitive processes in education for sustainable development](https://doi.org/10.1038/s41598-026-39317-6). Scientific Reports, 16(1), 7470.
