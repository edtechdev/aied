/**
 * Categories and membership for the FAQ index (`/aied/faq`).
 *
 * Categories are tags, not exclusive sections: a FAQ can appear under more than
 * one category, and the FAQ page lets readers search, filter by category and sort
 * the result. The `essentials` category is pinned first as the starting point.
 *
 * `legacyHeading` points at the heading key used by the existing
 * `sectionHeadings` maps in `src/i18n/pages/faq.<locale>.ts`, so localized labels
 * keep working after the categories were shortened. English uses `label` and
 * ignores the legacy heading.
 *
 * Two rules hold the registry in line:
 *
 * - Every FAQ page must appear exactly once. `tooling/scripts/check-faq-index.py`
 *   fails the build's gate list if a page is missing or listed twice, so a new
 *   FAQ cannot quietly vanish from the index.
 * - A slug with no page is dropped at render time rather than linked, so a
 *   deleted page leaves no dead entry.
 */

export interface FaqCategory {
  /** Stable key used by FAQ entries and client-side filtering. */
  key: string;
  /** Short English label shown on the filter pills and FAQ tags. */
  label: string;
  /** Optional longer English heading for the pinned essentials section. */
  heading?: string;
  /** English description used by the offline book and available to the page. */
  blurb?: string;
  /** Old section heading key in the locale `sectionHeadings` maps. */
  legacyHeading: string;
}

export const faqCategories: FaqCategory[] = [
  {
    key: 'essentials',
    label: 'Essentials',
    heading: 'Essential questions',
    blurb: 'Start with the main takeaways for your role, then explore individual findings, misconceptions and practices to reconsider.',
    legacyHeading: 'Start here',
  },
  {
    key: 'policy',
    label: 'Policy',
    blurb: 'For instructors writing the rules students will read, and for administrators and faculty developers setting them at program level.',
    legacyHeading: 'Course and institutional policy',
  },
  {
    key: 'course-design',
    label: 'Course design',
    blurb: 'For anyone deciding where AI enters a task, a semester or an online course, and for instructors who want the time back that AI was supposed to give them.',
    legacyHeading: 'Designing courses and activities',
  },
  {
    key: 'assessment',
    label: 'Assessment',
    blurb: 'The largest cluster, because this is where the evidence is sharpest and where the consequences land on a student record.',
    legacyHeading: 'Assessment, feedback and integrity',
  },
  {
    key: 'student-learning',
    label: 'Student learning',
    blurb: 'For questions about what students actually gain, what they risk losing, and how to keep the learning with them.',
    legacyHeading: 'How students learn and use AI',
  },
  {
    key: 'access-equity',
    label: 'Access & equity',
    blurb: 'For instructors and support staff adapting the design to who is actually in the room, and for administrators thinking about who is not.',
    legacyHeading: 'Particular learners, access and wellbeing',
  },
  {
    key: 'careers-literacy',
    label: 'Careers & literacy',
    blurb: 'For curriculum designers and program leads answering students who ask what this is all for.',
    legacyHeading: 'Careers and AI literacy',
  },
  {
    key: 'build-evaluate',
    label: 'Build & evaluate',
    blurb: 'For developers, instructional designers and researchers shipping a tutor, a simulation or a platform into a real course.',
    legacyHeading: 'Building and evaluating educational AI',
  },
  {
    key: 'research',
    label: 'Research',
    blurb: 'For researchers reporting, reviewing or planning work in this field.',
    legacyHeading: 'Research practice',
  },
];

export interface FaqEntry {
  /** FAQ page slug. */
  slug: string;
  /** One or more category keys from `faqCategories`. */
  categories: string[];
}

export const faqIndex: FaqEntry[] = [
  { slug: 'takeaways', categories: ['essentials', 'student-learning'] },
  { slug: 'evidence-against-ai-detectors-education', categories: ['essentials', 'assessment', 'policy', 'access-equity'] },
  { slug: 'top-10-findings-ai-education-instructors', categories: ['essentials', 'course-design'] },
  { slug: 'addressing-common-misconceptions-ai-education', categories: ['essentials', 'student-learning'] },
  { slug: 'what-not-to-do-ai-education', categories: ['essentials', 'course-design'] },

  { slug: 'adopting-ai-options-and-issues', categories: ['policy', 'course-design'] },
  { slug: 'course-ai-policy', categories: ['policy', 'course-design'] },
  { slug: 'institutional-ai-policy', categories: ['policy'] },
  { slug: 'ai-monitoring-student-data', categories: ['policy', 'assessment'] },
  { slug: 'faculty-ai-competencies', categories: ['policy', 'course-design'] },
  { slug: 'faculty-development-ai', categories: ['policy'] },

  { slug: 'designing-ai-into-learning', categories: ['course-design', 'student-learning'] },
  { slug: 'narrative-ai-supported-learning', categories: ['course-design', 'build-evaluate'] },
  { slug: 'asynchronous-online-courses-ai', categories: ['course-design'] },
  { slug: 'group-work-ai', categories: ['course-design', 'assessment'] },
  { slug: 'ai-help-hurt-collaborative-learning', categories: ['course-design', 'student-learning'] },
  { slug: 'incorporating-ai-literacy', categories: ['course-design', 'careers-literacy'] },
  { slug: 'ai-save-instructor-time', categories: ['course-design'] },
  { slug: 'ai-agents-support-students-instructors', categories: ['course-design', 'student-learning'] },

  { slug: 'redesign-assessment-ai-era', categories: ['assessment', 'course-design'] },
  { slug: 'ai-grading-fairness-reliability', categories: ['assessment'] },
  { slug: 'check-ai-generated-question-quality', categories: ['assessment'] },
  { slug: 'ai-feedback-at-scale', categories: ['assessment', 'course-design'] },
  { slug: 'reduce-ai-cheating', categories: ['essentials', 'assessment'] },
  { slug: 'should-we-use-ai-detectors', categories: ['assessment', 'policy'] },
  { slug: 'writing-instruction-ai-best-practices', categories: ['assessment', 'course-design'] },

  { slug: 'does-ai-help-students-learn', categories: ['essentials', 'student-learning'] },
  { slug: 'how-ai-impacts-students', categories: ['student-learning'] },
  { slug: 'reducing-over-reliance', categories: ['student-learning', 'course-design'] },
  { slug: 'why-motivated-students-use-ai-shortcuts', categories: ['student-learning', 'course-design'] },
  { slug: 'skills-before-delegating-to-ai', categories: ['student-learning', 'course-design', 'assessment', 'policy'] },
  { slug: 'ask-ai-for-help-not-answers', categories: ['student-learning', 'course-design'] },
  { slug: 'introduce-and-fade-ai-assistance', categories: ['student-learning', 'course-design'] },
  { slug: 'before-an-ai-draft', categories: ['student-learning', 'course-design'] },
  { slug: 'disagree-with-ai-feedback', categories: ['assessment', 'student-learning'] },
  { slug: 'check-learning-after-ai-feedback', categories: ['assessment', 'course-design', 'student-learning'] },
  { slug: 'what-personalized-learning-means', categories: ['student-learning'] },
  { slug: 'verify-ai-output', categories: ['student-learning', 'course-design'] },
  { slug: 'study-with-ai', categories: ['student-learning'] },
  { slug: 'ai-support-reading-comprehension', categories: ['student-learning'] },

  { slug: 'ai-inclusive-equitable-teaching', categories: ['access-equity', 'course-design'] },
  { slug: 'ai-multilingual-learners', categories: ['access-equity', 'assessment'] },
  { slug: 'ai-disabled-neurodivergent-learners', categories: ['access-equity', 'course-design'] },
  { slug: 'ai-anxiety-wellbeing', categories: ['access-equity', 'student-learning'] },
  { slug: 'ai-guidance-children-under-13', categories: ['access-equity', 'policy'] },
  { slug: 'equity-ethics-pedagogical-safety-research', categories: ['access-equity', 'research'] },
  { slug: 'ai-bias-fairness-education', categories: ['access-equity', 'build-evaluate'] },

  { slug: 'prepare-students-ai-careers', categories: ['careers-literacy', 'course-design'] },
  { slug: 'ai-literacy-evidence', categories: ['careers-literacy', 'research'] },

  { slug: 'developing-ai-tutor', categories: ['build-evaluate'] },
  { slug: 'when-should-an-ai-tutor-help', categories: ['build-evaluate', 'student-learning'] },
  { slug: 'ai-diagnosing-student-misconceptions', categories: ['build-evaluate', 'assessment', 'student-learning'] },
  { slug: 'ai-tutor-memory', categories: ['build-evaluate', 'student-learning'] },
  { slug: 'designing-educational-ai-software', categories: ['build-evaluate', 'course-design'] },
  { slug: 'training-ai-tutors-to-guide-rather-than-answer', categories: ['build-evaluate'] },
  { slug: 'making-simulated-students-behave-like-learners', categories: ['build-evaluate', 'research'] },
  { slug: 'making-ai-better-at-supporting-learning', categories: ['build-evaluate'] },
  { slug: 'checking-whether-educational-ai-works', categories: ['build-evaluate', 'research'] },
  { slug: 'choosing-and-testing-educational-ai-models', categories: ['build-evaluate', 'research', 'assessment'] },
  { slug: 'evaluating-ai-interventions-methods', categories: ['build-evaluate', 'research'] },

  { slug: 'how-can-ai-assist-with-educational-research', categories: ['research'] },
  { slug: 'reporting-interpreting-aied-research', categories: ['research'] },
  { slug: 'research-gaps-aied', categories: ['research'] },
  { slug: 'classroom-research-ai-sotl', categories: ['research', 'course-design', 'build-evaluate'] },
  { slug: 'future-directions-aied', categories: ['research', 'build-evaluate'] },
];
