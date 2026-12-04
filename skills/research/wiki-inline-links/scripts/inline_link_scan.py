#!/usr/bin/env python3
"""Dictionary-driven inline-link scanner + auto-applier for the AI Ed Wiki.

Scans the NARRATIVE body (between frontmatter and ## Connected) of the given
article/concept pages and reports concept mentions that are mentioned in the
text but NOT yet wrapped in a [[wikilink]].

Two modes:
    REPORT  (default) — prints suggestions so the agent can review them.
    --apply          — AUTOMATICALLY inserts the first clean occurrence of each
                       unlinked concept mention as a [[wikilink]]. Safe rules:
                       narrative-only, no links in headings, no self-links,
                       no re-linking already-linked terms, first-occurrence only,
                       capitalization preserved via piped links.

Usage:
    python3 inline_link_scan.py <wiki_path> [slug1 slug2 ...]   # specific pages
    python3 inline_link_scan.py <wiki_path> --all               # every article+concept
    python3 inline_link_scan.py <wiki_path> --all --apply       # auto-insert links
    python3 inline_link_scan.py <wiki_path> --all -j 8          # 8 worker processes (default: all cores)
    python3 inline_link_scan.py <wiki_path> slug1 slug2 --apply

Rules honoured (both modes):
  - Narrative-only (ignores frontmatter and ## Connected* sections)
  - Skips mentions already inside a [[...]] link
  - Skips the page's own slug (self-link)
  - Skips terms that resolve to a non-existent slug
  - First-occurrence only (avoid spam)

Why --apply exists:
  The single most common reason inline links go missing is that the reporter
  output is advisory and the human/agent skips applying some suggestions.
  --apply makes the pass deterministic and complete: every unlinked concept
  mention that resolves to an existing page gets linked on its first clean
  occurrence. Run it after EVERY new/enriched page, before build/deploy.
"""
import os, re, sys, json
import multiprocessing as mp

def content_base(wiki):
    """Folder holding the default-locale collections inside `wiki`.

    Reads the wiki's `site.config.json` `content` block when present - the layout
    wiki.config.yaml documents, <content root>/<locale>/<collection>/ - and falls
    back to the flat layout (concepts/ directly under the wiki root) otherwise, so
    the same script works in every wiki this skill is used on.
    """
    root = default = ''
    try:
        with open(os.path.join(wiki, 'site.config.json'), encoding='utf-8') as fh:
            data = json.load(fh)
        cfg = data.get('content') or {}
        root = cfg.get('root') or ''
        default = cfg.get('defaultDir') or (data.get('i18n') or {}).get('defaultLocale') or ''
    except (OSError, ValueError):
        pass   # no site.config.json (or unreadable): a legacy wiki, flat layout
    if not root:
        return wiki
    return os.path.join(wiki, root, default) if default else os.path.join(wiki, root)


def load_concepts(wiki):
    concepts = {}
    base = content_base(wiki)
    cdir = os.path.join(base, 'concepts')
    if not os.path.isdir(cdir):
        return concepts
    for f in os.listdir(cdir):
        if not f.endswith('.md'):
            continue
        slug = f[:-3]
        txt = open(os.path.join(cdir, f), encoding='utf-8').read()
        m = re.search(r'^title:\s*["\']?(.*?)["\']?\s*$', txt, re.M)
        concepts[slug] = m.group(1) if m else slug
    return concepts

# term -> slug alias table. FALLBACK ONLY: the scanner reads the wiki's concept
# registry (concepts.registry.yaml -> `concepts: <slug>: aliases:`) by default,
# because that file is the single source of truth for the concept vocabulary.
# This embedded copy is used only when the registry or PyYAML is unavailable, so
# the script still works when copied on its own. Do not hand-edit it as the
# primary path - add phrases to the registry instead.
EMBEDDED_ALIASES = {
    'critical-thinking': ['critical thinking', 'critical analysis', 'critical evaluation',
                          'higher-order thinking', 'higher order thinking', 'analytical thinking', 'reasoning'],
    'ai-literacy': ['ai literacy', 'artificial intelligence literacy', 'digital literacy',
                    'responsible ai use', 'conscious ai use', 'ai competence'],
    'problem-based-learning': ['problem-based learning', 'problem based learning', 'pbl'],
    'project-based-learning': ['project-based learning', 'project based learning'],
    'samr-model': ['SAMR', 'SAMR model', 'SAMR framework', 'Substitution Augmentation Modification Redefinition'],
    'self-directed-learning': ['self-directed learning', 'self directed learning', 'self-directed'],
    'self-regulated-learning': ['self-regulated learning', 'self regulated learning', 'self-regulation',
                                'self regulated', 'strategic regulation'],
    'self-efficacy': ['self-efficacy', 'self efficacy', 'self-confidence', 'self confidence'],
    'cognitive-offloading': ['cognitive offloading', 'cognitive load', 'cognitive-load theory',
                             'over-reliance', 'overreliance', 'over reliance'],
    'scaffolding': ['scaffolding', 'scaffold', 'scaffolds', 'adaptive scaffolding', 'fading'],
    'generative-ai': ['generative ai', 'generative artificial intelligence', 'genai', 'gai'],
    'student-engagement': ['student engagement', 'engagement', 'learner engagement'],
    'feedback': ['feedback', 'feedback loop', 'feedback loops'],
    'assessment': ['assessment', 'assessments', 'take-home assessments'],
    'group-work': ['group work', 'groupwork', 'group project', 'group projects',
                  'group assessment', 'group-based assessment', 'group assessments',
                         'team-based assessment', 'collaborative assessment'],
    'evaluative-judgment': ['evaluative judgement', 'evaluative judgment', 'evaluative judgements',
                             'evaluative judgments', 'appraising quality', 'calibrating judgement'],
    'authentic-assessment': ['authentic assessment', 'authentic evaluation', 'authentic tasks'],
    'formative-assessment': ['formative assessment', 'formative'],
    'summative-assessment': ['summative assessment', 'summative'],
    'automated-assessment': ['automated assessment', 'automated grading', 'automated scoring', 'ai grading'],
    'explainable-ai': ['explainable ai', 'explainable artificial intelligence', 'xai', 'explainability',
                       'interpretability', 'interpretable ai', 'transparent ai', 'transparency',
                       'model explanation', 'post-hoc explanation', 'counterfactual explanation',
                       'feature importance', 'glass-box', 'black-box model', 'explaining the system', 'explanation quality'],
    'peer-review': ['peer review', 'peer assessment', 'peer feedback'],
    'academic-integrity': ['academic integrity', 'scientific integrity', 'plagiarism', 'academic dishonesty'],
    'ai-detection': ['plagiarism detection', 'ai text detection', 'detection', 'ai detection'],
    'ethics': ['ethical', 'ethical considerations', 'ethics'],
    'agency': ['learner agency', 'student agency', 'agency', 'user agency'],
    'motivation': ['motivation', 'motivational', 'intrinsic motivation', 'extrinsic motivation',
                   'achievement goals', 'achievement goal', 'goal orientation', 'goal orientations'],
    'metacognition': ['metacognitive', 'metacognition', 'meta-cognition', 'meta-cognitive'],
    'higher-ed': ['higher education', 'higher-ed', 'university', 'universities', 'postsecondary',
                  'post-secondary', 'college', 'undergraduate', 'undergraduates', 'college students', 'tertiary'],
    'k-12': ['k-12', 'secondary', 'junior high', 'eighth grade', 'primary school', 'elementary',
             'middle school', 'secondary school', 'high school'],
    'pedagogical-agent': ['pedagogical agent', 'learning partner', 'learning companion'],
    'simulation': ['simulation', 'simulations', 'virtual patient', 'virtual laboratory', 'virtual lab',
                   'virtual reality', 'augmented reality', 'virtual environment', 'immersive'],
    'medical-education': ['medical education', 'medical school', 'medicine', 'health professions', 'clinical'],
    'engineering-education': ['engineering education', 'biomedical engineering'],
    'computational-thinking': ['computational thinking', 'computational skills'],
    'collaborative-learning': ['collaborative', 'collaborative learning', 'collaboration', 'interprofessional'],
    'active-learning': ['active learning'],
    'intelligent-tutoring': ['intelligent tutoring', 'intelligent tutoring system', 'intelligent tutoring systems',
                             'ai tutors', 'ai tutor', 'tutoring system', 'tutors'],
    'agentic-ai': ['agentic ai', 'ai agents', 'ai agent', 'autonomous agents', 'agent', 'agents'],
    'constructivist': ['constructivism', 'constructivist', 'constructionism'],
    'desirable-difficulties': ['desirable difficulties', 'desirable difficulty', 'productive struggle',
                              'productive friction', 'cognitive friction'],
    'prior-knowledge': ['prior knowledge', 'prior-knowledge', 'prior knowledge state', 'activate prior knowledge',
                        'activation of prior knowledge', 'prior knowledge activation'],
    'network-analysis': ['network analysis', 'epistemic network analysis', 'social network analysis',
                        'transition network analysis', 'epistemic network', 'transition network',
                        'social network', 'ena', 'sna', 'tna'],
    'ai-education': ['ai in education', 'ai education', 'aied', 'artificial intelligence in education'],
    'privacy': ['privacy', 'data privacy'],
    'trust': ['trust', 'trustworthiness'],
    'bias-mitigation': ['bias mitigation', 'algorithmic bias', 'algorithmic fairness', 'bias', 'fairness'],
    'learning-analytics': ['learning analytics'],
    'technology-acceptance-model': ['technology acceptance model', 'technology adoption model', 'technology adoption',
                                    'utaut', 'diffusion of innovation', 'technology organisation environment',
                                    'theory of planned behavior'],
    'hallucination-risk': ['hallucination risk', 'hallucinations'],
    'community-of-inquiry': ['community of inquiry', 'coi', 'cognitive presence', 'social presence',
                             'teaching presence', 'community of inquiry framework'],
    'curriculum-design': ['curriculum', 'curriculum design', 'curricular'],
    'human-ai-collaboration': ['human-ai collaboration', 'human-ai interaction', 'human-AI interaction',
                               'human-computer interaction', 'human collaboration', 'human-machine collaboration'],
    'lifelong-learning': ['lifelong learning', 'life-long learning'],
    'pedagogy': ['pedagogy', 'pedagogical', 'pedagogies', 'teaching practice', 'teaching practices'],
    'business-education': ['business education', 'business schools', 'business school', 'business degree',
                           'management education', 'economics education'],
    'eportfolio': ['e-portfolio', 'eportfolio', 'portfolio assessment', 'portfolios', 'portfolio'],
    'educational-policy-ai': ['ai policy', 'ai policies', 'institutional policy', 'genai policy', 'policy',
                              'educational policy'],
    'governance': ['governance', 'institutional'],
    'design-thinking': ['design thinking'],
    'creativity': ['creativity', 'creative', 'creative thinking'],
    'writing-education': ['academic writing', 'writing', 'composition', 'writing quality', 'writing instruction'],
    'language-learning': ['english', 'efl', 'esl', 'tefl', 'second language', 'foreign language',
                          'second language acquisition', 'language acquisition', 'language learning'],
    'experiential-learning': ['experiential learning'],
    'adaptive-learning': ['adaptive testing', 'adaptive learning', 'adaptive systems'],
    'personalized-learning': ['personalized learning', 'personalised learning', 'personalization', 'adaptive learning path'],
    'cs-education': ['computer science', 'computer science education', 'programming education'],
    'teacher-role': ['instructors', 'instructor', 'faculty', 'teachers', 'educators', 'role of educators',
                     'teacher role', 'teaching role'],
    'educational-development': ['professional development', 'staff development', 'faculty development'],
    'digital-divide': ['digital divide', 'digital inequality', 'digital access'],
    'student-experience': ['student accountability', 'student experience', 'student experiences', 'learner experience'],
    'equity-in-ai-education': ['equity', 'educational equity', 'equity concerns', 'equitable'],
    'educational-measurement': ['educational measurement', 'psychometrics', 'psychometric modeling',
                                'measurement theory', 'measurement practice', 'test theory'],
    'assessment-validity': ['construct validity', 'validity', 'validation'],
    'ai-ed-evaluation': ['ai evaluation', 'evaluation of ai', 'aied evaluation', 'efficacy evaluation'],
    'math-education': ['mathematics', 'math education'],
    'physics-education': ['physics'],
    'biology-education': ['biology', 'biological'],
    'chemistry-education': ['chemistry'],
    'english-education': ['english education', 'english as a foreign language'],
    'teacher-education': ['teacher training', 'teacher education', 'preservice teachers', 'preservice',
                          'initial teacher'],
    'professional-training': ['professional training', 'vocational training'],
    'learning-gains': ['learning gains', 'learning outcomes', 'achievement', 'academic achievement',
                       'academic performance', 'student achievement', 'learning achievement',
                       'prior achievement', 'achievement gap', 'achievement gaps'],
    'research-methods-aied': ['research methods', 'methodological', 'study design', 'research', 'researcher', 'researchers'],
    'self-report-measures': ['self-report', 'self-reported', 'self-report measures', 'self-report data',
                             'self-report bias', 'questionnaire', 'questionnaires', 'survey instrument',
                             'perceived learning'],
    'limitations-in-aied-research': ['limitations', 'limitation'],
    'meta-analysis-systematic-review': ['systematic review', 'meta-analysis', 'meta-analytic', 'systematically review',
                                        'scoping review', 'literature review'],
    'misconceptions': ['misconceptions', 'misconception'],
    'icap-framework': ['icap', 'interactive-constructive-active-passive'],
    'item-response-theory': ['item response theory', 'irt', 'classical test theory', 'ctt'],
    'psychometrically-aware-ai': ['psychometrically aware', 'psychometric awareness'],
    'automated-essay-scoring': ['automated essay scoring', 'automated writing evaluation', 'awe'],
    'automated-question-generation': ['item generation', 'question generation', 'item writing'],
    'cognitive-diagnosis': ['cognitive diagnosis', 'diagnostic inference', 'cognitive diagnostic'],
    'simulating-students': ['simulated students', 'student simulation', 'simulate learners'],
    'student-modeling': ['student modeling', 'learner modeling', 'learner model', 'student model', 'learner modeling and adaptive instruction', 'adaptive instruction'],
    'knowledge-tracing': ['knowledge tracing', 'bayesian knowledge tracing'],
    'reinforcement-learning': ['reinforcement learning', 'machine learning', 'rl'],
    'multimodal': ['multimodal', 'multi-modal'],
    'educational-nlp': ['natural language processing', 'nlp', 'text analysis'],
    'knowledge-graph': ['knowledge graph'],
    'rag': ['retrieval-augmented', 'retrieval augmented', 'rag'],
    'prompt-engineering': ['prompt engineering', 'prompting', 'prompt design', 'prompting strategy'],
    'conversational-ai': ['conversational ai', 'conversational agent', 'dialogue system',
                          'chatbot', 'chatbots'],
    'pedagogical-llm-training': ['llm training', 'pedagogical training', 'model training'],
    'student-ai-interaction': ['student-ai interaction', 'student ai interaction', 'ai interaction'],
    'affective-computing': ['affective computing', 'emotion detection', 'affective'],
    'affective-tutoring': ['affective tutoring', 'emotion-aware'],
    'well-being': ['well-being', 'wellbeing', 'well being'],
    'social-emotional-learning': ['social-emotional learning', 'social emotional learning', 'sel'],
    'self-determination-theory': ['self-determination theory', 'self determination'],
    'tpack': ['tpack', 'technological pedagogical content knowledge'],
    'teacher-ai-competency': ['teacher ai competency', 'teacher ai competence', 'ai competency'],
    'socratic-method': ['socratic', 'socratic questioning', 'socratic method', 'socratic dialogue'],
    'inquiry-based-learning': ['inquiry-based learning', 'inquiry based learning', 'inquiry learning'],
    'learning-design': ['instructional design', 'learning design', 'course design', 'course design decisions'],
    'storytelling-in-education': ['storytelling'],
    'video-education': ['educational video', 'educational videos', 'instructional video', 'instructional videos',
                        'video-based learning', 'video learning', 'video-based', 'lecture video', 'lecture videos',
                        'ai-generated video', 'ai-generated videos', 'ai video', 'ai-generated instructional video',
                        'ai-generated instructional videos', 'video generation', 'video content', 'video lectures',
                        'video lesson', 'video lessons', 'video-based instruction', 'instructional video generation',
                        'generated instructional videos', 'educational media'],
    'vibe-coding': ['vibe coding', 'vibe-coding', 'natural-language programming',
                     'natural language programming', 'end-user development', 'end user development',
                     'prompt-driven programming', 'building software by prompting'],
    'game-based-learning': ['game-based learning', 'gamification', 'gamified', 'serious games', 'games'],
    'online-teaching-and-learning': ['online learning', 'online teaching', 'distance learning', 'e-learning', 'e learning'],
    'distributed-cognition': ['distributed cognition'],
    'embodied-learning': ['embodied', 'embodied learning'],
    'sociocultural-learning': ['sociocultural', 'socio-cultural', 'zone of proximal development', 'zpd'],
    'situated-learning': ['situated learning', 'situated'],
    'transfer-of-learning': ['transfer', 'knowledge transfer', 'learning transfer'],
    'help-seeking': ['help seeking', 'help-seeking', 'hint seeking'],
    'productive-failure': ['productive failure', 'productive persistence'],
    'reducing-ai-misuse': ['reduce ai misuse', 'reducing ai misuse', 'ai misuse prevention'],
    'ai-misuse-learning-harm': ['ai misuse', 'misuse of ai'],
    'framing-ai-use-for-students': ['framing ai', 'ai use framing'],
    'ai-sycophancy': ['sycophancy', 'sycophantic'],
    'philosophy-of-ai-in-education': ['philosophy of ai', 'philosophical'],
    'history-of-aied': ['history of aied', 'history of ai in education', 'decade'],
    'theory-development-aied': ['theory development', 'theory building'],
    'learning-theories': ['learning theories', 'learning theory', 'learning science'],
    'critical-pedagogy': ['critical pedagogy', 'critical education'],
    'culturally-relevant-pedagogy': ['culturally relevant', 'culturally responsive', 'culturally sustaining'],
    'universal-design-for-learning': ['universal design for learning', 'udl'],
    'accessibility': ['accessibility', 'accessible'],
    'inclusive-learning': ['inclusive', 'inclusive learning', 'inclusion'],
    'neurodiversity': ['neurodiversity', 'neurodivergent', 'autism', 'adhd'],
    'special-education': ['special education', 'special needs'],
    'global-south': ['global south', 'developing countries', 'low-income countries', 'majority world'],
    'multilingual-learning': ['multilingual', 'multilingualism', 'bilingual'],
    'regulation': ['regulation', 'regulatory'],
    'stakeholders': ['stakeholders', 'stakeholder'],
    'administrator': ['administrators', 'admin', 'administration'],
    'adult-learning': ['adult learning', 'adult education'],
    'stem-education': ['stem education', 'stem', 'science education'],
    'humanities-education': ['humanities'],
    'discipline-specific-aied': ['discipline-specific', 'domain-specific', 'subject-specific'],
    'mixed-methods-research': ['mixed methods', 'mixed-methods'],
    'qualitative-research': ['qualitative', 'qualitative research'],
    'quantitative-research': ['quantitative', 'quantitative research'],
    'design-based-research': ['design-based research', 'design based research', 'dbr'],
    'rct': ['randomized controlled trial', 'randomised controlled trial', 'randomized trial', 'rcts', 'rct'],
    'usability-research': ['usability', 'user experience', 'ux'],
    'edtech-platform': ['edtech platform', 'platform', 'lms'],
    'open-source': ['open source', 'open-source', 'open educational resources', 'oer', 'oers', 'open education', 'open textbook', 'open textbooks', 'open courseware', 'open weights'],
    'benchmark': ['benchmark', 'benchmarks'],
    'feedback-literacy': ['feedback literacy'],
    'ai-feedback-quality': ['feedback quality', 'ai feedback'],
    'human-in-the-loop-ai': ['human oversight', 'human in the loop', 'human-in-the-loop', 'human review',
                             'human moderation', 'human judgment'],
    'trust-calibration': ['trust calibration', 'calibrated trust', 'over-trust', 'overtrust',
                          'miscalibration', 'miscalibrated trust', 'miscalibration of trust'],
    'educational-robotics': ['educational robotics', 'robotics', 'robots', 'human-robot', 'robot'],
}

def get_narrative(txt):
    if txt.startswith('---'):
        parts = txt.split('\n---\n', 1)
        txt = parts[1] if len(parts) > 1 else txt
    # Stop at the Citation section FIRST — citation titles are APA text whose
    # title is a single hyperlink to the source; they must NEVER be inline-linked
    # (root cause of corrupted citation titles, fixed 2026-09-01). Handle the case
    # where ## Citation precedes ## Connected (citation at top) and where it follows
    # (canonical bottom placement).
    cit = re.search(r'\n## Citation', txt)
    conn = re.search(r'\n## Connected', txt)
    cut = len(txt)
    for m in (cit, conn):
        if m and m.start() < cut:
            cut = m.start()
    return txt[:cut]

def is_in_link(nar, pos):
    # True if position pos is inside an existing [[...]] link
    before = nar[:pos]
    if before.rfind('[[') > before.rfind(']]'):
        return True
    # Markdown link destinations: [text](url). Inserting inside the URL corrupts
    # the href (2026-12-04: "…/owston-ai-tutor-pro-[[pedagogy]]-privacy-trust-2026/"
    # shipped on a resource page). A link target ends at the first ")" after "](".
    open_paren = before.rfind('](')
    if open_paren != -1 and before.rfind(')', open_paren) == -1:
        return True
    # Inline code spans: a concept word inside backticks is a literal, not prose.
    line_start = before.rfind('\n') + 1
    if before[line_start:].count('`') % 2 == 1:
        return True
    # Bare URLs and domain tokens.
    start = before.rfind(' ', 0, pos) + 1
    end = nar.find(' ', pos)
    token = nar[start:end if end != -1 else len(nar)]
    if '://' in token or token.startswith('www.'):
        return True
    return False

ALIASES = EMBEDDED_ALIASES  # replaced at run time by the registry, see load_registry_aliases()

# Ambiguous generic terms that need human judgment in context. These are still
# REPORTED in default mode (so the agent can decide) but are NOT auto-applied by
# --apply, to avoid wrong links (e.g. "reasoning" usually ≠ critical-thinking;
# "transfer" may be file/credit transfer; "English" is often just the language).
# Each entry is the lowercased alias term.
AUTO_APPLY_DENYLIST = {
    'reasoning', 'transfer', 'english', 'games', 'bias', 'assessment', 'assessments',
    'feedback', 'policy', 'agency', 'trust', 'privacy', 'motivation', 'writing',
    'collaboration', 'collaborative', 'creative', 'inclusive', 'accessible',
    'limitations', 'limitation', 'decade', 'validity', 'validation', 'platform',
    'detection', 'agents', 'agent', 'tutors', 'robotics', 'robots', 'robot',
    'instructors', 'instructor', 'faculty', 'teachers', 'educators', 'secondary',
    'undergraduate', 'undergraduates', 'college students', 'tertiary', 'university',
    'universities', 'college', 'primary school', 'elementary', 'high school',
    'achievement', 'survey', 'surveys', 'stakeholder', 'stakeholders', 'administrators', 'admin',
    'school', 'schools', 'attention', 'memory', 'engineering', 'programming', 'measurement',
    # 'learners' is the slug of the learner-side umbrella page; the bare plural appears
    # on hundreds of pages in a generic sense, so it stays report-only.
    'learners', 'learner',
    # 2026-09-18: bare words whose false-positive rate on that day's pass was high.
    # They stay report-only (still printed for human judgement) rather than being
    # hard-rejected, because each is correct in some other sense on other pages.
    'mathematics', 'physics', 'accessibility', 'autonomy', 'benchmarking',
    'regulation', 'regulatory', 'governance', 'formative', 'examination', 'self-monitoring',
    'trustworthiness', 'technologies', 'humanities', 'multilingual', 'sustainability',
    'visual representations', 'design-based', 'item generation', 'question generation',
    'ethical', 'scratch',
    # 2026-11-04: the bare noun is generic ("a reflection of the school's policy",
    # "on reflection") and the reflection concept page is new, so only the
    # multi-word aliases auto-apply. Bare 'reflection' stays report-only for a
    # human judgement pass.
    'reflection', 'reflections',
}

# (matched phrase, target slug) pairs that are semantically WRONG: never link them,
# in report mode or apply mode. Matching is purely lexical, so a word can appear in a
# sense that has nothing to do with the concept page it maps to; each entry below was
# an actual false positive found on a real page. Add a pair whenever a link has to be
# hand-reverted, so the same mistake cannot recur in a later batch.
REJECTED_HITS = []  # populated during a scan; reported so suppressed matches stay visible

# Page-scoped overrides of REJECT_PAIRS: a phrase rejected because of one page's usage
# ("a benchmark of 68.0" is a threshold) still names the concept on a page about a
# benchmark suite. Keyed (page slug, phrase, slug) so the exception travels with the page.
ALLOW_PAIRS = {
    ('bodonhelyi-automatic-mind-wandering-detection-benchmark-2027', 'benchmark', 'benchmark'),
    ('yu-academiclaw-student-challenges-ai-agents-2026', 'benchmark', 'benchmark'),
    ('tseng-ai4design-digital-system-design-2026', 'benchmark', 'benchmark'),
    ('xu-graph-knowledge-tracing-survey-2026', 'benchmark', 'benchmark'),
    ('jingru-fan-agentic-university-collaborative-agents-2026', 'benchmark', 'benchmark'),
    ('fei-egs-educational-guardrail-safety-2026', 'benchmarks', 'benchmark'),
}

REJECT_PAIRS = {
    # --- 2026-12-04, resources inline-link pass: auto-applied links hand-reverted ---
    ('gamified', 'game-based-learning'),                    # gamification is not game-based learning
    ('google analytics', 'learning-analytics'),             # a product name in a privacy note
    ('readability', 'reading-education'),                   # a text-difficulty metric, not reading pedagogy
    ('learning design alliance', 'learning-design'),        # an organisation name in a GitHub URL credit
    ('teaching of psychology', 'psychology-education'),     # Society for the Teaching of Psychology, a division name
    ('psychology apprenticeship', 'sociocultural-learning'),# a course title
    ('mental health professionals', 'well-being'),          # practitioners, not the well-being construct
    ('prerequisite relations', 'recommender-systems-and-learning-paths'),  # knowledge-graph structure, not recommendations
    ('video generation', 'video-education'),                # a modality list, not video in teaching
    ('ai education labs', 'ai-education'),                  # a company name
    ('teacher hive', 'teacher-role'),                       # a product name
    # --- 2026-12-04, recent-articles pass: hand-reverted (one entry per revert) ---
    ('conceptual visualization', 'visualization'),           # mental imagery in a cognitive task
    ('information seeking', 'information-and-media-literacy'),# a research site's purpose, not the literacy construct
    ('explanation quality', 'explainable-ai'),               # the quality of an instructor's explanation
    ('philosophical nicety', 'philosophy-of-ai-in-education'),# an idiom, not the field
    # --- 2026-11-15, weekly journal scan: auto-applied links hand-reverted (one entry per revert) ---
    ('procedural fairness', 'legal-issues-and-risks'),  # governance fairness students perceive, not legal risk
    ('responsible AI use', 'ai-literacy'),             # sits beside an explicit [[ethics]] link; the literacy page is not the referent
    # --- 2026-10-26, daily-scan batch: auto-applied links hand-reverted (one entry per revert) ---
    ('benchmark', 'benchmark'),                        # a psychometric threshold, not a benchmark suite
    ('cognitive friction', 'desirable-difficulties'),  # use friction inflating perceived competence, not desirable difficulties
    ('student success', 'student-support-and-success'),  # a remediation success rate, not the support concept
    ('human judgment', 'human-in-the-loop-ai'),        # human judgment in scholarship, not the HITL concept
    ('AI agents', 'agentic-ai'),                      # agents in a wargame scenario, not agentic AI
    ('composition', 'writing-education'),              # visual composition in art history, not writing
    ('agentic', 'agentic-ai'),                         # risks to human agency, not agentic AI
    ('simulation', 'simulation'),                      # a simulated interlocutor, not the simulation concept
    # --- 2026-10-20, daily-scan batch: auto-applied links hand-reverted (one entry per revert) ---
    ('guardrails', 'reducing-ai-misuse'),          # the guardrails concept itself, not AI misuse
    ('didactical configuration', 'visualization'),  # an orchestration element, not a visualization
    ('activity sequences', 'pedagogical-patterns'),  # course-design activity types, not reusable design patterns
    ('socio-cultural factors', 'sociocultural-learning'),  # context-fit factors, not a learning theory
    # --- 2026-10-16, daily-scan batch: auto-applied links hand-reverted (one entry per revert) ---
    ('mediated learning', 'sociocultural-learning'),     # statistical mediation, not Vygotskian mediated learning
    ('Educational technology developers', 'educational-technology-developers'),  # a practice-section audience label, not prose
    # --- 2026-10-13, daily-scan batch: auto-applied links hand-reverted (one entry per revert) ---
    ('perceived learning', 'self-report-measures'),      # the construct measured, not the measure class
    ('hybrid regulation', 'self-regulated-learning'),    # human-AI shared regulation, not self-regulated learning
    # --- 2026-10-12, daily-scan batch: auto-applied links hand-reverted (one entry per revert) ---
    ('concepts', 'critical-thinking'),        # "links between concepts", not the thinking skill
    ('policies', 'educational-policy-ai'),    # a tutoring system's teaching policies, not institutional policy
    ('Portfolio', 'eportfolio'),              # a Portfolio of Measures, not portfolio assessment
    ('administration', 'administrator'),      # "business administration" students, not the role
    ('working memory', 'cognitive-psychology'),  # attention/working-memory load, not the concept
    ('memory', 'cognitive-psychology'),       # an LLM's memory and retrieval, not human cognition
    # --- 2026-10-11, weekly journal RSS batch: auto-applied links hand-reverted (one entry per revert) ---
    ('physical engagement', 'differential-effects-across-learner-groups'),  # an engagement strand, not a group-difference claim
    ('active engagement', 'active-learning'),            # an engagement dimension, not the pedagogy
    ('agentic engagement', 'agentic-ai'),                # Reeve's engagement construct, not agentic AI
    ('platforms', 'edtech-platform'),                    # generic platforms, not ed-tech products
    # --- 2026-10-09, daily-scan batch: auto-applied links hand-reverted (one entry per revert) ---
    ('diagnostics', 'learning-analytics'),            # model-output diagnostics, not learning analytics of students
    ('self-check', 'self-assessment'),                # the model's own self-check, not student self-assessment
    ('Scholarship of Teaching and Learning', 'ai-assisted-educational-research'),  # SoTL is a research practice, not AI-assisted research
    ('families', 'parents-and-families'),             # statistical families (Benjamini-Hochberg), not households
    # --- 2026-10-08, benchmark and detector papers ---
    ('evaluating AI', 'ai-ed-evaluation'),      # instructors evaluating a tool, not the research practice
    ('ethics statement', 'ethics'),             # a paper's compliance section, not the ethics concept
    # --- 2026-10-08, self-study competence paper: competence is measured separately ---
    ('AI competence', 'ai-literacy'),   # the study's own construct (AIFK + TDIU), not the literacy umbrella
    ('AI competencies', 'ai-literacy'),
    # --- 2026-10-08, daily-scan batch: false positives hand-reverted (one entry per revert) ---
    ('written reflection', 'feedback'),                       # a learner's reflection, not feedback
    ('chatbots', 'llm'),                                      # chatbot == conversational-ai, not the model
    ('learning agent', 'pedagogical-agent'),                  # an RL agent, not a pedagogical agent
    ('learning session', 'online-teaching-and-learning'),     # a session of use, not the modality
    # --- 2026-10-07, expert-consensus report: construct names linked to the wrong concept ---
    ('Epistemic Agency', 'agency'),            # a distinct epistemic construct, not agency in general
    ('Epistemic Metacognition', 'metacognition'),  # the epistemic variant, not metacognition in general
    # --- 2026-10-07, teacher-PD intervention page: false positives hand-reverted ---
    ('AI competency', 'ai-literacy'),                 # a teacher competency, not student AI literacy
    ('technological-pedagogical knowledge', 'pedagogy'),  # a TPACK dimension, not the pedagogy concept
    ('stress', 'anxiety-and-stress'),
    ('assessment design', 'assessment-validity'),
    ('API processing', 'automated-assessment'),    # "batch API processing vs conversational review"
    ('grade', 'feedback'),                           # "rather than a grade" — a mark, not feedback
    ('errors on individual topics', 'hallucination-risk'),  # recurring item-level model errors, not hallucination
    ('research', 'research-methods-aied'),           # "a public research university"
    ('researchers', 'research-methods-aied'),        # "for researchers, the study argues"
    ('teaching', 'teacher-role'),                    # verb sense: "teaching feedback evaluation"
    ('evaluation', 'ai-ed-evaluation'),              # "peer and AI evaluation" != evaluating AI
    ('ai evaluation', 'ai-ed-evaluation'),
    ('sense of achievement', 'learning-gains'),      # a felt sense, not a measured outcome
    ('feeling of achievement', 'learning-gains'),
    ('feelings of achievement', 'learning-gains'),
    ('bilingual', 'multilingual-learning'),          # prompt language, not learner population
    ('transparency', 'explainable-ai'),              # institutional transparency, not XAI
    ('engagement', 'student-engagement'),
    ('prior knowledge that', 'prior-knowledge'),      # evaluator awareness of AI use, not academic prior knowledge
    ('engagement', 'student-engagement'),            # "active engagement with GenAI" (academics)
    ('active engagement', 'student-engagement'),
    ('situated', 'situated-learning'),               # adjectival: "identity is situated"
    ('framing ai', 'framing-ai-use-for-students'),   # teacher framing AI, not guidance design
    # --- 2026-09-14, batch of AJET/Q1 articles: false positives found in the
    # inline-link pass and hand-reverted on the pages (add one entry per revert) ---
    ('institutional', 'governance'),                 # "institutional vacuum/culture/guidance"
    ('mediation', 'sociocultural-learning'),         # statistical/boundary mediation
    ('affective', 'affective-computing'),            # affect as a dimension, not the subfield
    ('domain-specific', 'discipline-specific-aied'), # adjective, not the discipline page
    ('cognitive load', 'cognitive-offloading'),      # CLT construct, not offloading
    ('assessment literacy', 'assessment-validity'),  # literacy, not validity evidence
    ('federated', 'learning-analytics'),            # federated learning, not learning analytics
    ('early-warning model', 'equity-in-ai-education'),  # a predictor, not an equity page

    # --- 2026-09-22, Digital Promise framework ingest: false positives hand-reverted ---
    ('edtech', 'edtech-platform'),                   # "edtech frameworks" = the field, not the platform layer
    ('instructional designers', 'stakeholders'),      # readership noun, not the stakeholder page
    ('questionnaire', 'self-report-measures'),        # a vendor-review question list, not a research instrument
    # --- 2026-09-22, four-paper ingest: false positives hand-reverted ---
    ('evaluations', 'ai-ed-evaluation'),              # students' appraisals, not evaluating an intervention
    ('over-reliance', 'cognitive-offloading'),        # the overreliance problem, not the CLT construct
    ('model families', 'parents-and-families'),       # model families, not households
    ('model family', 'parents-and-families'),
    ('miscalibration', 'trust-calibration'),          # grade-band calibration error, not trust calibration
    # --- 2026-09-22, Bower typology ingest: false positives hand-reverted ---
    ('biases', 'bias-mitigation'),                   # "the criteria build in its biases", not mitigation
    ('professional education', 'professional-training'),  # educator networks, not training programs
    # --- 2026-09-18, PsyArXiv preprint batch: false positives hand-reverted ---
    ('self-confidence', 'self-efficacy'),            # model token confidence, not the learner trait
    ('stem', 'stem-education'),                      # survey item stem, not the subject area
    ('embedding', 'llm'),                            # vector embedding, not the model
    ('motive families', 'parents-and-families'),     # "families" as a group of constructs
    ('task-switching preference', 'cognitive-offloading'),  # a distinct scale, not offloading
    ('embodiment', 'embodied-learning'),             # "an embodiment of AI" = physical instantiation
    ('systems biology', 'biology-education'),        # discipline named as an analogy
    # --- 2026-09-18 review, chunk 2 (compound senses; the bare tokens go to the
    # report-only denylist instead, so their longer aliases still auto-apply) ---
    ('oral assessment', 'speech-and-voice-technologies'),   # invigilated oral exams
    ('clinical education', 'medical-education'),            # law-school clinical teaching
    ('cognitive governance', 'governance'),                 # who does the cognitive work
    ('traffic regulation', 'regulation'),
    # --- 2026-09-18 review, chunk 4 (pages the timed-out agents had partly done) ---
    ('regulation of cognitive processes', 'regulation'),
    ('benchmarking', 'benchmark'),                        # institutional benchmarking
    ('benchmark against which', 'benchmark'),             # a reference point
    ('learning paths', 'recommender-systems-and-learning-paths'),  # curated resource tracks
    ('implementation scaffolding', 'scaffolding'),
    ('accessibility and reach', 'accessibility'),         # ease-of-access sense
    ('mathematics or code', 'math-education'),            # formal-verification domain
    ('physics playground', 'physics-education'),          # product name
    ('research methods in psychology', 'research-methods-aied'),   # course title
    ('sparse ethical reporting', 'ethics'),               # procedural ethics reporting
    ('human cognition', 'cognitive-psychology'),          # normative claim about cognition
    ('agentic acts', 'agentic-ai'),                       # human agency
    ('application families', 'parents-and-families'),
    ('language-model families', 'parents-and-families'),
    ('families of intervention', 'parents-and-families'),
    ('effort regulation', 'regulation'),                  # learner self-regulation
    ('computer science literature', 'cs-education'),      # the CS domain, not CS teaching
    ('prompting a model', 'prompt-engineering'),          # verb sense
    # --- 2026-09-18, review of the auto-applied pass on that day's 153 pages ---
    # chunk 1 and 3 findings. Phrase-level spans only: the bare words
    # (families, mathematics, examination, formative, prompting, ethics, benchmark,
    # simulation, autonomy, agentic, humanities, administration, self-regulation)
    # have legitimate senses elsewhere and stay report-only via AUTO_APPLY_DENYLIST.
    ('biological', 'biology-education'),                 # "biological primary communication"
    ('gender composition', 'writing-education'),         # sample demographics
    ('music composition', 'writing-education'),
    # --- 2026-10-03, AI-persistence/learning-impact ingest: three false positives
    # hand-reverted in the inline-link pass (one entry per revert) ---
    ('its composition', 'writing-education'),   # "its composition shifted" - makeup, not writing
    ('benchmark their', 'benchmark'),           # verb sense: "the authors benchmark their effect"
    ('stress that', 'anxiety-and-stress'),      # verb sense: "they stress that this loop is..."
    ('degree apprenticeship', 'sociocultural-learning'),  # a UK study model, not learning theory
    ('education policy institute', 'educational-policy-ai'),  # HEPI, a proper noun
    ('equitable learning', 'inclusive-learning'),    # equity, not inclusion/UDL
    ('teacher descriptions', 'teacher-role'),    # a data label in a statistic, not the role
    ('interpretability', 'explainable-ai'),        # score interpretability, not XAI
    ('transfer to other proficiency scales', 'transfer-of-learning'),  # measurement transfer
    ('measurement model', 'educational-measurement'),  # the PLS-SEM model, not measurement theory
    ('curriculum designers', 'curriculum-design'),      # an audience label in the practice section
    ('prompting the student', 'prompt-engineering'),    # an agent nudging a learner, not prompt design
    ('teacher-and-student', 'teacher-role'),           # a stakeholder pairing count, not a role claim
    ('curriculum developer', 'curriculum-design'),      # a stakeholder role in a list, not the design process
    ('self-regulation', 'regulation'),                   # learner SRL, not AI regulation
    ('self-regulatory', 'regulation'),                   # "self-regulatory function"
    ('social regulation', 'regulation'),                 # co-regulation
    ('general data protection regulation', 'regulation'),# inside the statutory name
    ('ethics approval', 'ethics'),                       # procedural research review
    ('ethical approval', 'ethics'),
    ('ethics committee', 'ethics'),
    ('ethics review', 'ethics'),
    ('eligibility administration', 'administrator'),      # a process, not the role
    ('prompting debriefing', 'prompt-engineering'),       # verb sense
    ('peer review', 'peer-assessment'),                   # manuscript review
    ('cognitive pretesting', 'retrieval-spacing-interleaving'),  # item testing
    ('formative, multidomain', 'formative-assessment'),   # psychometric sense
    ('programme as formative', 'formative-assessment'),   # developmental sense
    # --- 2026-10-07, seven-paper daily scan: false positives hand-reverted ---
    ('causal reasoning', 'critical-thinking'),      # a reasoning dimension, not critical thinking
    ('human judgment', 'teacher-role'),             # human judgment in general, not the role
    ('fact-checking', 'hallucination-risk'),        # a screen-the-output activity, not hallucination
    ('process mining', 'learning-analytics'),       # BPM process mining, not learning analytics
    ('information-systems', 'theories-and-frameworks'),  # a field reference, not the framework page
    ('design elements', 'curriculum-design'),       # AI agents as design elements, not curriculum design
    ('technology adoption', 'technology-acceptance-model'),  # practice, not the model
    ('adaptive system', 'adaptive-learning'),             # complex adaptive system
    ('digital literacy', 'ai-literacy'),                  # distinct construct
    ('professional identity', 'learner-identity'),        # staff identity, not learners
    ('direct examination', 'summative-assessment'),       # "examination" = scrutiny
    ('tactile examination', 'summative-assessment'),      # clinical exam
    ('embodied ai', 'embodied-learning'),
    ('embodied understanding', 'embodied-learning'),
    ('technologies and resources', 'ai-technologies'),    # generic institutional tech
    ('mathematics professor', 'math-education'),          # subject expert
    ("teacher's name", 'teacher-role'),
    ('format families', 'parents-and-families'),          # "families" as sets
    ('technical families', 'parents-and-families'),
    ('model families', 'parents-and-families'),
    ('offline and online families', 'parents-and-families'),
    ('design learning', 'design-education'),              # verb phrase
    ('routine activity theory', 'activity-theory-aied'),  # criminology theory
    ('ai-mediated learning', 'sociocultural-learning'),   # not Vygotskian mediation
    ('role-playing as the teacher', 'teacher-role'),      # attack persona
    ('policymakers', 'stakeholders'),                     # role, not the concept page
    ('young children', 'early-childhood-elementary-ai-education'),  # advertising audience
    ('biological communication', 'biology-education'),  # non-educational sense
    ('medicine', 'medical-education'),               # the field, not the education of its practitioners
    ('assessment literacy', 'evaluative-judgment'), # literacy, not the judgement construct
    ('adoption', 'technology-acceptance-model'),     # bare uptake, not the model family
    ('practice', 'teacher-role'),                    # "their future practice"
    # --- 2026-09-15, arXiv/EdArXiv batch: false positives found in the
    # inline-link pass and hand-reverted on the new article pages ---
    ('from scratch', 'cs-education'),                # "idea generation from scratch"
    ('self-examination', 'summative-assessment'),    # the tool's own name, not an exam
    ('examination-board', 'summative-assessment'),   # awarding-body criteria, not the construct
    ('clinical', 'medical-education'),               # "clinical language", not medical teaching
    ('inclusion', 'inclusive-learning'),             # inclusion/exclusion criteria
    ('learning outcomes', 'learning-gains'),         # ILO construct, not measured gains
    # --- 2026-09-17, psychology-assessment case study: false positives hand-reverted ---
    ('language acquisition', 'language-learning'),    # a paper title, not the learner population
    ('methodological', 'research-methods-aied'),      # adjective, not the methods field
    ('scaffold', 'scaffolding'),                      # verb sense ("can scaffold belonging")
    ('authorship', 'academic-integrity'),            # authorship as attribution, not misconduct
    ('science', 'science-education'),                # bare "science" as a domain word
    ('deep learning', 'machine-learning'),           # deep learning as a model class, not ML page
    ('predictive modeling', 'machine-learning'),
    ('safety', 'pedagogical-safety'),
    ('dashboard design', 'learning-design'),
    ('gaming', 'game-based-learning'),               # cultural references, not games in teaching
    ('interdisciplinary education', 'discipline-specific-aied'),
    ('teacher agency', 'teacher-role'),
    ('proctoring', 'academic-integrity'),
    ('construct-equivalent', 'authentic-assessment'),
    ('cognitive science', 'cognitive-psychology'),
    ('fading', 'scaffolding'),
    ('socio-technical lens', 'sociocultural-learning'),
    ('programme-wide assessment redesign', 'governance'),
    ('fairness', 'bias-mitigation'),
    ('curricular', 'curriculum-design'),             # "co-curricular STEM program", "curricular assumptions"
    ('plagiarism-detection', 'academic-integrity'),  # surveillance/detection, not academic misconduct policy
    ('cognitive work', 'cognitive-offloading'),      # "divide cognitive work", not offloading
    ('policy research', 'research-methods-aied'),    # the field of policy research, not method guidance
    ('teacher preparation', 'teacher-role'),         # preparation programmes, not the role page
    ('teacher-facing', 'teacher-role'),              # adjectival: "teacher-facing interactions"
    ('baseline prompt', 'prompt-engineering'),       # a task prompt, not a prompting technique
    ('cognitive effort', 'cognitive-offloading'),    # experienced effort, not offloading
    ('supervised learning', 'machine-learning'),     # "human-supervised learning partners"
    ('researcher', 'research-methods-aied'),         # a role in a role list

    # --- 2026-09-16, arXiv batch: false positives auto-applied and hand-reverted ---
    ('self-governance', 'governance'),               # governance of one's own AI use, not institutional governance
    ('data analytics', 'learning-analytics'),        # a course subject, not the field
    ('data-analytics', 'learning-analytics'),
    ('examination systems', 'summative-assessment'), # proctored exam infrastructure, not the assessment construct
    ('ai systems', 'ai-technologies'),               # generic 'conversational AI systems'
    ('instructor autonomy', 'agency'),               # teacher autonomy, not the agency construct
}

def load_registry_aliases(wiki):
    """Alias table from the wiki's concept registry (single source of truth).

    Falls back to the embedded EMBEDDED_ALIASES copy when the registry (or
    PyYAML) is unavailable, so the scanner still works when copied standalone.
    """
    path = os.path.join(wiki, 'concepts.registry.yaml')
    if not os.path.exists(path):
        print(f"note: {path} not found — using the embedded alias table", file=sys.stderr)
        return EMBEDDED_ALIASES
    try:
        import yaml
    except ImportError:
        print("note: PyYAML missing — using the embedded alias table", file=sys.stderr)
        return EMBEDDED_ALIASES
    with open(path, encoding='utf-8') as fh:
        reg = yaml.safe_load(fh) or {}
    return {slug: (entry.get('aliases') or []) for slug, entry in (reg.get('concepts') or {}).items()}


def build_term2slug(concepts, slug):
    term2slug = {}
    for tgt, terms in ALIASES.items():
        if tgt not in concepts:
            continue
        for t in terms:
            tl = t.lower().strip()
            if len(tl) >= 4:
                term2slug[tl] = tgt
    for tgt, title in concepts.items():
        term2slug[tgt.lower()] = tgt
        if title.lower() not in term2slug and len(title) >= 4:
            term2slug[title.lower()] = tgt
    return term2slug

def line_has_heading_at(nar, pos):
    # True if the line containing pos starts with '#' (heading line) — such
    # positions must never be linked.
    ls = nar.rfind('\n', 0, pos) + 1
    le = nar.find('\n', pos)
    le = len(nar) if le == -1 else le
    return nar[ls:le].lstrip().startswith('#')

def context_rejected(nar, s, e, tgt, page=None):
    """True if a REJECT_PAIRS phrase *covering this span* maps to the same slug.

    A rejected phrase can be longer than the term that matched it: with
    ('sense of achievement', 'learning-gains') rejected, the bare term 'achievement'
    still matches inside "a sense of achievement" and would otherwise be reported (or
    linked) as if it were the outcome sense. Checking the surrounding span makes the
    reject list work no matter which of the two terms the scanner happened to match.
    """
    for term, slug in REJECT_PAIRS:
        if slug != tgt:
            continue
        if page and (page, term, tgt) in ALLOW_PAIRS:
            continue
        for m in re.finditer(r'(?<![a-zA-Z])' + re.escape(term) + r'(?![a-zA-Z])', nar, re.I):
            if m.start() <= s and e <= m.end():
                return True
    return False

def find_mentions(nar, slug, concepts, apply_mode=False):
    term2slug = build_term2slug(concepts, slug)
    linked = set(re.findall(r'\[\[([^\]|]+)', nar))
    found = {}
    claimed = []  # (start, end) char ranges already accepted by a longer term
    for term in sorted(term2slug, key=lambda x: -len(x)):
        tgt = term2slug[term]
        if tgt == slug or tgt in linked:
            continue
        if (term, tgt) in REJECT_PAIRS and (slug, term, tgt) not in ALLOW_PAIRS:
            # Known semantic false positive: record it for the report, never link it.
            for m in re.finditer(r'(?<![a-zA-Z])' + re.escape(term) + r'(?![a-zA-Z])', nar, re.I):
                if line_has_heading_at(nar, m.start()) or is_in_link(nar, m.start()):
                    continue
                REJECTED_HITS.append((term, tgt))
                break
            continue
        if apply_mode and term in AUTO_APPLY_DENYLIST:
            continue
        for m in re.finditer(r'(?<![a-zA-Z])' + re.escape(term) + r'(?![a-zA-Z])', nar, re.I):
            if line_has_heading_at(nar, m.start()):
                continue
            if is_in_link(nar, m.start()):
                continue
            s, e = m.start(), m.end()
            if context_rejected(nar, s, e, tgt, slug):
                REJECTED_HITS.append((term, tgt))
                break
            # Skip if this match overlaps a range already claimed by a longer term
            # (e.g. "pedagogical" inside "pedagogical agent", "ai" inside "ai tutor").
            # Without this, two overlapping links get applied and mangle the text.
            if any(not (e <= cs or s >= ce) for cs, ce in claimed):
                break
            claimed.append((s, e))
            found.setdefault(tgt, []).append((term, m.start()))
            break  # first occurrence only
    return found

def apply_links(path, slug, concepts, dry_run=True):
    txt = open(path, encoding='utf-8').read()
    if not txt.startswith('---'):
        return 0, [], txt
    parts = txt.split('\n---\n', 1)
    if len(parts) < 2:
        return 0, [], txt
    fm, body = parts[0] + '\n---\n', parts[1]
    # Narrative ends at the first Connected section OR the Citation section, whichever
    # comes first: pages written from 2026-09-27 have no Connected sections, and the
    # citation line must never be inline-linked either way.
    m = re.search(r'\n## (?:Connected|Citation)', body)
    nar_end = m.start() if m else len(body)
    nar = body[:nar_end]
    tail = body[nar_end:]
    found = find_mentions(nar, slug, concepts, apply_mode=not dry_run)
    # apply replacements from END to START to keep positions valid
    edits = []
    for tgt, occs in found.items():
        term, pos = occs[0]
        # re-check not in link in the live nar
        if is_in_link(nar, pos):
            continue
        # determine display: use the actual matched text preserving case
        match = re.match(r'(?<![a-zA-Z])' + re.escape(term) + r'(?![a-zA-Z])', nar[pos:], re.I)
        disp = match.group(0) if match else term
        new = f'[[{tgt}|{disp}]]' if disp.lower() != tgt.lower() else f'[[{tgt}]]'
        edits.append((pos, len(term), new, disp, tgt))
    edits.sort(key=lambda e: -e[0])
    if dry_run:
        return len(edits), edits, txt
    for pos, length, new, disp, tgt in edits:
        nar = nar[:pos] + new + nar[pos+length:]
    open(path, 'w', encoding='utf-8').write(fm + nar + tail)
    return len(edits), edits, txt

_WIKI = None
_CONCEPTS = None
_DRY = True


def _init_worker(wiki, concepts, dry):
    global _WIKI, _CONCEPTS, _DRY, ALIASES
    _WIKI, _CONCEPTS, _DRY = wiki, concepts, dry
    # Re-load rather than rely on fork inheritance, so the pool also works under a
    # start method that does not copy the parent's globals.
    ALIASES = load_registry_aliases(wiki)


def _scan_page(task):
    slug, d = task
    path = os.path.join(content_base(_WIKI), d, f'{slug}.md')
    del REJECTED_HITS[:]
    try:
        n, edits, _ = apply_links(path, slug, _CONCEPTS, dry_run=_DRY)
    except Exception as e:
        return slug, d, 0, [], [], str(e)
    return slug, d, n, edits, sorted(set(REJECTED_HITS)), None


def _report(slug, n, edits, rejected, error, apply_mode, total):
    if error:
        print(f"ERROR {slug}: {error}")
        return
    if apply_mode:
        if n:
            print(f"  {slug}: applied {n} link(s)")
            total[0] += n
        return
    if edits:
        print(f"\n=== {slug} ===")
        for pos, length, new, disp, tgt in edits:
            print(f"  -> [[{tgt}]]  from: {disp}")
    if rejected:
        print(f"  (suppressed by REJECT_PAIRS: " +
              ', '.join(f"'{t}'->{g}" for t, g in rejected) + ")")


def main():
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(1)
    wiki = sys.argv[1]
    global ALIASES
    ALIASES = load_registry_aliases(wiki)
    concepts = load_concepts(wiki)
    args = sys.argv[2:]
    apply_mode = '--apply' in args
    args = [a for a in args if a != '--apply']
    jobs_wanted = None
    positional = []
    i = 0
    while i < len(args):
        a = args[i]
        if a in ('-j', '--jobs'):
            jobs_wanted = int(args[i + 1])
            i += 2
            continue
        m = re.fullmatch(r'-j(\d+)', a)
        if m:
            jobs_wanted = int(m.group(1))
            i += 1
            continue
        positional.append(a)
        i += 1
    args = positional
    pages = []
    if args and args[0] == '--all':
        base = content_base(wiki)
        for d in ['articles', 'concepts', 'faqs', 'resources']:
            dd = os.path.join(base, d)
            if not os.path.isdir(dd):
                continue
            for f in os.listdir(dd):
                if f.endswith('.md'):
                    pages.append((f[:-3], d))
    else:
        for s in args:
            base = content_base(wiki)
            for d in ['articles', 'concepts', 'faqs', 'resources']:
                if os.path.exists(os.path.join(base, d, f'{s}.md')):
                    pages.append((s, d))
                    break
            else:
                print(f"(skip {s}: not found)")
    # The scan is one page per 0.6 s of pure CPU, so the corpus splits cleanly across
    # processes. Small page sets stay serial: pool start-up costs more than the work.
    workers = jobs_wanted or (min(16, os.cpu_count() or 1) if len(pages) >= 32 else 1)
    workers = max(1, min(workers, len(pages) or 1))
    total_applied = [0]
    if workers > 1:
        ctx = mp.get_context('fork') if 'fork' in mp.get_all_start_methods() else mp.get_context()
        with ctx.Pool(workers, initializer=_init_worker,
                      initargs=(wiki, concepts, not apply_mode)) as pool:
            chunk = max(1, len(pages) // (workers * 8))
            for slug, d, n, edits, rejected, err in pool.imap(_scan_page, pages, chunksize=chunk):
                _report(slug, n, edits, rejected, err, apply_mode, total_applied)
    else:
        _init_worker(wiki, concepts, not apply_mode)
        for task in pages:
            slug, d, n, edits, rejected, err = _scan_page(task)
            _report(slug, n, edits, rejected, err, apply_mode, total_applied)
    if apply_mode:
        print(f"\nTotal links applied across {len(pages)} page(s): {total_applied[0]}")

if __name__ == '__main__':
    main()
