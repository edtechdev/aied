// Shared concept index data for the site-wide navigation sidebar.
// Every concept appears exactly once. Links only render for slugs that exist,
// so coverage stays safe if a concept is renamed or removed.
//
// GENERATED FILE - do not edit by hand.
// Source: concepts.registry.yaml
// Regenerate: python3 tooling/scripts/gen-concept-artifacts.py
//
// Organization of the sidebar sections lives in the registry's `sections:` block.

export interface ConceptSection {
  heading: string;
  blurb?: string;
  groups: { label: string; items: string[] }[];
}

export const conceptIndex: ConceptSection[] = [
  {
    heading: 'Foundations of AI in education',
    blurb: 'The umbrella view of the field itself: what AI in education is, how it evolved, and the cross-cutting themes (AI literacy, human-AI collaboration, agency) that shape every other strand.',
    groups: [
      { label: 'Essentials', items: ['ai-education', 'agentic-ai', 'misconceptions', 'framing-ai-use-for-students', 'teacher-role', 'learning-design', 'educational-development'] },
      { label: 'AI literacy and competence', items: ['ai-literacy', 'ai-literacy-development', 'critical-ai-literacy', 'teacher-ai-competency', 'information-and-media-literacy'] },
      { label: 'Over-reliance and misuse', items: ['cognitive-offloading', 'cognitive-surrender', 'ai-dependence', 'reducing-ai-misuse'] },
      { label: 'The field', items: ['history-of-aied', 'interpreting-and-applying-aied-research', 'limitations-in-aied-research', 'philosophy-of-ai-in-education', 'theories-and-frameworks', 'theory-development-aied', 'learning-environments-as-systems', 'critiques-of-ai-in-education'] },
      { label: 'Cross-cutting themes', items: ['human-ai-collaboration', 'agency', 'learner-identity', 'design-thinking', 'curriculum-design', 'critical-thinking', 'computational-thinking', 'productivity-and-workload'] },
    ],
  },
  {
    heading: 'Learning and instruction',
    blurb: 'How AI supports teaching and learning, through the pedagogies, learning theories, and learner-facing processes AI operates within.',
    groups: [
      { label: 'Core pedagogies', items: ['pedagogy', 'pedagogical-patterns', 'active-learning', 'collaborative-learning', 'project-based-learning', 'problem-based-learning', 'case-based-learning', 'productive-failure', 'inquiry-based-learning', 'experiential-learning', 'game-based-learning', 'learning-by-teaching', 'scaffolding', 'cognitive-apprenticeship', 'socratic-method', 'critical-pedagogy', 'pedagogical-partnerships', 'storytelling-in-education', 'metaphors-and-analogies', 'online-teaching-and-learning', 'video-education'] },
      { label: 'Learning theories and processes', items: ['learning-theories', 'behaviorism', 'bloom-taxonomy', 'constructivist', 'cognitive-psychology', 'cognitive-load-theory', 'developmental-psychology', 'executive-function', 'sociocultural-learning', 'distributed-cognition', 'situated-learning', 'embodied-learning', 'community-of-inquiry', 'self-regulated-learning', 'self-determination-theory', 'motivation', 'achievement-goal-theory', 'expectancy-value-theory', 'mindset', 'self-efficacy', 'self-directed-learning', 'metacognition', 'reflection', 'self-explanation', 'desirable-difficulties', 'worked-examples', 'transfer-of-learning', 'prior-knowledge', 'prerequisite-skills', 'icap-framework', 'tpack', 'theory-of-planned-behavior', 'refutation-text', 'activity-theory-aied', 'retrieval-spacing-interleaving'] },
      { label: 'Learner engagement and experience', items: ['student-engagement', 'belonging', 'help-seeking', 'social-emotional-learning', 'empathy', 'well-being', 'burnout', 'creativity', 'student-ai-interaction', 'anthropomorphism', 'problem-solving', 'mastery-learning', 'anxiety-and-stress', 'student-experience', 'student-support-and-success', 'social-norms-ai-use'] },
      { label: 'Lifelong and professional learning', items: ['career-development-and-readiness', 'deskilling', 'lifelong-learning', 'professional-training'] },
    ],
  },
  {
    heading: 'Technologies and techniques',
    blurb: 'The technical layer: the AI models and methods that power education technology, and the learner-modeling and tutoring systems built on them.',
    groups: [
      { label: 'Models and techniques', items: ['ai-technologies', 'machine-learning', 'generative-ai', 'llm', 'rag', 'prompt-engineering', 'llm-training-and-fine-tuning', 'vibe-coding', 'multimodal', 'ocr-handwriting-recognition', 'speech-and-voice-technologies', 'audio-and-podcasts', 'visualization', 'educational-nlp', 'reinforcement-learning', 'knowledge-graph', 'educational-robotics', 'conversational-ai', 'simulation', 'virtual-and-augmented-reality', 'virtual-labs'] },
      { label: 'Learner modeling and adaptive systems', items: ['student-modeling', 'knowledge-tracing', 'cognitive-diagnosis', 'simulating-students', 'intelligent-tutoring', 'adaptive-learning', 'personalized-learning', 'recommender-systems-and-learning-paths', 'pedagogical-agent', 'affective-tutoring', 'affective-computing', 'sensor-and-gaze-analytics', 'ai-avatars-and-synthetic-instructors', 'human-in-the-loop-ai', 'learning-analytics'] },
      { label: 'Platforms, openness and adoption', items: ['technology-acceptance-model', 'samr-model', 'open-education', 'open-source', 'edtech-platform'] },
    ],
  },
  {
    heading: 'AI in the disciplines',
    blurb: 'How AI is applied across academic subjects, organized by the four clusters the disciplines fall into: humanities and arts, social sciences, STEM, and the professions.',
    groups: [
      { label: 'Overview', items: ['discipline-specific-aied'] },
      { label: 'Humanities and arts', items: ['humanities-education', 'history-education', 'arts-and-media-education', 'music-education', 'english-education', 'reading-education', 'language-learning'] },
      { label: 'Writing and communication', items: ['writing-education', 'composition', 'creative-writing', 'technical-and-professional-writing', 'speaking-and-presentation'] },
      { label: 'Social sciences', items: ['social-sciences-education', 'psychology-education', 'civic-and-political-education', 'business-education', 'environmental-education'] },
      { label: 'STEM', items: ['stem-education', 'science-education', 'math-education', 'statistics-and-data-science-education', 'physics-education', 'chemistry-education', 'biology-education', 'cs-education', 'engineering-education', 'information-technology'] },
      { label: 'Professions', items: ['professions-education', 'medical-education', 'nursing-education', 'legal-education', 'teacher-education', 'design-education', 'libraries'] },
      { label: 'Research fields', items: ['learning-sciences'] },
    ],
  },
  {
    heading: 'Levels and contexts',
    groups: [
      { label: 'Levels and settings', items: ['education-levels', 'k-12', 'early-childhood-elementary-ai-education', 'higher-ed', 'adult-learning', 'vocational-education', 'special-education', 'primary-education', 'secondary-education', 'undergraduate-education', 'graduate-education', 'rural-education'] },
    ],
  },
  {
    heading: 'Assessment and measurement',
    blurb: 'How AI both assesses learners and reshapes how we evaluate AI systems and their impact.',
    groups: [
      { label: 'Assessment and feedback', items: ['assessment', 'evaluative-judgment', 'feedback', 'feedback-literacy', 'feedback-uptake', 'dialogic-feedback', 'ai-feedback-quality', 'formative-assessment', 'summative-assessment', 'rubrics', 'group-work', 'eportfolio', 'peer-assessment', 'self-assessment', 'oral-assessment', 'automated-assessment', 'automated-essay-scoring', 'automated-question-generation'] },
      { label: 'Integrity and assessment design', items: ['academic-integrity', 'ai-detection', 'remote-proctoring', 'process-oriented-assessment', 'authentic-assessment'] },
      { label: 'Measurement and validity', items: ['assessment-validity', 'psychometrically-aware-ai', 'educational-measurement', 'item-response-theory', 'self-report-measures', 'learning-gains'] },
    ],
  },
  {
    heading: 'Research methods and evaluation',
    groups: [
      { label: 'Research methods', items: ['research-methods-aied', 'discourse-analysis', 'ai-assisted-educational-research', 'qualitative-research', 'quantitative-research', 'mixed-methods-research', 'design-based-research', 'longitudinal-research', 'usability-research', 'rct', 'meta-analysis-systematic-review', 'latent-profile-analysis', 'network-analysis'] },
      { label: 'Evaluation of AI systems', items: ['ai-ed-evaluation', 'benchmark'] },
    ],
  },
  {
    heading: 'People',
    groups: [
      { label: 'Roles and audiences', items: ['administrator', 'educational-technology-developers', 'learners', 'librarians', 'parents-and-families', 'stakeholders'] },
    ],
  },
  {
    heading: 'Institutions and policy',
    groups: [
      { label: 'Institutions', items: ['educational-policy-ai', 'governance', 'institutional-ai-infrastructure', 'shadow-ai', 'change-management', 'regulation'] },
    ],
  },
  {
    heading: 'Equity, ethics, and responsible use',
    blurb: 'Fairness, access, and responsibility are central to AI in education.',
    groups: [
      { label: 'Equity and access', items: ['equity-in-ai-education', 'differential-effects-across-learner-groups', 'digital-divide', 'bias-mitigation', 'culturally-relevant-pedagogy', 'multilingual-learning', 'inclusive-learning', 'accessibility', 'assistive-technology', 'neurodiversity', 'universal-design-for-learning', 'global-south'] },
      { label: 'Ethics and responsibility', items: ['ethics', 'automation-bias', 'ai-misuse-learning-harm', 'legal-issues-and-risks', 'ai-use-disclosure', 'guardrails', 'privacy', 'hallucination-risk', 'ai-sycophancy', 'trust', 'trust-calibration', 'explainable-ai', 'sustainability', 'pedagogical-safety'] },
    ],
  },
];
