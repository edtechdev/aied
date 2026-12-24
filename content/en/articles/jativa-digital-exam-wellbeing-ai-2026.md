---
title: "From academic integrity to digital exam wellbeing: Reframing secure exam infrastructure in the AI era"
created: "2026-12-24T04:34:49-05:00"
updated: "2026-12-24T04:34:49-05:00"
published: "2026"
type: article
authors: ["Fernando Jativa", "Filip Janic"]
venue: "Proceedings ASCILITE 2026, Brisbane, 648–653"
doi: "10.65106/apubs.2026.3414"
source_url: "https://doi.org/10.65106/apubs.2026.3414"
evidence_context: educational
page_kind: [framework]
research_method: [position paper]
methods: []
level: [higher ed]
audience: [administrators, assessment designers, assessment professionals, faculty developers, institutions, instructors, policymakers, researchers]
foundations: [learning-design, theories-and-frameworks]
pedagogy: [well-being]
technology: [generative-ai, edtech-platform]
assessment: [academic-integrity, assessment-validity, authentic-assessment, summative-assessment, remote-proctoring]
ethics: [accessibility, ai-use-disclosure, equity-in-ai-education, privacy]
institutions: [educational-policy-ai, governance, institutional-ai-infrastructure]
sources: ["raw/papers/jativa-digital-exam-wellbeing-ai-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Jativa and Janic (2026) propose digital exam well-being as a design objective for secure digital exams in higher education. Their practice-informed conceptual paper argues that [[generative-ai|generative AI]] has made reliable evidence of student learning more urgent, yet surveillance-heavy [[remote-proctoring|remote proctoring]] brings stress, inconsistent conditions and [[privacy|privacy]] harms. The alternative is a configured assessment environment: a supervised workspace that supplies approved applications, files and websites while restricting whatever would compromise the evidence. The paper draws on selected literature and a descriptive, vendor-supplied case of Schoolyear's Safe Exam Workspace. It offers five design tests for institutions: [[assessment-validity|assessment validity]] and [[authentic-assessment|authenticity]], bounded tool access, humane and equitable participation, educator agency, and operational reliability. Its claim is that security and [[well-being|well-being]] are properties of the whole [[institutional-ai-infrastructure|assessment infrastructure]], not of a lockdown browser.

*This page summarizes a conceptual paper. It reports no new data: the authors draw on selected literature and descriptive, vendor-supplied case information, with no participants recruited and no student data analyzed.*

## Key Findings

1. **Security and student burden are one design problem.** Digital exam well-being asks institutions to protect [[academic-integrity|academic integrity]] while limiting avoidable technical, cognitive, [[privacy|privacy]] and [[accessibility|accessibility]] burdens. Both count as properties of the assessment infrastructure rather than as competing goals traded off against each other.
2. **Detection cannot carry the assessment load.** Because unauthorized GenAI use cannot be detected reliably, the authors point institutions toward clarifying permitted AI use, redesigning tasks that preserve valid evidence, and directly supervising student performance. They also call for clearer [[ai-use-disclosure|AI-use disclosure]] and transparent rules about what is allowed.
3. **The guiding question shifts from lockdown to configuration.** Instead of asking whether an exam is locked down, institutions should ask whether the environment allows what the task requires, restricts what would compromise the evidence, and remains usable. Configured workspaces can therefore serve an AI-restricted task of unaided capability or an AI-inclusive task that evaluates responsible use of an approved service.
4. **Five design tests organize institutional evaluation.** They cover validity and authenticity, bounded and intelligible tool access, humane and equitable participation, educator agency with institutional guardrails, and operational reliability. The framework treats [[equity-in-ai-education|equity]] as a test of device access, accessibility, language and proportionate data collection, not as an afterthought.
5. **Usability contributes to security.** When systems are hard to configure or use, staff may weaken settings, students may skip preparation, and faculties may turn to unsupported alternatives. Each response makes secure assessment less reliable than the technical specification suggests.
6. **A secure exam without boundaries is not the only alternative.** The paper treats [[summative-assessment|summative assessment]] as one component of a broader system. Open-book, take-home, oral, project and portfolio tasks may give better evidence elsewhere, so controlled examinations should be used only where the intended outcomes call for them.
7. **The vendor case reports scale, not effectiveness.** Schoolyear reported 140 customers and growth in examination sessions, including a 366% rise in virtual desktop exams. No independent evaluation or student outcome data are presented.

## From lockdown browsers to configured environments

Pandemic-era online examinations relied on lockdown browsers, which restricted navigation and local applications, and on remote proctoring, which added identity checks and live monitoring. Both can be poorly suited to tasks that need discipline tools such as spreadsheets, models, code, approved sources or professional software. The authors place their proposal within [[learning-design|learning design]] and [[theories-and-frameworks|existing assessment frameworks]]: authenticity matters because applied tasks show how students use relevant tools and methods, and constructive alignment requires outcomes, activities and assessment to fit together.

A configured environment makes the permitted set explicit. Students may receive an LMS assessment, selected websites, reference files, approved applications or a streamed virtual desktop, while channels that would undermine validity stay closed. Recent frameworks already distinguish prohibited, restricted, disclosed and integrated uses of GenAI (Ali et al., 2025; McDonald et al., 2025; Perkins et al., 2024). A configured workspace can support either an assessment without AI or an assessment in which responsible use of an approved service is part of the task.

## The vendor case: scale without outcome evidence

The illustrative case is Schoolyear's Safe Exam Workspace. In its virtual desktop configuration, approved applications run remotely while the local endpoint is restricted; educators configure resources through an LMS-facing interface, and the desktop is provisioned through Microsoft Azure. The authors describe this as a move from browser-based restriction to application-based assessment on an [[edtech-platform|edtech platform]].

Schoolyear also reported adoption pathways: faculty-led demand for application-based assessment, institution-wide procurement, and replacement of systems that were difficult to maintain or configure. These pathways support the paper's claim that secure assessment is not merely a technical concern. They do not show that the product improves learning or integrity. The case is based on descriptive information supplied by the company, and the reported customer count and session growth are unaudited and have no comparison group.

## Well-being as an infrastructure property

Digital exam well-being concerns how secure environments protect standards while minimizing avoidable technical, cognitive, privacy and accessibility burdens. The authors connect this to remote-proctoring research: an analysis of 16,010 student responses found that social and cultural factors shaped preparedness, stress and perceived performance (Chung et al., 2024); other studies report mental-health concerns, inconsistent conditions and privacy worries (Pokorny et al., 2023; Mutimukwe et al., 2026). Those studies concern remote proctoring, yet they illustrate how security measures can fall unevenly on some groups.

Two relationships follow. First, usability contributes to security: systems that are hard to configure lead to weakened settings and unsupported workarounds. Second, exam well-being depends on the wider institution, including device requirements, privacy practice, accessibility arrangements, support and fallback processes. The five tests are therefore tied to [[governance|governance]] and [[educational-policy-ai|policy]] as much as to software.

## What this means for practice

- **Assessment designers.** Start from the intended outcomes and list the tools and resources the task requires; then decide explicitly whether AI is prohibited, restricted or integrated. Pair each secure exam with other evidence gathered across the program.
- **Instructors.** Publish permitted and prohibited resources before the exam, explain what the secure launch represents, and run a practice session so students know the environment.
- **IT and educational technology teams.** Test approved configurations, whitelisting behavior, accessibility and language settings, network load, restart and fallback before live delivery. Provide loan devices and clear incident and appeal routes.
- **Institutions and procurement.** Ask vendors for evidence about validity, privacy, accessibility, equity and educator workload, not only security controls. Include students and teaching staff in procurement and implementation.
- **Policymakers.** Frame secure examinations as one part of an assessment system. Require transparent data practices and arrangements that let approved AI access be enabled as readily as it is restricted.

## Limitations

- The paper is conceptual: no participants were recruited, no intervention was evaluated and no statistical tests were run.
- The case is based on descriptive material supplied by the vendor; the customer count and session growth are self-reported and unaudited.
- The paper reports no learning outcomes, integrity outcomes or student-experience data for Safe Exam Workspace.
- The five design tests are proposed as a framework, not validated instruments; the authors call for evaluation across technologies, settings, disciplines and cohorts.
- The literature review is selective and largely focused on higher education in Australia and comparable systems; it does not establish how the framework performs in other contexts.

## Citation

Jativa, F., & Janic, F. (2026). [From academic integrity to digital exam wellbeing: Reframing secure exam infrastructure in the AI era](https://doi.org/10.65106/apubs.2026.3414). In T. Cochrane, V. Narayan, T. Poole, P. Lai, P. Lake, O. Moore, & L. Li (Eds.), *The Future is Connection: Collaboration, Creativity and Compassion in a Digital Society. Proceedings ASCILITE 2026* (pp. 648–653). Brisbane. https://doi.org/10.65106/apubs.2026.3414
