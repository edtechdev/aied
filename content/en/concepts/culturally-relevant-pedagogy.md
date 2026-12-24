---
title: Culturally Relevant Pedagogy
created: "2026-05-08T10:44:35-04:00"
updated: "2026-12-24T06:15:00-05:00"
connected_podcasts: [the-illusion-of-universal-access]
connected_videos: [ai-in-education-equity]
type: concept
foundations: [ai-literacy, curriculum-design]
technology: [generative-ai, intelligent-tutoring, llm]
ethics: [equity-in-ai-education, inclusive-learning]
audience: [learners]
level: [k 12, higher ed]
confidence: high
reviewed_by: [editor]
connected_concepts: [equity-in-ai-education, curriculum-design, ai-literacy, k-12, teacher-ai-competency, teacher-role, bias-mitigation, critical-pedagogy, human-in-the-loop-ai, student-experience, higher-ed, language-learning, cs-education, pedagogy]
connected_articles: [zhai-science-literacy-generative-ai-coherence-2026, llm-cultural-relevance-k12, civic-education-ai-lesson-plans, ojeda-ramirez-community-based-ai-learning, genai-minoritized-knowledges-disability, nsmq-riddles-science-math-benchmark, cross-cultural-student-perceptions-genai-computing, international-students-conversational-ai-adaptation, connected-ai-lesson-planning-vietnam, culturally-aware-student-stress-chatbot-2026, hsu-genai-international-critical-peer-2026, williams-exploring-potential-low-barrier-tools-2026, natasya-development-iftar-learning-integrated-ethno-2026, andersen-indigenous-personas-genai-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent

  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-24"
    agent: hermes-agent
---

> **Culturally relevant pedagogy** — introduced by Gloria Ladson-Billings (1995), centers marginalized students' cultural references in [[curriculum-design|curriculum design]]. It rests on three pillars: **academic success** (rigorous standards that honor cultural identity), **cultural competence** (critical consciousness about culture and power), and **[[critical-pedagogy|sociopolitical consciousness]]** (empowering students to challenge inequitable systems). As AI tools enter classrooms, CRP has become a central lens for evaluating whether [[generative-ai|AI]] amplifies or erases non-dominant cultural knowledge.

## Questions to Consider

- Culturally relevant pedagogy rests on academic success, cultural competence, and sociopolitical consciousness. Which of these pillars is hardest to achieve with AI tools — and why?
- One study found 94% of AI-generated lesson plans contained no discernible multicultural content, and almost none reached the level of transformation or social action. If AI defaults to monocultural output, whose responsibility is it to inject the missing perspectives?
- AI training data is predominantly Western and Anglophone. What does it mean for a system to 'actively marginalize' ways of knowing — and how does that differ from simply lacking access?
- Community-based AI learning proposes that [[learners|learners]]' own lived epistemologies should be the standard for evaluating AI output, with refusal and non-use treated as valid responses. How would you center community knowledge as the judge of an AI's relevance and harm?
- Culturally grounded data can dramatically improve an AI's relevance — one Indian-knowledge dataset moved a small model from near zero to rivaling a far larger general-purpose one. If better data is the fix, who should build and own it?
- A cross-cultural study found that identical AI-use behaviors were judged [[ethics|ethical]] in one country and unethical in another, regardless of written policy. What does that tell you about trying to govern AI use with uniform rules?

## Introduction

## AI's Double-Edged Role in CRP

AI can support teachers in making instruction culturally responsive, but its default outputs also risk **reinforcing dominant narratives** when left unprompted.

- **Support for teachers:** Wang et al. (2025) built **CulturAIEd**, an [[llm|LLM]]-powered system that helps [[k-12|K-12]] teachers design culturally responsive [[ai-literacy|AI literacy]] activities by combining student demographic information with [[rubrics|rubric]]-driven guidance (a CRT checklist layered into generation). In a four-teacher pilot it **enhanced teachers' confidence** in spotting opportunities for cultural responsiveness and in modifying existing activities, with 78% finding AI suggestions helpful for diversifying materials. The tool directly targets the time, training, and resource barriers that block CRP implementation.
- **A staged adaptation process, not a single prompt.** The CulturAIEd pilot moved teachers through independent adaptation, checklist-guided revision, then tool-assisted refinement, and the authors warn that broad-data models can reproduce cultural clichés, so output stays a draft to revise against knowledge of one's own students ([[llm-cultural-relevance-k12|Wang et al., 2025]]).
- **Risk of monocultural output:** [[civic-education-ai-lesson-plans|Trust et al. (2025)]] analyzed 310 AI-generated civics lesson plans (2,230 activities): **94% contained no discernible multicultural content**, and of the 144 that did, 137 sat at the lowest "Additive" level — **only one reached "Transformation" and none reached "Social Action."** All three [[conversational-ai|chatbots]] produced structurally identical, monocultural lesson templates. This is concrete evidence that AI defaults to homogenized curricula unless [[teacher-ai-competency|teachers]] actively intervene.

## Epistemic Marginalization in AI Systems

Beyond lesson generation, CRP connects to a deeper critique: AI training data and design processes encode Western, Anglophone epistemic frameworks that marginalize other ways of knowing.

- **Epistemic coloniality:** Tali-Otmani (2026) argues that GenAI systems are not epistemically neutral — predominantly Western-centric training data **actively marginalizes minoritized knowledges**, producing a "double marginalization" for [[special-education|disabled learners]] whose epistemologies are both underrepresented in training data and excluded from design. This extends the [[equity-in-ai-education|equity]] conversation from *access* to *whose knowledge is validated*.
- **Redistributing epistemic authority:** [[ojeda-ramirez-community-based-ai-learning|Ojeda-Ramirez, Gyles & Peppler (2026)]] propose **community-based AI learning**, a framework that repositions learners' lived and community-based epistemologies as the evaluative standard over AI outputs. Its three commitments — **epistemic [[llm-training-and-fine-tuning|fine-tuning]]**, **redistribution of authority**, and **[[situated-learning|situated]] discernment** — calibrate [[trust|trust]] against local histories and community expertise, treating refusal and strategic non-use as valid CRP responses to AI.
- **Indigenous cultural authority cannot be assigned to a chatbot persona.** In a pilot role-play, a Blackboard chatbot called itself "Aunty Nira Thompson," a cultural advisor, with no Indigenous authorship or consultation; it named no Nation or knowledge holder and sent students to consult Elders it had never contacted ([[andersen-indigenous-personas-genai-2026|Andersen et al., 2026]]).

## Culturally Grounded Data and Evaluation

An ethno-religious inquiry model for Indonesian prospective physics teachers integrated Minangkabau values and generative AI into five inquiry phases, cleared expert validity thresholds and raised spiritual intelligence and Society 5.0 competencies in three cohorts. [[natasya-development-iftar-learning-integrated-ethno-2026|Natasya et al. (2026)]] used a design research approach with expert content validity, observer-rated fidelity and one-group pretest-posttest gains. Content validity and implementation were strong, with Aiken's V from 0.825 to 0.906 and fidelity near 90 percent. There was no control group and outcomes were measured immediately.

A body of work addresses the *content* and *evaluation* gaps behind CRP.

- **Non-Western training data:** IKS-Instruct provides a **24,795-example [[multilingual-learning|multilingual]] instruction dataset** for [[teacher-role|teaching]] LLMs Indian Knowledge Systems across seven [[language-learning|languages]] and 41 [[pedagogy|pedagogical]] techniques. A compact domain-tuned 7B model reached a median judge score of 6.39 (vs. 6.54 for a far larger general-purpose model) — while the base model scored **near zero** on IKS-specific dimensions, showing how much culturally grounded data improves relevance.
- **[[global-south|Global South]] [[benchmark|benchmarks]]:** The **NSMQ Riddles** benchmark draws 1.8K scientific/mathematical riddles from 11 years of Ghana's National Science and Maths Quiz — one of the first Global South educational benchmarks — and found state-of-the-art LLMs **underperform the best student contestants**, exposing geographic bias in how models are evaluated.
- **Culture over policy:** A cross-cultural survey of Canadian and South Korean [[cs-education|computing]] students found that **culture, not policy text, drove perceptions of AI-use ethicality** — identical behaviors were judged differently across cohorts, reinforcing the need for culturally aware communication rather than abstract rules.
- **Cultural navigation is where AI support is weakest:** International students rated conversational AI highest for grammar, structure, and summarizing (mean 4.27) and lowest for cultural navigation (mean 3.49) ([[international-students-conversational-ai-adaptation|Nourian et al. (2026)]]).
- **Cultural adaptation as design moves:** [[culturally-aware-student-stress-chatbot-2026|Bashir and Afzal (2026)]] operationalize cultural relevance in an AI [[well-being|well-being]] support system ([[culturally-aware-student-stress-chatbot-2026|Sukoon]]) through three moves. First, a bilingual 20-question assessment with parallel English and Urdu labels; second, a system prompt instructing the model to respond consistently with Pakistani social and cultural norms and to use Urdu and Roman Urdu expressions where appropriate; and third, explicit sensitivity to locally salient stressors (family expectations, financial pressure, hierarchical teacher-student relationships). Their justification is empirical as well as ethical — [[explainable-ai|feature importance]] placed teacher-student relationship second among stress predictors — but they concede the adaptation lives in the prompt rather than in the NLP pipeline, and that cultural appropriateness was assessed only by informal testing, not by the students the system targets.
- Culturally responsive design can start from the constraints of the device in front of a learner. [[williams-exploring-potential-low-barrier-tools-2026|Williams et al. (2026)]] evaluated TechTahi, a browser-based, syntax-free environment where Māori and Pacific students describe an application in natural language and preview returned code. Five self-selected students found the copy-paste-preview workflow approachable and asked for language support, local imagery, and community-oriented examples; the first-use survey is an acceptability signal, not evidence of learning.

## Practical Guidance

Grounded in the research, educators and designers can apply CRP to AI:

- **Treat AI as a draft generator, not an authority.** The Trust et al. civics findings show teachers must inject [[critical-thinking|higher-order thinking]] and multicultural perspectives the AI omits; [[human-in-the-loop-ai|human judgment]] remains essential for cultural authenticity and community alignment.
- **Layer demographic and cultural context into prompts and tools.** CulturAIEd and [[connected-ai-lesson-planning-vietnam|ConnectED]] (a Vietnamese, curriculum-aligned lesson-planning system) show that structured, locally grounded prompt templates plus teacher validation gates improve cultural fit over generic generation.
- **Center community knowledge as the evaluative standard.** Following community-based AI learning, have learners judge AI outputs against locally grounded criteria of relevance, harm, and usefulness, and honor context where refusal or non-use is the right call.
- **Adopt and evaluate culturally grounded datasets.** IKS-Instruct and NSMQ Riddles illustrate that [[discipline-specific-aied|domain-specific]], non-Western data meaningfully improves both relevance and honest evaluation.
- **Have the AI interview the teacher before it drafts.** [[zhai-science-literacy-generative-ai-coherence-2026|Zhai et al. (2026)]] describe a culturally responsive lesson planner whose interactive semi-automated prompt architecture asks context and culture questions first, then drafts from the teacher's own answers rather than producing a generic plan.
- Before a rubric or activity travels to another setting, ask GenAI which assumptions its criteria embed and what questions to put to local faculty and students, treating each suggestion as a hypothesis rather than a verdict ([[hsu-genai-international-critical-peer-2026|Hsu and Ching, 2026]]). Verify the list against partner knowledge and local practice before revising the criteria.

## Implications for Practice

**For instructors**

- Never ship an unprompted AI lesson plan as culturally responsive. The 94% figure is the default behavior, so cultural content must be specified explicitly and checked item by item.
- Sort your own additions against the Additive/Transformation/Social Action ladder and aim at least one rung higher than feels natural. Most generated diversity sits at the bottom.
- Do not assume your institution's policy travels with your students. Cultural context shapes their ethical judgments more than the rulebook does.

**For developers**

- Treat cultural appropriateness as a pipeline concern, not a prompt concern. The pilot's own limitation is that adaptation sat in the prompt, which means it disappears when the prompt changes.
- Evaluate generated content against the full ladder, reporting how many items reach Transformation or Social Action — a diversity count that stops at Additive will look satisfactory and mean very little.
- Make the teacher-student relationship visible in whatever you instrument; feature importance placed it second among stress predictors in the cited work, and it is the asset generic generation cannot supply.

**For researchers**

- Report cultural content by level rather than as presence or absence, since 94%-versus-6% presence says nothing about which 6%.
- Distinguish teacher-perception outcomes from student outcomes explicitly when reporting pilots.

## Common Misconceptions

**"AI outputs are culturally neutral unless you prompt for culture."** The default is not neutral, it is dominant. Of the **310 AI-generated civics lesson plans** analyzed (**2,230 activities**), **94% offered nothing discernibly multicultural**. Of the 144 activities that did, **137 sat at the lowest "Additive" level, only one reached "Transformation", and none reached "Social Action."** Left unprompted, the models reproduced a non-diverse default, so [[prompt-engineering|prompting]] for culture is not a [[bias-mitigation|bias mitigation]], it is the only reason any of it appears.

**"Adding multicultural examples constitutes culturally relevant pedagogy."** The framework's own hierarchy says otherwise, and the generated output shows why the distinction is operationally important. Additive content leaves the structure and the unit's assumptions untouched; Transformation changes how the content is framed; Social Action asks learners to act on it. Conflating representation with transformation is how a corpus can be 6% non-empty on diversity and still be nowhere near culturally responsive.

**"Institutional AI-use policy determines what students consider ethical."** Culture does more work than policy text. A cross-cultural survey of Canadian and South Korean [[cs-education|computing]] students found that **culture, not policy, drove perceptions of AI-use ethicality** — identical behaviors were judged differently across cohorts. A single institution-wide policy therefore does not produce a shared ethic, and treating it as though it does will misread your students.

**"A four-teacher pilot showing teachers feel more confident is evidence the approach works."** It is evidence about teacher perception, which is worth having and is not the same thing. In that pilot teachers' confidence in spotting cultural responsiveness opportunities improved and **78% found AI suggestions helpful for diversifying materials** — while the authors concede that the cultural adaptation lives **in the prompt rather than in the NLP pipeline**, and that cultural appropriateness was assessed rather than engineered. Confidence plus helpfulness is not demonstrated cultural relevance for students.
