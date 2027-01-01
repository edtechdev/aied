/**
 * Explainer videos, hosted on YouTube and embedded on the pages they explain.
 *
 * These are a different medium from the episodes: one narrator, no dialogue, the
 * same research written as a script. They live here as data rather than as a
 * collection because a video has no page of its own -- it is a thing a page shows,
 * not a destination -- and because the metadata has to be pinned: the title, the
 * runtime and the id are read from YouTube by hand and checked at build time, so a
 * video that gets renamed or removed upstream shows up as a broken build rather than
 * as a hole in a page.
 *
 * Each entry names the pages it belongs to, and each of those pages names the video
 * back in `connected_videos`. The build fails if only one side says so.
 */

export interface Video {
  /** Stable id used in frontmatter and in Connected Videos anchors. */
  slug: string;
  /** The YouTube id; the embed URL is built from it. */
  youtubeId: string;
  title: string;
  /** One sentence, shown under the title in the Connected Videos list. */
  summary: string;
  seconds: number;
  concepts: string[];
  faqs: string[];
  /** Resource pages that show the video; the same bidirectional rule applies. */
  resources: string[];
  /** Article pages that show the video, for a paper the video explains. */
  articles: string[];
}

export const VIDEOS: Video[] = [
  {
    slug: 'rethinking-ai-in-education',
    youtubeId: 'BcrzLIAyEIY',
    title: 'Rethinking AI in Education',
    summary:
      'Why the question is not whether students use AI but whether the use leaves them able to do the work without it.',
    seconds: 528,
    concepts: ['framing-ai-use-for-students'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'rethinking-academic-integrity',
    youtubeId: '16rc2Y9h0GM',
    title: 'Rethinking Academic Integrity',
    summary:
      'Detection, proctoring and false positives among students writing in a second language, and what a defensible integrity policy looks like instead.',
    seconds: 422,
    concepts: ['academic-integrity'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'ai-myths-in-education',
    youtubeId: 'rrLTrG0Z5Kk',
    title: 'AI Myths in Education',
    summary:
      'The beliefs that survive contact with the evidence: that AI makes students smarter, that it democratizes learning, that detectors work.',
    seconds: 589,
    concepts: ['misconceptions'],
    faqs: ['addressing-common-misconceptions-ai-education'],
    resources: [],
    articles: [],
  },
  {
    slug: 'cognitive-offloading-vs-surrender',
    youtubeId: 'k2V5gaQ3jLc',
    title: 'Cognitive Offloading vs Cognitive Surrender',
    summary:
      'Where handing a task to a tool stops being a trade-off and starts being an abdication, and what that distinction asks of an assignment.',
    seconds: 382,
    concepts: ['cognitive-offloading', 'cognitive-surrender'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'ai-as-pedagogical-partner',
    youtubeId: 'XRZ-vINuSMg',
    title: 'AI as Pedagogical Partner',
    summary:
      'Agents that plan, simulate and interrupt: what changes when the system acts over time rather than answering once.',
    seconds: 531,
    concepts: ['agentic-ai'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'agentic-ai-overview',
    youtubeId: 'fB-vaGb0nxg',
    title: 'Agentic AI  Overview',
    summary:
      'A walkthrough of what makes an AI system agentic — goals, tools and memory over time — and where that stops being a better chatbot and starts being a different relationship with the work.',
    seconds: 571,
    concepts: ['agentic-ai'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'a-new-ai-literacy',
    youtubeId: 'Vn_4vBLp-4s',
    title: 'A New AI Literacy',
    summary:
      'Why prompt skill is the least interesting part of AI literacy, and evaluative judgment the most.',
    seconds: 516,
    concepts: ['ai-literacy'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'redefining-educator-roles',
    youtubeId: 'KbZch_iR_Go',
    title: 'Redefining Educator Roles',
    summary:
      'What a teacher is for once the explanation, the practice set and the feedback can all be generated.',
    seconds: 526,
    concepts: ['teacher-role'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'applying-aied-research',
    youtubeId: 'RZzS0_cBsGI',
    title: 'Applying AI in Education Research',
    summary:
      'How to read an AI-in-education claim before acting on it: what was compared, what was measured, who was studied, and whether the tool still exists in the form that was studied.',
    seconds: 443,
    concepts: ['interpreting-and-applying-aied-research'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'educators-ai-evolution',
    youtubeId: '7WzPfB9goI4',
    title: "Educator's AI Evolution",
    summary:
      'How faculty development moves educators from sole knowledge provider to orchestrator of a human-AI classroom, and why the 40% overconfidence gap makes that shift hard.',
    seconds: 360,
    concepts: ['educational-development'],
    faqs: ['faculty-development-ai'],
    resources: [],
    articles: [],
  },
  {
    slug: 'ai-misuse-to-collaboration',
    youtubeId: 'QN1Cdrdk1mM',
    title: 'AI Misuse to Collaboration',
    summary:
      'Why detectors and bans fail to reduce AI misuse, and how redesigning tasks around evaluative judgment turns the tool from a shortcut into a collaborator.',
    seconds: 445,
    concepts: ['reducing-ai-misuse'],
    faqs: ['reduce-ai-cheating'],
    resources: [],
    articles: [],
  },
  {
    slug: 'ai-adapted-learning-designer',
    youtubeId: 'lFKVCJm8C0A',
    title: 'AI Adapted Learning Designer',
    summary:
      'How generative AI reshapes instructional design: desirable difficulties, productive failure and process-based assessment instead of frictionless output.',
    seconds: 507,
    concepts: ['learning-design'],
    faqs: ['designing-ai-into-learning'],
    resources: [],
    articles: [],
  },
  {
    slug: 'reality-of-ai-in-ed-research',
    youtubeId: 'euXQbnRgHKc',
    title: 'Reality of AI in Ed Research',
    summary:
      'The recurring limits behind overstated AI-education headlines: the performance illusion, the measurement crisis and the generalization trap.',
    seconds: 486,
    concepts: ['limitations-in-aied-research'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'does-ai-make-you-a-better-writer',
    youtubeId: 'oEQYpV0p5Cc',
    title: 'Does A.I. Make You a Better Writer? What the Research Says | David Deming',
    summary:
      'David Deming, Danoff Dean of Harvard College, on what the research says about AI and writing — when it helps, when it offloads the thinking, and what the evidence does and does not show.',
    seconds: 1875,
    concepts: ['writing-education'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'why-students-use-ai',
    youtubeId: 'A0Y8oG0U_e0',
    title: 'Why Students Use AI',
    summary:
      'A reading of the Klarin et al. evidence that adolescents with more everyday executive-functioning difficulties come to prefer generative AI for schoolwork, and why that may be compensation rather than habit risk.',
    seconds: 450,
    concepts: ['executive-function'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'edrys-lite-ai-agent-remote-lab',
    youtubeId: 'IEkxwEfK3rs',
    title: 'Build a Remote Arduino Lab With an AI Agent – edrys-dev Demo',
    summary:
      'A demo of the edrys-Lite development server: an AI agent builds a real Arduino lab from a short description, writes a new LED control module, and gives students a tutor that hints rather than solves.',
    seconds: 276,
    concepts: [],
    faqs: [],
    resources: ['edrys-lite'],
    articles: [],
  },
  {
    slug: 'liascript-hello',
    youtubeId: 'rbqm6MN0We4',
    title: 'Hello LiaScript - English (original)',
    summary:
      'LiaScript introducing itself inside one of its own courses: video comments, slides, quizzes and runnable code written in plain Markdown.',
    seconds: 178,
    concepts: [],
    faqs: [],
    resources: ['liascript'],
    articles: [],
  },
  {
    slug: 'meet-snorkl-instant-feedback',
    youtubeId: 'dd-0Tc_uyoo',
    title: 'Meet Snorkl: Instant Feedback on Student Thinking',
    summary:
      'The company\'s short tour: students record spoken and drawn explanations, the AI responds to the reasoning in them, and the teacher sees the class at a glance.',
    seconds: 75,
    concepts: [],
    faqs: [],
    resources: ['snorkl'],
    articles: [],
  },
  {
    slug: 'openmaic-one-click-classroom',
    youtubeId: 'yfvdfNVwh-Y',
    title: 'OpenMAIC: Turn Any Topic Into an AI Classroom in One Click',
    summary:
      'A one-click walkthrough of OpenMAIC: a topic goes in, and a multi-agent classroom with AI teachers and classmates comes out.',
    seconds: 822,
    concepts: [],
    faqs: [],
    resources: ['openmaic'],
    articles: [],
  },
  {
    slug: 'deeptutor-ollama-lifelong-tutoring',
    youtubeId: '9l5S0vMTISU',
    title: 'DeepTutor + Ollama: Lifelong Personalized Tutoring with AI',
    summary:
      'A hands-on local tutorial that installs DeepTutor against Ollama and works through a tutoring session, with the learner memory left inspectable.',
    seconds: 722,
    concepts: [],
    faqs: [],
    resources: ['deeptutor'],
    articles: [],
  },
  {
    slug: 'deeptutor-open-source-tutor-checks-work',
    youtubeId: 'kmxC_jS3HtE',
    title: 'DeepTutor: The Open-Source Tutor That Checks Your Work',
    summary:
      'A walkthrough of DeepTutor as an open-source AI tutor: document-grounded answers, validated quizzes, mastery-gated paths and a learner memory readable as files, plus where the evaluation stops.',
    seconds: 822,
    concepts: [],
    faqs: [],
    resources: ['deeptutor'],
    articles: ['zhao-deeptutor-agentic-personalized-tutoring-2026'],
  },
  {
    slug: 'learnharness-agent-harness',
    youtubeId: 'nfTDljFG2g0',
    title: 'Agent Harness for Learning Things',
    summary:
      'A walkthrough of one person\'s whole system for learning with AI -- goal, model of understanding, teaching, probing, practice -- then a live session in LearnHarness.',
    seconds: 1357,
    concepts: [],
    faqs: [],
    resources: ['learnharness'],
    articles: [],
  },
  {
    slug: 'learnharness-github-explained',
    youtubeId: 'JHiMDvnFQIw',
    title: 'LearnHarness GitHub Explained: How Deterministic AI Tutoring Forces Active Learning',
    summary:
      'A walkthrough of LearnHarness\'s repository and design: a deterministic state machine that probes, plans, teaches and requires learners to explain before advancing, with local sessions, knowledge-graph extraction and the API cost of continuous auditing.',
    seconds: 420,
    concepts: [],
    faqs: [],
    resources: ['learnharness'],
    articles: [],
  },
  {
    slug: 'omniedu-explained',
    youtubeId: '-tcxhpEET8s',
    title: 'Teaching AI Models to Be Tutors | OmniEdu Explained (arXiv 2609.23088)',
    summary:
      'A paper walkthrough of OmniEdu: models at 4B, 9B and 27B fine-tuned on education data organized by skill, so a model can map a question to the curriculum, see where a student is stuck and give the next hint.',
    seconds: 392,
    concepts: [],
    faqs: [],
    resources: ['omniedu'],
    articles: ['omniedu-open-educational-foundation-models-2026'],
  },
  // The explainer counterparts to episodes 13-16, uploaded 2026-12-02. Each one is the
  // episode's argument written as a single-narrator script, so it belongs on the same
  // pages the episode was attached to rather than on a page of its own.
  {
    slug: 'ai-in-the-feedback-loop',
    youtubeId: 'csTJRtNeatQ',
    title: "AI in the Feedback Loop",
    summary:
      'Where instant feedback helps and where it takes the learning away: a meta-analytic effect of g = 1.27 for volume and speed, a third of one tutor\'s hints too vague or too complete, and the relational cost of a comment that reads as machine-made.',
    seconds: 528,
    concepts: ['feedback', 'feedback-literacy', 'ai-feedback-quality', 'self-regulated-learning'],
    faqs: ['ai-feedback-at-scale', 'ai-bias-fairness-education'],
    resources: [],
    articles: [],
  },
  {
    slug: 'authentic-assessment-ai',
    youtubeId: 'ljYxl6YQnuM',
    title: "Authentic Assessment & AI",
    summary:
      'Why a realistic task stopped being proof of learning once a model could do the task, and what process evidence -- drafts, a timeline, a five-minute defense -- buys back.',
    seconds: 494,
    concepts: ['authentic-assessment', 'process-oriented-assessment', 'evaluative-judgment', 'assessment-validity'],
    faqs: ['redesign-assessment-ai-era', 'ai-multilingual-learners'],
    resources: [],
    articles: [],
  },
  {
    slug: 'critiques-of-ai-in-education',
    youtubeId: 'OZDB51jItfA',
    title: "Critiques of AI in Education",
    summary:
      'The critique in one pass: learnification, semantic transduction and the pincer of higher expectations with tighter surveillance, and why refusal is a literacy worth teaching.',
    seconds: 515,
    concepts: ['critiques-of-ai-in-education', 'philosophy-of-ai-in-education', 'critical-pedagogy', 'agency', 'sustainability'],
    faqs: [],
    resources: [],
    articles: [],
  },
  {
    slug: 'demystifying-ai-grading',
    youtubeId: '64A1vUAJXsY',
    title: "Demystifying AI Grading",
    summary:
      'How automated grading actually behaves: agreement with human markers that collapses away from the middle, a prompt injection that turned a fail into a pass, and confidence-aware routing that keeps a person on the uncertain fifth.',
    seconds: 544,
    concepts: ['automated-assessment', 'automated-essay-scoring', 'assessment-validity', 'human-in-the-loop-ai', 'equity-in-ai-education'],
    faqs: ['ai-grading-fairness-reliability', 'ai-feedback-at-scale'],
    resources: [],
    articles: [],
  },
  {
    slug: 'ai-performance-gap',
    youtubeId: 'WXisGgW9pmk',
    title: "AI Performance Gap",
    summary:
      'Why a 48 percent practice gain can sit on top of a 17 percent exam drop: the trials behind the performance gap, and what an assignment has to ask for so the struggle, not the output, is what counts.',
    seconds: 563,
    concepts: ['learning-gains'],
    faqs: ['does-ai-help-students-learn', 'study-with-ai'],
    resources: [],
    articles: [],
  },
  {
    slug: 'ai-in-ed-panic-to-policy',
    youtubeId: 'eHzM5HlgwQU',
    title: "AI in Ed Panic to Policy",
    summary:
      'How AI policy descends from institution to instructor to student, why detectors cannot carry it, and why the assignment decides whether a policy was needed.',
    seconds: 532,
    concepts: ['educational-policy-ai'],
    faqs: ['institutional-ai-policy'],
    resources: [],
    articles: [],
  },
  // The explainer counterparts to episodes 19-20, uploaded 2026-12-17. They copy
  // the episodes' concept and FAQ lists so the same argument reaches the same pages.
  {
    slug: 'ai-in-education-equity',
    youtubeId: 'P19jTlDa_Uo',
    title: "AI in Education: Equity",
    summary:
      'Why universal access is not the same as equal benefit: free and premium models differ in accuracy, prior knowledge turns the same tutor into a debate partner or an answer key, and default lesson plans flatten culture.',
    seconds: 618,
    concepts: ['equity-in-ai-education', 'digital-divide', 'differential-effects-across-learner-groups', 'inclusive-learning', 'culturally-relevant-pedagogy', 'accessibility'],
    faqs: ['ai-inclusive-equitable-teaching', 'ai-disabled-neurodivergent-learners', 'ai-multilingual-learners'],
    resources: [],
    articles: [],
  },
  {
    slug: 'ai-tutor-buyers-guide',
    youtubeId: 'B6QDk_O9kN4',
    title: "AI Tutor Buyer's Guide",
    summary:
      'How to evaluate an AI tutor past the leaderboard: what static benchmarks miss, why simulated learners fold under pressure, and how to test the interface, the cost and the learning that remains when the tool is taken away.',
    seconds: 417,
    concepts: ['benchmark', 'ai-ed-evaluation', 'simulating-students', 'automation-bias'],
    faqs: ['choosing-and-testing-educational-ai-models', 'checking-whether-educational-ai-works', 'making-simulated-students-behave-like-learners'],
    resources: [],
    articles: [],
  },
  // The episode 22 explainers, uploaded 2026-12-22.
  {
    slug: 'stop-using-ai-detectors',
    youtubeId: 'S3ZWto-6Vyc',
    title: 'Stop Using AI Detectors',
    summary:
      'The full case against AI detectors: why they guess at style rather than authorship, why their scores swing on formatting and overflag multilingual and disabled writers, and what defensible assessment and policy should do instead.',
    seconds: 498,
    concepts: ['academic-integrity'],
    faqs: ['evidence-against-ai-detectors-education'],
    resources: [],
    articles: [],
  },
  {
    slug: 'why-education-cannot-depend-on-ai-detectors',
    youtubeId: 'M47PYnoMXxk',
    title: 'Why Education Cannot Depend on AI Detectors',
    summary:
      'A short brief on why AI detectors cannot carry misconduct findings, and why the alternative is evidence of learning rather than a detector score.',
    seconds: 111,
    concepts: ['academic-integrity'],
    faqs: ['evidence-against-ai-detectors-education'],
    resources: [],
    articles: [],
  },
  {
    slug: 'game-anything-better-stack',
    youtubeId: 'EqDY-DbARz8',
    title: 'Your Coding Agent Can Teach You Anything Now',
    summary:
      'A Better Stack walkthrough of Game-Anything: playing Objection! and Big-O Warehouse, showing how a coding agent turns a prompt into a rulebook and testing whether the game teaches what it claims.',
    seconds: 402,
    concepts: [],
    faqs: [],
    resources: ['game-anything'],
    articles: [],
  },
];

export const VIDEO_BY_SLUG = new Map(VIDEOS.map(v => [v.slug, v]));

/** Slugs only, for the frontmatter validator in content.config.ts. */
export const VIDEO_SLUGS = new Set(VIDEOS.map(v => v.slug));

export function youtubeWatchUrl(video: Video): string {
  return `https://www.youtube.com/watch?v=${video.youtubeId}`;
}

/**
 * hq720 is the 1280x720 still, so the poster is sharp on a retina screen. It is not
 * guaranteed by YouTube, but it exists for all seven videos here; hqdefault (480x360,
 * letterboxed) is the fallback if a future upload lacks it.
 */
export function youtubeThumbnailUrl(video: Video): string {
  return `https://i.ytimg.com/vi/${video.youtubeId}/hq720.jpg`;
}

/**
 * The build-time half of the relation: a page must name every video that names it,
 * and may not name a video that does not name it back. Called from the concept and
 * FAQ pages, which have the page's own frontmatter in hand.
 */
export function checkVideoPairing(
  pageSlug: string,
  folder: 'concepts' | 'faqs' | 'resources' | 'articles',
  named: string[],
): void {
  const sideOf = (v: Video) =>
    folder === 'concepts' ? v.concepts
    : folder === 'faqs' ? v.faqs
    : folder === 'resources' ? v.resources
    : v.articles;
  for (const slug of named) {
    const video = VIDEO_BY_SLUG.get(slug);
    if (!video) continue;
    const side = sideOf(video);
    if (!side.includes(pageSlug)) {
      throw new Error(
        `connected_videos on ${folder}/${pageSlug}.md names "${slug}", but that video lists [${side.join(', ')}]`,
      );
    }
  }
  for (const video of VIDEOS) {
    const side = sideOf(video);
    if (side.includes(pageSlug) && !named.includes(video.slug)) {
      throw new Error(
        `video "${video.slug}" names ${folder}/${pageSlug}, but that page does not name it in connected_videos`,
      );
    }
  }
}
