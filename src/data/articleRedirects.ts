// Canonical destination for merged article slugs.
//
// Each key is an old article slug that no longer has its own page: visiting
// articles/<key>/ on the site redirects (301) to the canonical destination
// instead of 404ing, so links already shared keep working after a merge.
// Keys here must be ARTICLE slugs, never concept slugs (those live in
// conceptRedirects.ts and are generated from concepts.registry.yaml).
//
// Maintained by hand: an article merge is an editorial decision (same paper
// ingested twice), so there is no registry block to generate this from.

export const ARTICLE_REDIRECTS: Record<string, string> = {
  // Duplicate page for McNamara & Hasnine, 10.3390/info17080806; merged 2026-12-09 into the
  // older slug, which now carries the fuller body and the raw full text.
  'mcnamara-aimcai-continuous-assessment-infrastructure-2026': 'mcnamara-aim-cai-continuous-assessment-2026',
  // Duplicate ingestion of the same DOI (Yuan et al., 10.3389/fpsyg.2026.1981507); merged 2026-11-12.
  'teachers-bpns-genai-intentions-2026': 'yuan-teacher-need-satisfaction-genai-2026',
  // Duplicate ingestion of the same study as automated-scoring-learning-diagnosis-mechanism-2026 (Yao & Fan); withdrawn.
  'automated-scoring-learning-diagnosis-english-writing-2026': 'automated-scoring-learning-diagnosis-mechanism-2026',
  // Slugs respelled to US English (same pages, renamed for house style).
  // Slug truncated mid-phrase (and left a trailing hyphen, so the URL ended in /for-/).
  'will-skill-not-tool-chinese-university-students-acceptance-of-generative-ai-for-': 'will-skill-not-tool-chinese-university-students-generative-ai-academic-writing',
  'ai-modelling-problem-generation-platform-2026': 'ai-modeling-problem-generation-platform-2026',
  'ai-tutors-vs-tenacious-myths-personalised-dialogue-2026': 'ai-tutors-vs-tenacious-myths-personalized-dialogue-2026',
  'causal-modelling-competency-assessment-2026': 'causal-modeling-competency-assessment-2026',
  'coauthorship-integrity-reconceptualising-assessment-validity-for-the-age-of-gene': 'coauthorship-integrity-reconceptualizing-assessment-validity-for-the-age-of-gene',
  'llm-common-modelling-mistakes-formalisms-2026': 'llm-common-modeling-mistakes-formalisms-2026',
  'luo-dawson-value-judgements-grading-2026': 'luo-dawson-value-judgments-grading-2026',
  'preferred-scaffolding-ai-mathematical-modelling': 'preferred-scaffolding-ai-mathematical-modeling',
  'sharma-judgement-visible-genai-assessment-2026': 'sharma-judgment-visible-genai-assessment-2026',
  'walton-bearman-assessment-judgement-2025': 'walton-bearman-assessment-judgment-2025',

  'llm-tutoring-feedback-diagnosis-gap': 'yasir-llm-tutoring-agents-2026',
  'mediational-agent-genai-sociocultural-2026': 'generative-ai-mediational-agent-sociocultural-2026',
  'collaborative-ai-tutoring': 'golrang-propact-pair-programming-2026',
  'llm-student-modeling-memory': 'nie-personavlm-long-term-personalization-2026',
  'multimodal-ai-tutoring': 'syal-multimodal-dialogue-stem-2026',
  'ai-tutor-safety-harms': 'hazra-safetutors-pedagogical-safety-2026',
  'principled-ai-education': 'finkelstein-principled-ai-education-2025',
  // Duplicate ingestion of the same EDM 2026 study as gurung-hybrid-human-ai-tutoring-2026; consolidated 2026-11-09.
  'hybrid-human-ai-tutoring-differentiated': 'gurung-hybrid-human-ai-tutoring-2026',
  // Second ingestion of Reardon's HAIML white paper (v2) as a separate page; merged into the v1-named canonical 2026-11-10.
  // Second ingestion of the same DOI under a new slug (2026-12-09 batch); the older slug had no inbound links.
  'dai-perceived-ai-assistant-intelligence-wellbeing-2026': 'dai-perceived-ai-intelligence-wellbeing-2026',
  'ding-adaptive-learning-engagement-literacy-self-efficacy-2026': 'ding-adaptive-learning-engagement-career-2026',
  'gao-classroom-climate-ai-literacy-english-2026': 'gao-classroom-climate-ai-literacy-engagement-2026',
  // Tukeyev, Rysbek, and Mansurova, DOI 10.3390/educsci16122107.
  'tukeyev-kazakh-programming-education-ai-2026': 'kazakh-programming-education-genai-2026',
  // Duplicate article consolidations (2026-12-15).
  // Duplicate of teacher-student-agency-orchestration (same CSCW 2026 paper, DOI 10.1145/3816902); merged.
  'yang-balancing-teacher-student-agency-2026': 'teacher-student-agency-orchestration',
  // Duplicate of lin-ai-peer-collaborative-math-learning-2026 (same arXiv paper 2610.38990); merged.
  'lin-ai-peer-collaborative-mathematics-2026': 'lin-ai-peer-collaborative-math-learning-2026',
  // Duplicate of genait-genai-literacy-test-high-school-2026 (same paper, DOI 10.3389/feduc.2026.2014414); merged.
  'puppart-genait-ai-literacy-test-high-school-2026': 'genait-genai-literacy-test-high-school-2026',
  // Duplicate of cen-self-efficacy-favorability-2026 (same arXiv paper 2606.17470); merged.
  'self-efficacy-tutoring-learning': 'cen-self-efficacy-favorability-2026',
  // Duplicate of caeai-ai-companions-learning-over-performance-2026 (same paper, DOI 10.1016/j.caeai.2026.100680); merged.
  'ai-learning-companions-framework': 'caeai-ai-companions-learning-over-performance-2026',
  // Duplicate of ai-cosmos-agentic-infrastructure-situated-learning-2026 (same arXiv paper 2610.40031); merged.
  'ai-cosmos-agentic-infra-situated-learning-2026': 'ai-cosmos-agentic-infrastructure-situated-learning-2026',
  // Duplicate of watanabe-dialogue-format-learner-characteristics-2026 (same Education Sciences paper 10.3390/educsci16122119); merged.
  'tts-dialogue-lessons-learner-characteristics-2026': 'watanabe-dialogue-format-learner-characteristics-2026',
};
