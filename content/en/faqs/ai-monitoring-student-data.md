---
title: "What Should Educators Know About AI Monitoring and Student Data Collection?"
created: "2026-12-17T08:12:00-05:00"
updated: "2026-12-22T09:00:00-05:00"
type: faq
connected_faqs: [ai-bias-fairness-education, ai-anxiety-wellbeing, institutional-ai-policy, equity-ethics-pedagogical-safety-research, checking-whether-educational-ai-works, should-we-use-ai-detectors, adopting-ai-options-and-issues, evidence-against-ai-detectors-education]
connected_concepts: [learning-analytics, privacy, trust, ethics, affective-computing, sensor-and-gaze-analytics, remote-proctoring, governance, ocr-handwriting-recognition]
weight: 70
foundations: [ai-education, agency]
pedagogy: [help-seeking, student-engagement]
technology: [learning-analytics, affective-computing, sensor-and-gaze-analytics, edtech-platform, human-in-the-loop-ai]
assessment: [assessment-validity, remote-proctoring, ai-detection]
ethics: [privacy, trust, ethics, equity-in-ai-education, bias-mitigation, pedagogical-safety]
institutions: [governance, regulation, educational-policy-ai]
audience: [instructors, instructional designers, faculty developers, educational technology developers, learning analytics designers, administrators, policymakers, researchers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-17"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-17"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-18"
    agent: "Codex"
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-22"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-22"
    agent: hermes-agent
---

Suppose your department chair asked how many students came to see you during your office hours this semester.

You might have to estimate.

What if you were asked to provide a list of the students, along with the questions each one asked you?

How about a recording of each conversation? An estimate of how anxious or confused each student appeared to be? A prediction of how likely each one was to fail your course?

Incidentally, if you'd told your students ahead of time that you'd be providing all this information, how many of them would have come to see you?

Now suppose you're adding an [[intelligent-tutoring|AI tutor]] to your online course. Which of the above would you like to see on your instructor dashboard?

**Which of those things will be recorded even if you never look at the dashboard?**

## If you only have a minute

**Decide what you would do differently for a student if you had the information. Then see how little information you need to do it.**

If 20 students ask your AI tutor what you mean by "critically evaluate," you might want to provide an example. Do you need their names? Their entire conversations? A measure of each student's frustration?

If a student wants you to look at a particular exchange, give them a way to send it to you.

I'd leave automated attention and emotion scoring turned off. Don't use a student's requests for help as evidence against them when grading, advising, or making admissions decisions.

**Will students still feel comfortable asking for help, making mistakes, and trying out ideas once they know who's watching?** That's an educational question as well as a [[privacy|data privacy]] question.

## What exactly are we monitoring?

We've been doing [[learning-analytics|learning analytics]] since long before ChatGPT. You can use information about students to improve a course without AI. And you can use [[ai-education|AI in your teaching]] without giving it any information about individual students.

For example, suppose your [[edtech-platform|learning management system]] reports that a student hasn't opened Chapter 4.

- **What was recorded?** There's no record of the student opening the link to Chapter 4 in your course.
- **What did we conclude?** The student didn't do the reading.
- **What did we do about it?** We took off participation points.

What if the student downloaded the entire textbook the first week of class?

The software could have kept a perfectly accurate record. We supplied the mistake. AI can automate the last two steps as well.

And suppose the student *didn't* do the reading. Would you respond differently if you found out that the link to Chapter 4 was broken for everybody using a phone?

## What kinds of student data are sometimes collected?

What a particular tool **observes, infers, saves, and shares** can be four different things. These examples come from different products and research projects. Check which features your institution actually uses.

| Data | What might be collected or inferred? | What could go wrong, and what might you do differently? |
| --- | --- | --- |
| Course activity | Logins, clicks, time on a page, video pauses, attendance, and discussion posts. | Leaving a page open can look like hours of studying. Ask students to apply an idea from the reading. |
| Student work and practice | Answers, incorrect attempts, requests for hints, drafts, revisions, code, and feedback. | Counting every mistake against students gives them a pretty good incentive to practice elsewhere. Tell them which attempts count and keep practice separate from grading. |
| Conversations and files | Prompts, responses, chat titles, audio, transcripts, uploaded papers, photos, and documents. | A student may mention a disability, a family problem, or someone else's personal information. Let the student share a selected exchange. Check who can retrieve the rest. |
| Handwritten work and digital whiteboards | Photos of a page, text from [[ocr-handwriting-recognition]], or a replay of pen strokes, pauses and erasures. | Can a student send one problem without sharing the whole notebook? Ask whether deleting the photo also deletes the transcription and any replay. |
| Writing and computer activity | Typing rhythm, pauses, pasted text, edits, switching windows, and screen captures. | A student may compose offline, use dictation, or switch to an approved reference. Ask about the work before drawing conclusions about authorship. |
| Account, device, and location information | Email addresses, IP addresses, device identifiers, cookies, login times, and sometimes location or campus Wi-Fi records. | Records collected to troubleshoot a connection can be combined to track someone's movements. Limit access and rule out unrelated uses. |
| Exam surroundings | Webcam and microphone recordings, room scans, background voices, and other people who happen to be home. | A roommate never enrolled in your course. Consider a supervised campus option or a different way to demonstrate the skill. |
| Identity and biometric data | ID photos, face matching, or a numerical representation of a face or voice used to recognize someone. | A failed match could lock a student out of an exam. Provide another way to verify identity promptly. Ask whether the system keeps a reusable biometric record. |
| Attention and emotion | Gaze, head movements, facial expressions, voice, or word choice used to estimate boredom, anxiety, attention, or confusion. | Looking down to work a problem on paper can look like inattention. Ask students to show you how they approached the problem. |
| Physiological signals | Heart rate, skin conductance, or, in some research settings, electrical activity in the brain recorded using [[seeing-cognitive-representations-eeg-reconstruction|EEG]]. | A change in arousal has many possible explanations. Ask what educational decision warrants collecting a bodily signal in the first place. |
| Combined records and predictions | Grades, enrollment history, advising notes, and financial aid records combined with activity data to predict withdrawal or recommend a course. | An estimate can follow a student into another course or influence an advisor's recommendation. Show the evidence, let students correct it, and specify when the prediction expires. |

What about race, age, disability, or first language? You might have good reason to check whether a system flags one group of students more often than another. Give the people authorized to do that analysis only the information they need. That doesn't mean the tutoring software needs to know a student's disability status to offer a hint.

One easily overlooked source of student data is **you**. Have you ever pasted a student's email, discussion post, or assignment into an AI tool to help you respond?

Even after you remove the name, how anonymous is an email from the only student in your Tuesday night clinical group who missed last week's rotation? You could ask for help explaining the makeup policy using a fictitious example.

## How could I use learning analytics to improve my teaching?

Suppose you ask your class what a \$100 textbook will cost if the price goes up 20% and then down 20%.

Quite a few answer \$100.

I'd be interested in knowing why. Here's a prompt you could give an AI assistant without giving it the gradebook.

> My students think a 20% increase followed by a 20% decrease leaves the price unchanged. Suggest two possible explanations for their answer and one question that would help me tell them apart.

For example, do students think the two percentages automatically cancel, or are they having difficulty calculating the second percentage?

Try asking, "What's 20% of \$120?"

Now have students explain why the price went up \$20 and came down \$24, leaving you with a \$96 textbook. A week later, try a similar question involving a pay raise and a pay cut.

You've just used information about your students to assess the effectiveness of *your teaching*.

In [[lim-assignment-report-intelligent-tutoring-randomized-encouragement-2025|a study of the ASSISTments math tutoring system]], researchers randomly encouraged some teachers to look at an assignment report. They found evidence that viewing the report helped more students finish the next assignment. They didn't find a reliable improvement on the study's measure of learning.

If you do need to reach an individual student, which message would you rather receive?

> Our early warning system has identified you as a disengaged student at high risk of failure.

> I don't see your first assignment in the gradebook. If you submitted it, please let me know so I can check what happened. If you're having trouble getting started, would it help to go through the first question together?

Incidentally, did you need AI to send the second message?

## What if the early warning system is 90% accurate?

Suppose we evaluated a system using last semester's records. We only gave it information that would have been available a week before an assignment was due. Of 100 students, 10 missed the assignment.

The system correctly identifies 90% of the students who missed it and 90% of those who turned it in.

**Of the students who were flagged, how many actually missed the assignment?**

| What happened | Flagged | Not flagged |
| --- | ---: | ---: |
| Missed the assignment | 9 | 1 |
| Turned it in | 9 | 81 |

**Half.** Nine of the 18 alerts were false alarms. The system also missed one student who might have benefited from some help.

Here's another way to be 90% accurate. Predict that *everybody* will turn in the assignment.

These are made-up numbers. Ask your vendor to fill in the same table using data from courses like yours. Ask who gets flagged unnecessarily and who gets overlooked. In [[fairness-theatre-early-warning-systems-2026|a preprint using 168,550 records from an Ontario college]], researchers tried six ways of making a reconstructed early warning system fairer. Some changes shifted errors from one group to another. None consistently solved the problem.

Would you use those 18 alerts to send a reminder? To put a warning in each student's advising record? To recommend a change of major?

Incidentally, how much would it cost to remind all 100 students that the assignment is due?

Once you start contacting students, there's another complication. If a student turns in the assignment *because* you contacted them, was that a false alarm? Compare the new approach with your usual outreach. Find out who received useful help in time, who completed the work, and what they learned. Keep a way for students to request help whether or not they were flagged.

## Wouldn't it help to know when students are confused?

Sure. I'd also like to know *what* they're confused about.

Suppose you're watching a student work a math problem. The student frowns, looks away, and stops typing. Should the AI tutor interrupt? Give a hint? Make the problem easier?

What if the student was just about to figure it out?

One way to find out is to give the student a choice.

> Would you like a hint, a similar example, or a little more time?

You can do that without turning on the webcam.

[[affective-computing|Affective computing]] includes efforts to infer feelings from facial expressions, voice, and behavior. [[sensor-and-gaze-analytics|Eye tracking]] can estimate where you looked. What would it take to establish [[student-engagement|whether you were engaged]]?

[[tettegah-lived-affective-ethical-ai-2026|Sharon Tettegah]] raises a question worth considering. Whose way of expressing interest, discomfort, or respect did we teach the system to recognize? How comfortable would you be having your participation grade depend on making the expected amount of eye contact?

And the camera itself can change what you're trying to observe. In [[fernando-multi-agent-scaffolding-articulation-gap-2026|a study of 31 students practicing technical interviews]], about a third reported feeling self-conscious with the webcam monitoring their reactions.

There are two other questions I think we tend to confuse.

- Do you trust the AI tutor to help you with English?
- Do you trust it to figure out how you're feeling and report that information to your instructor?

In [[ironsi-emotional-data-privacy-ai-elt-2026|Ironsi's survey of 112 first-year students]] after a 15-minute demonstration, students saw potential benefits and expressed concerns about emotional privacy. Greater privacy concerns went along with less trust in the software's interpretations. This was a study of students' perceptions. It didn't test whether the software could tell how anyone felt.

In [[huang-trust-emotions-agency-ai-language-2026|another survey of 732 language learners]], greater trust in AI feedback went along with feeling more in control of one's learning. What would happen to that trust if you added emotional monitoring to a tool students already found helpful?

## What if I'm concerned about cheating?

Suppose your [[remote-proctoring|online proctoring]] service reports that a student looked off screen 14 times during an exam.

**How many times would an honest student look off screen?**

Had you allowed scratch paper? Where was the student's calculator? Could they read the entire question without scrolling? Did you try taking the exam yourself under the same conditions?

A [[harerimana-remote-proctoring-nursing-scoping-2026|review of remote proctoring in nursing education]] describes the range of data these systems collect. Verifying who's taking an exam and recording everything that happens in their bedroom for two hours are two separate decisions.

A 2026 critical review of AI-based online examination proctoring reaches the same boundary from the alert data. In one evaluation of 244 students across 14 courses, the automated violation rate of 35.61% fell to 25.95% after human review, and the authors describe brief movements, background sounds, connection loss and accommodation-related behavior as context that an isolated alert cannot interpret. They also map privacy, cybersecurity and equity risks and propose a four-layer framework that keeps human review in the loop rather than treating automated accusation as the endpoint ([[chibwinja-agentic-ai-exam-proctoring-2026|Chibwinja and Mtonga (2026)]]). An alert rate is a queue size, not a misconduct rate.

I'd handle a proctoring flag much as I would an [[ai-detection|AI writing detector]] score. I wouldn't use either as proof of misconduct. Check the relevant evidence, explain the concern privately, and give the student an opportunity to respond before making a decision. Provide a timely appeal to someone who can change the outcome and correct the record.

If you need to find out whether students can interpret a lab result, try giving them a slightly different result and asking what, if anything, they'd change in their interpretation. That's a question about [[assessment-validity|what the assessment actually measures]].

## We don't save the chat. What else could anyone find out?

Suppose the title of a student's conversation is "How do I tell my instructor I'm living in my car?"

How much of the conversation would you need to read?

In [[bekos-contextual-leakage-ai-chat-platforms-2026|a 2026 preprint reporting an audit of 42 AI chat websites]], researchers found that 21 sent conversation titles to third-party trackers. Nine sent the actual text of prompts. They tested a mix of general-purpose and specialized sites, including educational tools, with tracking consent accepted. Your institution's version may be configured differently. Ask your IT staff to check with a test account.

And what if the company deletes the chat but keeps a summary, an estimate of the student's financial situation, or a risk score based in part on that conversation?

**An inference about a student is also information about the student.** Include it when you ask who has access, what gets corrected, and what gets deleted.

There's an ethical issue here even if every word is accurate and the information is stored securely. A student might be quite willing to share that conversation with someone who can help them find housing. Would they want it shared with the faculty member deciding who gets a competitive internship?

## Didn't the students agree to this?

What happens if they click "I disagree"?

If the answer is that they can't complete the assignment, what have you found out about their willingness to be monitored?

In [[karran-multi-stakeholder-responsible-ai-2025|a study involving 1,198 students, teachers, and parents]], participants considered four uses of AI, including answering questions, tutoring, grading, and providing emotional support. What people found acceptable varied with the application and who was being asked. I'd be wary of a campus survey that simply asked whether people supported "using AI in education."

Give students a say in what gets shared. In [[ko-hughes-vsd-student-centered-its-2026|a community college tutoring project]], students wanted control over what their instructors could see. Instructors wanted enough information to help. One design I'd try is a **"Share this question with my instructor"** button. Show students exactly what will be sent, let them edit it, and tell them when to expect a reply.

That's also a way to encourage [[help-seeking|help-seeking behavior]] and give students some [[agency|control over their learning]]. If I have to wonder whether asking a question will lower my grade, I may decide to keep it to myself.

### What could I tell my students?

Here's a hypothetical example for an optional practice tool. Check each promise, including the 30 days, before adapting it for your class.

> You can practice as often as you like. I can see which questions gave the class the most difficulty. I can't see your individual conversations unless you choose to send me part of one. Your practice attempts and requests for hints don't count toward your grade.
>
> The company that runs the tutor keeps chats for 30 days to troubleshoot problems. Its support staff can see them. Please leave out names and personal details. You can use the practice problems and answer explanations in the course instead, with no effect on your grade.
>
> If you'd like help, think a record is wrong, or would like to know more about what gets saved, send me a private course message.

If you can't fill in part of that explanation, you've just identified a question to ask before assigning the tool.

## What would I ask the people developing or purchasing the software?

I'd ask them to **follow one fictitious student's question from the time it's typed until it's deleted**. Use a test account. Open the student's view, the instructor's view, and the administrator's view. Then find out what the company and any other companies it uses can see.

[[tettegah-beets-responsible-ai-2026|Tettegah's proposed BEETS framework]] connects [[bias-mitigation|bias]], [[equity-in-ai-education|equity]], [[ethics|ethical accountability]], [[trust|student trust]], and security. Here's how I'd apply it to an AI tutor that flags students who repeatedly ask for help.

| Issue | What I'd ask |
| --- | --- |
| Bias | Does asking the same question in a second language, using dictation, or taking longer to type change the flag? Test it. |
| Equity | Who gets a tutor as a result? Who gets moved to easier work? What happens to struggling students who never log in? |
| Ethics | We encouraged students to ask for help. Did we also decide to let an admissions committee see how often they asked? Who could authorize that change? |
| Trust | Can students find out why they were flagged, disagree, and see what was done about it? Would they ask the next question? |
| Security | Can an instructor in another section, a former employee, or someone with a forwarded link see the record? What happens to downloaded copies? |

**If you teach or design courses**, try the activity as a student. Turn off unnecessary monitoring. Make sure declining an optional feature leaves students a comparable way to participate, with the same credit, deadlines, and access to help. Preserve individual accommodations.

**If you develop educational software**, separate the information needed to give a hint now from what gets saved about a person. When possible, process the information on the student's device and discard it after use. Check logs, third-party trackers, and exports for copies. Keep optional monitoring off by default. Let users review what the system inferred and request a correction. Test what happens after a correction. Does tomorrow's automated update put the erroneous label right back?

**If you administer a program or purchase software**, specify in the contract who can use each type of data, for what purpose, and for how long. Rule out advertising and unauthorized reuse for model training or research. Include subcontractors, incident notification, backups, exports, and deletion when the contract ends. Ask someone to demonstrate deletion. Budget time for staff to review alerts and respond to students.

**If you're reviewing an alert**, look at the underlying work before you read the AI's recommendation, when possible. [[human-in-the-loop-ai|Human review]] doesn't accomplish a whole lot if the reviewer has five seconds, a red icon, and no authority to disagree.

### What about laws and institutional policies?

Check the [[regulation|rules that apply where you teach]] with your institution's privacy, [[accessibility|digital accessibility]], and legal staff. Ask which records must be kept, which uses are permitted, and when students or [[parents-and-families|families]] must be notified or asked for permission. Keep required records separate from optional monitoring. If you're working with children, explain the practice to them in terms they understand even when an adult makes the decision.

In the U.S., start with the Department of Education's [student privacy and education technology](https://studentprivacy.ed.gov/privacy-and-education-technology) resources on FERPA and the Federal Trade Commission's [guidance on children's online privacy and schools under COPPA](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions). In the European Union, [Article 5(1)(f) of the AI Act](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5) prohibits using AI to infer emotions from biometric data in educational institutions, with limited exceptions for medical or safety reasons.

Your institution can also decide to rule out a practice in its [[educational-policy-ai|AI policy]] even where it's legally permissible.

## One last question

Suppose the number of students asking your AI tutor for help drops by half the week after you tell them you can read their conversations.

Did your students suddenly get better at the subject?

If you're evaluating a new system, ask students privately what they *stopped* doing, too. Include students who quit using it. Agree in advance on who can act on the answers. If monitoring discourages students from practicing, asking questions, or admitting they're confused, turn it off while you investigate.

Include students in deciding [[governance|what happens to their data]]. As with your office hours, a good place to start is to [[pedagogical-safety|make it safe to ask a question]].

## Where to go next

- [[ai-bias-fairness-education|How can we recognize and address bias in educational AI?]]
- [[ai-anxiety-wellbeing|How does AI affect student anxiety and well-being?]]
- [[should-we-use-ai-detectors|Should we use AI detectors?]]
- [[adopting-ai-options-and-issues|What should we consider when adopting AI tools?]]
- [[institutional-ai-policy|How do we write and implement an institutional AI policy?]]
- [[checking-whether-educational-ai-works|How do we know whether an educational AI is working?]]
- [[equity-ethics-pedagogical-safety-research|How should researchers address equity, accessibility, privacy, ethics, and pedagogical safety?]]
