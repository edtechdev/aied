---
title: "Mining Student Login Patterns in Moodle with K-Means and Proportion-Based Temporal Features"
created: "2026-12-27T05:35:00-05:00"
updated: "2026-12-27T05:35:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/lin-moodle-login-patterns-2026.md"]
authors: ["Boxian Lin", "Fuxian Lei", "Peiyu Zhai", "Xiao Gu", "Shijuan Nie"]
venue: "Information"
doi: "10.3390/info17121276"
source_url: "https://doi.org/10.3390/info17121276"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, learning analytics designers, researchers]
foundations: []
pedagogy: [student-engagement, self-regulated-learning]
technology: [learning-analytics, machine-learning, student-modeling]
assessment: [educational-measurement]
ethics: [privacy]
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Lin, Lei, Zhai, Gu, and Nie (2026) cluster Moodle login records from the public [[student-engagement|Student Engagement Dataset]] at Universiti Malaya. With [[machine-learning|K-means]] they group 16,780 students by per-course login volume plus weekday, weekend, and four-hour shares. Two profiles held 85.90% of the sample; they logged in at similar rates but at different hours, and the afternoon-leaning group had slightly higher marks. The paper is a descriptive secondary analysis of [[privacy|anonymized]] records, not a teaching experiment: the authors present the profiles as timing information for course communication, and say that readings of [[self-regulated-learning|self-regulated learning]] or of [[educational-measurement|mark differences]] need prospective validation.

## Key Findings

1. K-means produced five descriptive login profiles from volume plus daily and weekly timing shares, with two profiles holding 85.90% of the sample.
2. The two largest profiles logged in at nearly the same rate but at different hours, one weighted toward afternoon and the other toward midnight.
3. The afternoon-weighted profile had slightly higher recorded marks, a gap that persisted when zero marks were removed and when marks were standardized within courses.
4. The two lower-volume profiles reversed their mark ranking once zero marks were excluded, because their mark records contained far more zeros.
5. Five clusters gave the highest Calinski–Harabasz index, but the silhouette score was higher for two clusters.
6. Assignments for the five-cluster solution were nearly identical across initializations, yet the two- and five-cluster partitions largely disagreed.
7. Timing shares added information that volume alone hid: students who logged in equally often still differed in when they logged in.

## Building profiles from volume and timing

The data come from the publicly released Student Engagement Dataset, built from Moodle at Universiti Malaya. It holds roughly 12.1 million behavioral logs and 90,089 course grade records for 16,909 students. The authors used two of its tables, the activity summary and the detailed grades, and dropped the 129 students whose login count was zero before computing any share.

Each student is then described by nine numbers: average logins per course, six shares for the dataset's four-hour intervals, and shares for weekdays and weekends. A share divides an interval's count by the student's own total, so students with different totals are compared on timing alone. Volume stays as a separate coordinate, the paper's central design choice. All features were centered and scaled by the median and interquartile range. The pipeline is a plain [[learning-analytics|learning analytics]] design: describe students from logs, cluster the descriptions, then compare clusters on an outcome held out of the clustering. K-means ran for every cluster count from two to ten, with thirty runs and fifty K-means++ starts each.

## Five profiles led by two similar-looking groups

Profiles C2 and C3 carry the argument. Together they hold 85.90% of the 16,780 students, and their median login volumes are close at 16.75 and 15.00 logins per course. Timing separates them: the mean share of logins between 00:00 and 04:00 was 25.6% in C2 against 41.7% in C3, while the share between 12:00 and 16:00 was 30.7% against 18.6%. The authors describe C2 as afternoon-weighted and C3 as midnight-weighted. The three smaller profiles differ on both dimensions: C1 has the highest mean volume, 25.22 logins per course, with a 38.3% share in the morning interval; C4 has the largest weekend share, a median of 55.6%; C5 concentrates 69.9% of its logins in 04:00–08:00.

Five profiles are a descriptive choice rather than the single best solution. Two clusters scored highest on the original silhouette curve, while under the multistart protocol five gave the highest Calinski–Harabasz index but a silhouette of 0.475 against 0.720 for two. Labels for five clusters were nearly identical across thirty runs, with a minimum adjusted Rand index of 0.9940, but at four clusters most C5 students merge into the C3 group.

## Marks separate the large groups only slightly

Recorded average marks differed across profiles, but the differences were small next to the spread within each group. The overall Kruskal–Wallis test had a rank effect size of 0.0227, which the authors call small. C2 had a median of 74.45 with an interquartile range of 10.05, and C3 a median of 72.61 with 12.38. That is a difference of 1.84 points, a Cliff's delta of 0.122, and a probability of superiority near 56.1% for a randomly chosen pair. C1 had a lower median of 72.50 and a wider range of 19.20. After Holm correction, the C1–C3 and C4–C5 comparisons did not reach the 0.05 level.

The smaller profiles hold most of the zero marks. Zero average marks appear in 17.92% of C4 and 30.18% of C5 records, against 1.51% of C2. Restricting to positive marks lifts the C4 median to 70.27 and the C5 median to 75.00, above C2's 74.57, so the ranking of the low-volume groups changes. The C2–C3 gap survives at 1.44 points with a delta of 0.097, and at 0.107 standardized units with a delta of 0.094 after within-course standardization. The authors treat the reversal in the smaller groups as a limit on any claim about their performance.

## What the profiles do and do not show

The authors are explicit that these profiles describe recorded access, not learning processes. They place the patterns beside self-regulated learning, motivation, and chronotype as interpretive context, and note that reading trace data as self-regulation requires measurement validation. A midnight login may mean late study, a work shift, or another time zone; the log records the timestamp, not the reason. The clusters are descriptive [[student-modeling|student models]] rather than estimates of knowledge or skill.

The suggested uses are modest and testable. Aggregate timing could help instructors choose when optional resources or reminders are likely to be seen, and could prompt follow-up with students whose access concentrates in unusual hours. The authors argue that such uses should be evaluated in prospective teaching experiments that account for student preferences and course context.

The study involves no AI system, no generated content, and no teaching intervention: K-means is an unsupervised statistical method applied to an existing log file. The page is therefore evidence about the data infrastructure that later predictive or adaptive tools would draw on, not about AI-driven support.

## What this means for practice

- **Instructors.** Read timing alongside frequency when checking participation, because two students with equal login counts can have different access patterns and different support needs.
- **Learning analytics designers.** Keep volume and timing shares as separate features, check assignments across initializations, and report how the cluster count was chosen.
- **Researchers.** Treat these profiles as descriptive. Test timing-based reminders or outreach in a prospective design, and pre-specify how zero marks are handled.
- **Administrators.** Ask how zero marks and differing course grading scales were handled before drawing conclusions about low-volume groups.

## Limitations

- The analysis reuses one public dataset from a single university's Moodle, so the profiles describe that institution and its course structure.
- The design is cross-sectional and non-experimental, with no manipulation or randomization; associations with marks are not causal.
- Zero average marks were plentiful and not clearly distinguished from missing work, and the lower-volume profiles' rankings changed once zeros were excluded.
- Profile assignments depend on the chosen cluster count, features, share representation, and the dataset's fixed four-hour interval definitions.
- Self-regulation, motivation, and chronotype were not measured, and the authors state that such readings of login traces need validated measures.

## Citation

Lin, B., Lei, F., Zhai, P., Gu, X., & Nie, S. (2026). [*Mining Student Login Patterns in Moodle with K-Means and Proportion-Based Temporal Features*](https://doi.org/10.3390/info17121276). *Information, 17*(12), 1276. https://doi.org/10.3390/info17121276
