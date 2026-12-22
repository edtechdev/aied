---
title: "Evaluating AI-powered learning assistants in engineering higher education with implications for student engagement, ethics, and policy"
created: "2026-12-21T18:58:26-05:00"
updated: "2026-12-21T18:58:26-05:00"
published: "2026-02-06"
type: article
authors: ["Ramteja Sajja", "Yusuf Sermet", "Brian Fodale", "Ibrahim Demir"]
venue: "Scientific Reports"
doi: "10.1038/s41598-026-39237-5"
source_url: "https://doi.org/10.1038/s41598-026-39237-5"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [mixed-methods-research]
discipline: [engineering education]
level: [higher ed, undergraduate]
audience: [administrators, educational technology developers, instructors, instructional designers, policymakers, researchers]
foundations: [ai-literacy]
pedagogy: [student-engagement, help-seeking]
technology: [generative-ai, rag, technology-acceptance-model]
assessment: [academic-integrity]
ethics: [trust]
institutions: [educational-policy-ai]
sources: ["raw/papers/sajja-evaluating-powered-learning-assistants-engineering-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-literacy, bloom-taxonomy, educational-policy-ai, generative-ai, hallucination-risk, help-seeking, mixed-methods-research, rag, student-engagement, technology-acceptance-model, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Sajja et al. (2026) evaluate the Educational AI Hub, a course-integrated [[generative-ai|generative AI]] assistant built on [[rag|retrieval-augmented generation]], in two [[undergraduate-education|undergraduate]] civil and environmental [[engineering-education|engineering]] courses. Using a [[mixed-methods-research|mixed-methods]] design that pairs pre- and post-course surveys with system logs and coded student queries, and reading adoption through a [[technology-acceptance-model|technology acceptance]] lens, they ask how students weigh [[help-seeking|seeking help]] from an AI assistant against help from instructors and teaching assistants. Students found the hub more convenient and more comfortable to approach, and rated it most useful for understanding concepts and completing homework, while judging its instructional quality no better than human support. Apprehension and fear of misconduct accusations ran high even among students who accepted AI ethically. The study reads [[student-engagement|engagement]] as pragmatic task unblocking rather than deep tutoring, and argues that [[trust]], [[academic-integrity|integrity]] clarity, [[ai-literacy|AI literacy]] and explicit course [[educational-policy-ai|policy]] shape adoption more than access does.

## Key Findings
1. Students rated the AI hub as more convenient and more comfortable to approach than human support, though not better in instructional quality.
2. The assistant was most helpful for understanding course concepts and completing homework, and least clearly helpful for improving grades.
3. Apprehension about using AI and worry about being accused of academic misconduct were common even among students who found the tool useful.
4. Most students judged AI use as an academic aid ethical and wanted similar tools in other courses, but favored flexible restrictions over bans.
5. Usage was dominated by the conversational chatbot, while structured study features such as quizzes and flashcards were rarely used.
6. Greater distrust of the assistant went with lower system usage, while greater comfort and perceived homework helpfulness went with higher usage.

## The hub and the study

The hub sat in the course learning management system and answered from a [[rag|retrieval-augmented generation]] pipeline: PDF materials were parsed, vectorized and retrieved, then passed to a large language model to keep responses grounded in instructor-vetted content. Six features included a chatbot that remembered the last three messages, [[bloom-taxonomy|Bloom's taxonomy]] flashcards and quizzes, and a coding sandbox.

The evaluation covered a sophomore-level and a senior-level course, with 77 students enrolled and 65 participating (84%); 48 used the hub at least once. Surveys adapted from UTAUT2 plus new trust and ethics items reached acceptable internal consistency for perceived usefulness (α = 0.72) and trust (α = 0.73) but not for ethics items (α = 0.37). Usage logs recorded feature use, and an LLM classifier with manual review coded queries (κ = 0.95 on a subsample).

## Convenience without instructional superiority

Students compared the hub with instructors, teaching assistants and peers. On quality, 34% called AI help worse, 49% about the same and 17% better. On access, 68% found it more convenient and 47% felt more comfortable asking the hub than a person.

Usefulness tracked the task: most agreed the hub helped them learn concepts and complete homework, views on studying split evenly, and only 43% agreed it helped them earn a higher grade. Open-ended comments praised procedural unblocking in software such as ArcGIS, though some students preferred ChatGPT for complex reasoning and noted the hub did not build on earlier conversations.

Logs confirm narrow use. The chatbot drew 555 messages from nearly all users, while quizzes, flashcards and notes produced 75 interactions from about a third of users. Coding of queries put software help ahead (40.4%), then conceptual or theory help (30.4%). Usage correlated positively with comfort and perceived homework helpfulness and negatively with distrust (ρ = − 0.38, p < 0.01).

## Trust, integrity and the policy gap

Asked whether they distrusted the hub, 42% disagreed and 27% agreed. Apprehension was more polarized: 49% agreed they felt apprehensive about using AI in the course. A quarter agreed that AI use undermines academic integrity, while about half disagreed. The sharpest strain was policy: 58% worried about being accused of academic misconduct, while 37% felt moderately certain what counts as misconduct, and 42% were uncertain or only somewhat confident.

Students wanted guidance over prohibition. None supported banning AI tools, 59% preferred somewhat restrictive policies and 33% fewer restrictions. 83% agreed that using AI as an academic aid is ethical and 80% wanted similar tools in other courses. The authors call this ethical dissonance: students see AI as legitimate but cannot tell where the line lies, so institutional ambiguity becomes the barrier.

## What the study adds

Earlier surveys documented enthusiasm mixed with skepticism about [[hallucination-risk|accuracy]]; this study ties those attitudes to behavior for one course-embedded tool. It compares the assistant with human help on separate dimensions, showing that accessibility and emotional safety can drive adoption even when quality is judged equal or inferior. The gap between declared ethical acceptance and fear of accusation is the central tension: students want a definition more than permission.

## What this means for practice

- **Instructors.** Give course-level guidance with concrete examples such as debugging or concept summaries, because vague rules leave students guessing.
- **Instructional designers.** Ground the assistant in instructor-vetted materials and support follow-up questions; students noticed missing memory across turns and methods that diverged from what they were taught.
- **Educational technology developers.** Invest in multi-turn context and alignment with the taught solution path; quiz and flashcard modules went largely unused beside the chatbot, so [[educational-technology-developers|teams building educational tools]] should focus on conversational help.
- **Administrators.** Treat policy clarity and [[ai-literacy|AI literacy]] as adoption infrastructure, not surveillance, since fear of accidental misconduct suppresses use among willing students.
- **Researchers.** Combine self-report with usage logs and follow students across institutions and semesters.

## Limitations

- One [[higher-ed|university]] and two civil and environmental engineering courses limit transfer to other disciplines.
- Only 65 students participated and 48 used the hub, so subgroup comparisons are fragile.
- Engagement covered a single semester after a multi-phase orientation, so novelty may still inflate use.
- Logs exclude external tools such as ChatGPT, so overall AI use is unobserved.
- Ethics and apprehension items had low internal consistency (α = 0.37); comparison items were ordinal and excluded from reliability.

## Citation

Sajja, R., Sermet, Y., Fodale, B., & Demir, I. (2026). [Evaluating AI-powered learning assistants in engineering higher education with implications for student engagement, ethics, and policy](https://doi.org/10.1038/s41598-026-39237-5). Scientific Reports, 16(1), 7565.
