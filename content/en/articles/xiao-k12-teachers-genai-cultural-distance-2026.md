---
title: "How K-12 Teachers Adapt Generative AI to Local Classroom Demands: Cultural Distance Between GenAI Defaults and Everyday Teaching Practices"
created: "2026-12-13T08:54:10-05:00"
updated: "2026-12-13T08:55:10-05:00"
type: article
foundations: [theory-development-aied, teacher-role]
pedagogy: [situated-learning, student-engagement]
technology: [generative-ai, llm, conversational-ai]
assessment: [automated-question-generation]
methods: [qualitative-research]
institutions: [educational-policy-ai]
ethics: [culturally-relevant-pedagogy, multilingual-learning, global-south, equity-in-ai-education, guardrails]
discipline: [teacher education]
level: [k 12]
audience: [instructors, researchers, policymakers, curriculum designers]
page_kind: [framework]
research_method: [interviews, thematic analysis]
evidence_context: educational
confidence: medium
source_depth: full text
sources: ['raw/papers/xiao-k12-teachers-genai-cultural-distance-2026.md']
source_url: "https://arxiv.org/abs/2509.10780"
doi: "10.48550/arXiv.2509.10780"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Xiao, Xiao and colleagues interviewed 30 K-12 teachers, ten each in South Africa, Taiwan and the United States, to ask how far [[generative-ai|generative AI]]'s default outputs sit from what their classrooms demand and what it costs them to close the gap. They name that gap **cultural distance** and place it on a spectrum defined by two things: the effort a teacher invests and whether the effort produces a usable output. Low distance needs minor edits, mid distance needs sustained prompting and revision, and high distance is structural — unsupported languages, undigitized knowledge, or policy filters that no teacher effort can close. Six recurring forms sit across those levels, and the same teacher can occupy different levels depending on the task. The paper is an arXiv preprint (v3, November 2026), accepted for publication in the *International Journal of Human–Computer Interaction*; it develops a concept rather than estimating how common each form is.

## Key Findings

1. **Distance is a spectrum, not a yes-or-no judgment about bias.** Three levels are separated by the kind of effort teachers reported and whether it ended in a usable output, and six recurring forms of [[culturally-relevant-pedagogy|culturally consequential]] mismatch sit within them.
2. **Routine communication and activity brainstorming sat closest to the model's defaults.** Ten teachers described parent and student messages that needed minor edits (L-1), and twenty of the thirty described engaging activities adopted almost directly (L-2), with outputs often exceeding expectations.
3. **Assessment generation cost real labor.** Ten teachers found questions pitched at the wrong difficulty or written in academic vocabulary, and fixed them by inserting level cues into prompts, pasting textbook content, hand-revising, or switching to education-specific tools (M-1).
4. **Culturally relevant activities required the teacher's own cultural knowledge.** Six teachers met vague or absent local references and compensated by reframing prompts or adding their own analogies, producing usable lessons only after considerable work (M-2).
5. **Unsupported languages produced failures no effort could repair.** Eight teachers, seven of them in South Africa, could not get usable Sepedi, Sesotho or Afrikaans output, and a Taiwanese teacher could not get two local Indigenous food traditions distinguished (H-1).
6. **Policy controls were rare in this sample but absolute.** Two teachers were blocked outright — one by a product's content policy on Taiwan-related queries, one by a district ban on AI use — with no explanation and no appeal route (H-2).
7. **The same teacher appears at several levels.** Distance is a property of a task, not of a tool or a culture, which is what lets the concept discriminate inside one teacher's practice where national-level accounts of bias cannot.

## How the concept and the sample were built

Cultural distance is defined as the gap between GenAI's default cultural repertoire and the situated demands of teachers' practice. Culture here is deliberately broad: national and regional traditions, but also curricular standards, pedagogical philosophies, the languages used in class, and the communicative norms of school–home interaction. The default repertoire is equally broad, covering not only representational patterns in training data but product policies and safety filters that decide which topics and languages are served at all. The authors borrow only the graded intuition of the older international-business construct of the same name, and make their version directional — it runs from a globally trained artifact toward a particular classroom, and becomes visible in the [[situated-learning|effort teachers expend]].

The concept was developed in three phases: a literature synthesis that found accounts clustered at macro critiques of structural bias and micro case studies; a working definition tested with a small number of practicing teachers before formal data collection; and empirical refinement through the interviews. The study is an exploratory, theory-building qualitative design with maximum-variation sampling across South Africa, Taiwan and the United States — chosen for differences in linguistic diversity, educational tradition, the volume of AI training data in local languages, and the presence of domestic AI industries. Each country contributed ten teachers who were frequent GenAI users with direct classroom responsibilities; the gender split was 7:3 female to male in every context, most worked in public schools, and ChatGPT was the dominant tool, with Meta AI common in South Africa through WhatsApp, MagicSchool in the United States and South Africa, and Doubao and ERNIE Bot appearing in Taiwan.

Interviews ran 60–90 minutes over Zoom, with USD 20 per hour in Amazon gift cards as compensation, and covered four topics: everyday use and its motivations, mismatches and the feelings they produced, the concrete adaptations teachers made, and local culture, language and policy. Analysis used reflexive thematic analysis with three coders and consultation with team members who had long teaching or research experience in each region. The boundary that mattered most was mid versus high: an account counted as high distance only when a teacher had tried more than one strategy and still had no usable output, or when the obstacle was a product policy or institutional rule that no prompt could address. Accounts of generic technical failure — hallucination unrelated to local context, latency, interface problems — were set aside as outside the concept.

## Where the distance is short, and where it is costly

The low-distance cases are not culture-free tasks; they are tasks whose norms the model has most densely absorbed. School–home communication rewards a register that general-purpose models produce fluently, and engagement conventions such as role-play, dramatization and vivid framing are well represented in the material these models are trained on. A Taiwanese special education teacher facing a blank page before telling a parent about a school transfer received step-by-step advice about walking the child around the new school first; a South African science teacher was handed a warm-up in which students push a tree to feel force without work; a U.S. civics teacher got skits with named libertarian, conservative and liberal characters. Ten teachers contributed L-1 accounts and twenty contributed L-2, with activity brainstorming the single most widespread form across all three contexts.

Mid distance is where [[prompt-engineering|prompting]] becomes a job. Assessment generation drew ten accounts: a U.S. high school teacher found outputs stuck at factual recall and too easy, a special education teacher got algebra for third graders, and several objected to the formal academic vocabulary. Teachers pushed back by inserting level cues such as "college-level," pasting exact textbook passages into the prompt, rewriting the items themselves while leaving formatting to the model, or moving to a tool already tuned to K-12 curricula. Culturally relevant activity design drew six accounts and required more: a South African teacher described an "element of vagueness" in cultural integration and reworked Shakespeare through local marriage practices; a Taiwanese teacher with a class one-third Indigenous said the model could not understand Indigenous culture that does not appear in its databases; a U.S. teacher found that images of children of color were simply unavailable. These gaps closed, but only through the teacher's own [[multilingual-learning|cultural knowledge]] and sustained revision.

## Where effort stops working

High distance is defined by the failure of adaptation, and its two sources are distinguishable in advance. The first is representational: languages and traditions too sparse in training data to be served. A South African English and Sepedi teacher tried ChatGPT in Sepedi and received Sesotho or garbled Sepedi, concluded the language was "totally off," and stopped trying; another watched Meta AI begin an Afrikaans answer and then retract it with a refusal. A Taiwanese kindergarten teacher preparing materials on local Indigenous food could not get the model to distinguish two closely related preparations, and the research team could find almost no documentation of either. Eight teachers contributed H-1 accounts, seven of them in South Africa and one in Taiwan. The design difference mattered for persistence: ChatGPT's flawed answers kept some teachers trying another turn, while Meta AI's immediate refusal ended local-language use altogether, and teachers reverted to English.

The second source is policy, and it runs in the opposite direction: not too little knowledge but too much openness. A Taiwanese teacher using mainland Chinese products found ERNIE Bot declining Taiwan-related queries that were purely educational, a constraint he attributed to where the product was built rather than to grammar or curriculum. A Texas humanities teacher's district banned both teacher AI use and teaching about AI, which he tied to local curriculum politics. Only two teachers contributed H-2 accounts, but the authors argue these blocks are cultural because they encode assumptions about what counts as appropriate classroom content, and because no amount of prompting moves them.

From these cases the paper draws four properties. Distance is task-specific, directional, enacted through labor, and structurally bounded — and the last one matters methodologically, because a task's likely distance can be estimated before the fact from markers such as a low-resource language, knowledge that is largely undigitized, or content subject to hard filters. That is the authors' answer to the obvious circularity of defining high distance as whatever effort fails to fix. The framework is offered for settings where a capable system meets locally situated demands, users have latitude to adapt outputs, and the question is fit and effort rather than adoption or attitude; the authors are explicit that it is not a bias measure, not an adoption theory, and not a substitute for the structural accounts of data and infrastructure on which it draws. Their claim about responsibility follows: where gaps are closable, alignment is partly a matter of teacher practice, and where they are structurally foreclosed, the obligation moves to the developers who set defaults and the policymakers who govern access.

## What this means for practice

- **Instructors.** Diagnose at the task level before blaming the tool. Keep a short list of the tasks you actually use GenAI for and mark each as minor-edit, sustained-revision, or not worth attempting, then spend your prompting effort only on the middle column.
- **Instructors.** Do not let a fluent answer stand in for local knowledge. When a topic depends on community practice, a language the model handles poorly, or a tradition you would normally check with elders or colleagues, treat the output as a draft to be verified rather than a source.
- **Teacher educators.** Teach the difference between gaps that close with better prompting and gaps that close only upstream. Teachers in this study spent real time re-prompting past missing languages; that effort belongs in professional development as a diagnostic skill, not as a persistence test.
- **Policymakers and procurement staff.** Require an explanation and an appeal route when an educational query is blocked, and audit tools across local languages, curriculum standards and policy-sensitive content before adoption instead of discovering the limits in classrooms.
- **Developers.** Make localization a persistent setting rather than a per-prompt improvisation: grade level, curriculum standard, language variety and community context should survive across sessions, and answers that depend on undigitized knowledge should be flagged as uncertain rather than generated confidently.

## Limitations

- The empirical base is 30 interviews, ten per context, chosen to contrast rather than to represent; the authors state it cannot capture variation within any one region, let alone K-12 education broadly.
- Inclusion criteria favored frequent GenAI users interested in cultural adaptation, which likely biases the sample toward teachers disposed to persist and therefore understates how often high distance is met.
- Only chat-based tools were studied, so API integrations, multimodal tools and AI embedded in learning management systems are outside the evidence.
- Data are self-reported retrospective interviews with no classroom observation or usage logs, so the accounts describe what teachers recall doing and feeling rather than measured behavior.
- The mid/high boundary was partly outcome-informed, sorted with hindsight about whether effort eventually succeeded; the authors propose prospective structural markers but did not code with them in advance.
- The evidence comes from the arXiv preprint (v3, 17 November 2026), accepted for publication in the *International Journal of Human–Computer Interaction*; the typeset version may differ, and the study was not designed as a region-by-region comparison.

## Citation

Xiao, Q., Xiao, R., Li, H. J., Moletsane, P. P., Hou, X., Stamper, J., & Shen, H. (2026). [*How K-12 Teachers Adapt Generative AI to Local Classroom Demands: Cultural Distance Between GenAI Defaults and Everyday Teaching Practices*](https://doi.org/10.48550/arXiv.2509.10780). arXiv:2509.10780v3 [cs.HC]. (Preprint; accepted for publication in the International Journal of Human–Computer Interaction.)
