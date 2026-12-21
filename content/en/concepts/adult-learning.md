---
title: Adult Learners
created: "2026-08-06T10:43:53-04:00"
updated: "2026-12-21T11:47:47-05:00"
type: concept
connected_resources: [ai-guidance-by-age]
foundations: [ai-education, learning-design]
pedagogy: [professional-training]
research_method: [system development]
level: [adult learning, higher ed]
confidence: medium
methods: [usability-research]
technology: [edtech-platform]
reviewed_by: [editor]
connected_concepts: [self-directed-learning, online-teaching-and-learning, higher-ed, professional-training, vocational-education, lifelong-learning, inclusive-learning, agency, self-regulated-learning, generative-ai, human-in-the-loop-ai, cognitive-offloading, scaffolding, trust, ai-literacy, equity-in-ai-education, neurodiversity, governance, formative-assessment, rct, active-learning, discipline-specific-aied]
connected_articles: [ai-adult-learning-guidelines-dis2026, andragogy-cognitive-delegation-genai-2026, ai-lifelong-learning-policy, sovereign-hive-titl-further-education-2026, community-centered-ai-education-adults, new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of, institutional-governance-ai-universities, generative-ai-enhanced-learning-experiences-for-computational-thinking-a-systema, ai-assisted-se-curriculum-syllabus-analysis-2026, learner-ai-interaction-patterns-oop, dot-framework-survey-2026, kim-ai-productive-failure-adult-2026, kim-ai-andragogy-2026, packard-thinking-partner-framework-adult-learners-2026, guler-ai-adoption-swiss-adult-educators-2026, granit-dgani-heutagogical-andragogical-challenges-teacher-education-2026, medveckis-experience-artificial-intelligence-digital-transformation-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-21"
    agent: hermes-agent

---
> **Adult learning** — the theory and practice of educating adults (andragogy), and how AI tools and technologies can be designed to support adult learners' [[agency|autonomy]], prior experience, and real-world relevance. Explored across 13 articles.

## Questions to Consider

- Adult learning theory assumes learners are [[self-directed-learning|self-directed]], draw on life experience, and want real-world relevance. But if AI performs much of the cognitive work, does a learner completing a task without visible help actually prove they directed it? What would make you confident they did?
- If you were designing AI for adult learners, what would you look for to confirm genuine self-direction rather than quiet delegation?
- Design guidelines for adult AI tools emphasize fitting into busy lives — mobile-friendly, offline-capable, connected to real problems. Which of these matter most for your own learning, and what does a tool that ignores them cost the learner?
- Adult learners often study at work or at home, so online delivery dominates — bringing flexibility but also risks of offloading and integrity questions. How does the convenience of AI assistance interact with the goal of durable learning for a busy adult?
- Research found no single adult-learning AI system satisfied all design guidelines — the full ecosystem was needed. What does that suggest about expecting one tool to meet every learner's needs?
- For marginalized and neurodivergent adult learners, equity may be less about tool access than about the educator's relational care. How does positioning the human as the locus of care change how you would design or adopt an AI tool?

## Introduction

Rooted in Knowles's andragogical model, adult learning assumes learners are self-directed, draw on life experience, are motivated by immediate and practical goals, and benefit most when learning connects to their real-world roles. These assumptions matter for AI design because generative AI can now participate in almost every stage of learning — identifying needs, setting goals, interpreting information, producing outputs, and evaluating performance. When AI performs so much of the cognitive work, behavioral independence from the tool no longer guarantees that the learner actually directed the learning. Research accordingly reframes self-direction as an active design goal rather than an assumed default, and evaluates adult-learning AI against criteria like goal ownership, delegation control, and cognitive recoverability.

[[granit-dgani-heutagogical-andragogical-challenges-teacher-education-2026|Granit-Dgani (2026)]] extends that argument from adult learners in general to teacher education by pairing andragogy with heutagogy, the theory of self-determined learning. Across four Israeli contexts, 196 written reflections from a special education school team, a student teacher seminar, a lecturer action research group and in-service training described small heterogeneous peer groups as the main filter for checking AI output and testing ideas in practice. The analysis produced six implementation principles, from broad initial exposure through in-depth inquiry to conscious, transparent integration of AI, and located the model's authority in adult learners' capacity to direct inquiry rather than in the instructor's control over tools.

The research base barely includes adults who are not university students. In Compass Collaborative's [Explore the Evidence](https://compass.gse.harvard.edu/explore-the-evidence/) map of 1,965 open-access papers (2022 to December 2026), only 6% are limited to adults over 25, about a quarter of those concern educators, and about 2% study on-the-job learning in other professions.

[[guler-ai-adoption-swiss-adult-educators-2026|Güler (2026)]] begins to fill that gap with a survey of 123 Swiss adult educators in continuing education: most had used generative AI, knowledge rather than age or years of experience tracked use, and more than half said organizational support was inadequate. The study is a convenience sample using self-report and an unvalidated instrument, but it makes the sector-level adoption pattern visible and identifies privacy and professional development as the barriers adult educators name.

## Evidence from connected articles

Adult educators and schoolteachers can hold similar AI attitudes while judging learner effects differently. [[medveckis-experience-artificial-intelligence-digital-transformation-2026|Medveckis et al. (2026)]] surveyed Latvian teachers and adult educators across basic, secondary, higher, and professional development programs. Both groups used AI widely and judged it as improving performance and efficiency, with no significant differences on most outcomes; teachers held more favorable work attitudes, while adult educators rated impacts on learners' problem-solving, employment, work performance, and health more highly. The sample is small and self-selected.

- **Andragogy and GenAI cognitive delegation.** [[andragogy-cognitive-delegation-genai-2026|Hyoung (2026)]] revisits Knowles's six andragogical assumptions under AI-mediated cognitive delegation, arguing that completing a task without visible AI help does not prove meaningful self-direction. It derives five analytical dimensions — need and goal ownership, delegation control, epistemic calibration, cognitive recoverability and [[transfer-of-learning|transfer]], and [[motivation|motivational]] autonomy — bridging adult learning with [[cognitive-offloading|cognitive offloading]] and [[self-regulated-learning|self-regulated learning]] to assess whether learners remain genuinely self-directed in the [[generative-ai|generative AI]] era.

- **Design guidelines for AI adult-learning tools.** Drawing on longitudinal deployment data from the National AI Institute for Adult Learning and Online Education (AI-ALOE), the DIS 2026 paper [[ai-adult-learning-guidelines-dis2026|synthesizes 19 empirically grounded design guidelines]] for AI-powered adult-learning technologies. Derived from ~1,600 stakeholder statements across seven deployed systems, the guidelines span cognitive, social, and teaching presence (a [[community-of-inquiry|Community of Inquiry]] framing) and emphasize that tools should fit into busy adult lives (mobile-friendly, offline-capable), connect content to real-world problems, personalize meaningfully, provide substantive support and [[feedback|feedback]], and be transparent about data. No single system satisfied all guidelines; the full AI-ALOE ecosystem was needed to cover them.

- **Adult, distance, and lifelong learning contexts.** [[new-systems-of-learning-for-distance-learning-institutions-a-six-study-review-of|Rienties et al.]] show how the Open University designed and evaluated an embedded AI assistant (AIDA) through six [[design-based-research|design-based research]] studies; students using it spent twice as long on the course, though the study warns that technical capability must be matched by [[governance|governance]] and organizational readiness. [[ai-lifelong-learning-policy|Theodora and Tselios]] frame AI's dual role in adult and [[lifelong-learning|lifelong learning]] as both an enabler of personalized, scalable education and a source of equity and governance risk, calling for inclusive, human-centered policy. [[community-centered-ai-education-adults|A Midwestern case study]] co-designed an AI-literacy program for 54 adults in an underserved community, finding that equity-oriented adult [[ai-education|AI education]] must meet learners where they are on basic [[ai-literacy|digital literacy]] skills, build [[trust|trust]] around [[privacy|data privacy]], and connect to lived experience. [[sovereign-hive-titl-further-education-2026|Herron's "Sovereign Hive" / Tutor-in-the-Loop framework]] treats GenAI equity in Further Education as atmospheric regulation rather than mere provision of tools, placing the educator at the center of the relational and cognitive support marginalized and [[neurodiversity|neurodivergent]] adults need.
- Crawford and Cowling argue that the consequential effect of generative AI in higher education is not cheating but social displacement, where a chatbot absorbs the question a student would have put to a classmate, tutor, librarian, or adviser ([[crawford-social-displacement-andragogy-2026|Crawford, 2026]]). Their relational andragogy answers it with five conditions, trust, compassion, mattering, psychological safety, and mutuality, plus a teaching move that has students compare their own response, an AI response, and peer feedback and justify which helped.

## Connections to related concepts

Adult learning sits at the intersection of several closely linked concepts. [[higher-ed|Higher education]] supplies the institutional context in which much adult and distance learning occurs, while [[professional-training|professional training]] covers its workforce and [[lifelong-learning|lifelong learning]] its continuous-education dimension. [[vocational-education|Vocational education and training]] is the neighbour that names an occupation rather than a learner: adult learning describes what learners bring to any context — self-direction, prior experience, immediate practical goals. VET names initial, practice-proximal preparation for a named trade or technical role, judged by demonstrated competence with equipment and framed by qualification frameworks rather than by andragogical dispositions. [[online-teaching-and-learning|Online teaching and learning]] is the dominant delivery medium for adult learners — who often study at work or at home — so its affordances (24/7 access, asynchronous support) and risks ([[academic-integrity|integrity]], [[cognitive-offloading|offloading]]) are central to adult-[[learning-design|learning design]]. [[self-regulated-learning|Self-regulated learning]] and [[agency|agency]] name the learner capacities that AI must protect rather than erode, and [[cognitive-offloading|cognitive offloading]] captures the mechanism by which AI can either support or undermine them. [[inclusive-learning|Inclusive learning]] and [[equity-in-ai-education|equity]] frame the equity obligations of adult AI tools, [[human-in-the-loop-ai|human-in-the-loop]] names the design pattern that keeps humans accountable, and [[scaffolding|scaffolding]] describes the graduated support such tools should provide.

## Implications for Practice

- **Design AI as a scaffold for self-direction, not a substitute.** Behavioral independence from the tool doesn't prove the learner directed the learning — protect goal ownership, delegation control, and cognitive recoverability ([[andragogy-cognitive-delegation-genai-2026|andragogy + cognitive delegation]]).
- **Fit into busy adult lives.** Make tools asynchronous, mobile, and offline-capable, and connect content to real-world problems ([[ai-adult-learning-guidelines-dis2026|AI-ALOE guidelines]]).
- **Design for a range of engagement, not assumed depth.** Working adults triage limited cognitive resources across jobs, families and coursework, so a six-semester framework made [[socratic-method|Socratic]] AI dialogue more rewarding than the fast route rather than mandatory [[packard-thinking-partner-framework-adult-learners-2026|Packard et al. (2026)]].
- **Keep a human in the loop.** Position the educator as the locus of relational and cognitive care, especially for marginalized and [[neurodiversity|neurodivergent]] adult learners ([[sovereign-hive-titl-further-education-2026|Tutor-in-the-Loop]]).
- **Address foundational digital literacy and data trust.** Build [[ai-literacy|AI literacy]] and [[trust|trust]] around data privacy before expecting adoption ([[community-centered-ai-education-adults|community AI education]]).
- **Ground AI in [[learning-theories|learning science]] and andragogy, and prefer deep [[personalized-learning|personalization]].** Apply andragogical theory and connect content to real-world problems; favor deep personalization (task sequencing, difficulty calibration) over surface-level adaptation.
- **Make transparency and community features first-class.** Data-practice transparency and social/community features are among the most neglected yet most valued dimensions of adult AI tools.
- **Treat technical and structural reliability as a precondition.** Engagement depends as much on stable, inclusive infrastructure as on [[pedagogy|pedagogical]] quality — unstable or exclusionary [[edtech-platform|platforms]] undermine otherwise sound design.

- **AI design principles for andragogy.** [[kim-ai-andragogy-2026|Kim et al. (2026)]] find adult learners value AI as a [[collaborative-learning|collaborative learning]] agent and derive three AI design principles for andragogy: human-in-the-loop (shared mental models, human-AI co-creation), emotional design (calibrating AI reliance, empathetic communication), and adaptability (continuous adaptation, interoperability). Their eleven scenario prototypes also map each andragogical principle onto a concrete AI affordance: [[intelligent-tutoring|AI tutors]] and [[learning-by-teaching|teachable agents]] for involvement, monitoring and [[learning-analytics|analytics tools]] for autonomy and [[self-assessment|self-assessment]], empathetic [[conversational-ai|chatbots]] and [[simulation|simulations]] for experience, case libraries and higher-order question generators for problem-centered work, and AI planners and career coaches for relevance.
- **Preserve [[desirable-difficulties|productive struggle]].** The same group's [[productive-failure|productive failure]] study maps AI support onto the two PF phases and concludes the design must not resolve the struggle: conversational agents act as non-directive thinking partners during generation and exploration, then support comparison, reorganization and transfer during consolidation ([[kim-ai-productive-failure-adult-2026|Kim et al. (2026)]]).

## Common Misconceptions

- **"One good tool serves adult learners."** Research found **no single adult-learning AI system satisfied all design guidelines** — the full ecosystem was needed. Adults arrive with obligations, intermittent schedules and heterogeneous goals, so a single product cannot cover the design space.
- **"Digital literacy can be assumed at the adult level."** [[community-centered-ai-education-adults|A Midwestern case study]] co-designed an AI-literacy program for **54 adults in an underserved community** and found that equity-oriented adult AI education **must address foundational digital literacy and data trust** first. Age is not a proxy for digital fluency.
- **"Adoption is a motivation problem."** Building [[ai-literacy|AI literacy]] and [[trust|trust]] around data privacy has to precede expecting adoption. Willingness follows from confidence about what happens to one's data, not from enthusiasm about the technology.
