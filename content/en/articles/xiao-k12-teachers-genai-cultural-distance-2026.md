---
title: "How K-12 Teachers Adapt Generative AI to Local Classroom Demands: Cultural Distance Between GenAI Defaults and Everyday Teaching Practices"
created: "2026-12-13T08:54:10-05:00"
updated: "2026-12-15T05:55:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Xiao et al. (2026) interviewed 30 [[k-12|K-12]] teachers -- ten each in South Africa, Taiwan and the United States -- about where [[generative-ai|generative AI]]'s default outputs fall short of their classrooms and what it costs to close the gap. They call that gap cultural distance and grade it by two things: how much effort a [[teacher-role|teacher]] invests and whether the effort ends in a usable output. Minor edits mark low distance; sustained [[prompt-engineering|prompting]] and revision mark mid distance; high distance is structural, such as an [[multilingual-learning|unsupported language]], undigitized local knowledge or a [[educational-policy-ai|policy filter]] no teacher effort can move. The concept treats culture broadly: [[curriculum-design|curriculum standards]], [[pedagogy|pedagogical]] philosophy, classroom language and school-home norms all count. The same teacher can sit at different levels for different tasks. The authors present the concept as a framework for further examination. This [[qualitative-research|qualitative]] preprint, accepted for publication, [[theory-development-aied|builds a concept]] rather than estimating how common each form is.

## Key Findings

1. **Distance is graded and task-specific.** It depends on the task, not on a tool or a culture, and one teacher can sit at several levels.
2. **Routine communication and brainstorming sat closest to the defaults.** Parent messages needed minor edits, and many teachers adopted engaging activities almost directly, with outputs often exceeding expectations.
3. **[[automated-question-generation|Assessment generation]] cost real labor.** Teachers found questions at the wrong difficulty or in academic vocabulary and fixed them by prompting, pasting text, hand-revising or changing tools.
4. **[[culturally-relevant-pedagogy|Culturally relevant]] activities needed local knowledge.** Teachers filled vague or absent references with their own [[metaphors-and-analogies|analogies]] and community knowledge, producing usable lessons only after considerable work.
5. **Unsupported languages produced failures no effort could repair.** Most came from South African languages, with one Taiwanese teacher unable to distinguish two local food traditions.
6. **Policy blocks were rare in this sample but absolute.** Two teachers were refused outright by an institution or vendor, with no explanation and no appeal route.
7. **The same teacher appeared at several levels.** That is what lets the concept distinguish tasks inside a single classroom where national bias accounts cannot.

## The concept and the sample

Cultural distance is the gap between generative AI's default cultural repertoire and the [[situated-learning|situated]] demands of teaching. Culture is broad here: national and regional traditions, curriculum standards, pedagogical philosophies, classroom languages and school-home norms. The default repertoire covers patterns in training data plus product policies and [[guardrails|safety filters]] that decide which topics and languages are served. The authors borrowed the graded intuition of an older international-business construct and made it directional, running from a globally trained artifact toward a particular classroom and visible in the effort teachers expend.

Thirty frequent GenAI users with direct classroom responsibilities were interviewed, ten per country, in a concept developed through a literature synthesis and a working definition. Interviews covered everyday use, mismatches, adaptations and local context. A high-distance account required more than one failed strategy or a policy obstacle no prompt could move; generic technical failures were set aside.

## Where the distance is short, and where it costs

Low-distance cases were not culture-free; they were tasks whose norms the model has absorbed densely. School-home communication rewards a register [[llm|general-purpose models]] produce fluently, and [[student-engagement|engagement]] conventions such as role-play and vivid framing are well represented. A Taiwanese [[special-education|special education]] teacher got step-by-step advice for a sensitive parent conversation; a South African science teacher got a physics warm-up. Ten teachers described messages needing minor edits; twenty described activities adopted almost directly.

Mid distance is where prompting becomes a job. Assessment generation drew ten accounts: a [[secondary-education|high school]] teacher found items stuck at factual recall, a special education teacher got algebra for third graders, and several objected to formal academic vocabulary. Teachers inserted level cues, pasted textbook passages, rewrote items themselves or moved to tools tuned to K-12 curricula. Culturally relevant activity design drew six accounts and required more. A South African teacher reworked Shakespeare through local marriage practices after an "element of vagueness"; a Taiwanese teacher with a class one-third Indigenous said the model could not understand a culture absent from its databases.

## Where effort stops working

High distance has two sources, distinguishable in advance. The first is representational: languages and traditions too sparse in training data. Eight teachers, seven in South Africa, could not get usable Sepedi, Sesotho or Afrikaans output. A Taiwanese [[early-childhood-elementary-ai-education|kindergarten]] teacher could not get two related local Indigenous food preparations distinguished. ChatGPT's flawed answers kept some teachers trying, while Meta AI's immediate refusal ended local-language use.

The second source is policy: not too little knowledge but too much openness. A Taiwanese teacher found ERNIE Bot declining purely educational Taiwan-related queries. A Texas humanities teacher's district banned both teacher AI use and teaching about AI. Only two teachers reported such blocks, but no prompting moves them. From these cases the authors draw four properties: distance is task-specific, directional, enacted through labor and structurally bounded. Where gaps are closable, alignment is partly a matter of teacher practice; where they are structurally foreclosed, the obligation moves to developers who set defaults and policymakers who govern access.

## What this means for practice

- **Instructors.** Diagnose at the task level before blaming the tool. List the tasks you use GenAI for and mark each as minor-edit, sustained-revision or not worth attempting, then spend prompting effort only on the middle.
- **Instructors.** Do not let a fluent answer stand in for local knowledge. Treat the output as a draft to verify where community practice or a poorly served language is involved.
- **Instructional designers.** Build tasks that require local sources as well as model output, so students see where the model's repertoire ends.
- **Policymakers.** Require an explanation and an appeal route when an educational query is blocked, and audit tools across local languages and policy-sensitive content before adoption.
- **Researchers.** Test the three levels prospectively using structural markers, since the mid and high boundary here was sorted with hindsight.

## Limitations

- Thirty interviews, ten per context, chosen to contrast rather than represent; they cannot capture variation within a region, let alone K-12 broadly.
- Inclusion favored frequent users interested in cultural adaptation, likely understating how often high distance is met.
- Only [[conversational-ai|chat-based]] tools were studied; API integrations, [[multimodal|multimodal]] tools and tools embedded in learning management systems are outside the evidence.
- Data are retrospective [[self-report-measures|self-report]] with no classroom observation or usage logs.
- The mid and high boundary was partly outcome-informed, sorted with hindsight about whether effort succeeded.
- The evidence comes from an arXiv preprint accepted for publication; the typeset version may differ.

## Citation

Xiao, Q., Xiao, R., Li, H. J., Moletsane, P. P., Hou, X., Stamper, J., & Shen, H. (2026). [*How K-12 Teachers Adapt Generative AI to Local Classroom Demands: Cultural Distance Between GenAI Defaults and Everyday Teaching Practices*](https://doi.org/10.48550/arXiv.2509.10780). arXiv:2509.10780v3 [cs.HC]. (Preprint; accepted for publication in the International Journal of Human–Computer Interaction.)
