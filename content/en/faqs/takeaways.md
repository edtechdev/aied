---
title: "What Are the Main Takeaways From AI in Education Research, and What Should We Be Doing Differently?"
created: "2026-12-11T20:33:00-05:00"
updated: "2026-12-18T09:45:11-05:00"
type: faq
weight: 110
connected_faqs: [top-10-findings-ai-education-instructors, addressing-common-misconceptions-ai-education, does-ai-help-students-learn, study-with-ai, redesign-assessment-ai-era, what-not-to-do-ai-education]
connected_concepts: [learning-gains, cognitive-offloading, metacognition, assessment-validity, transfer-of-learning, limitations-in-aied-research]
foundations: [ai-education, ai-literacy, cognitive-offloading, teacher-role]
pedagogy: [metacognition, self-regulated-learning, help-seeking]
assessment: [assessment-validity, academic-integrity, self-report-measures]
methods: [ai-ed-evaluation]
ethics: [trust-calibration, privacy]
audience: [learners, instructors, parents and families, instructional designers, faculty developers, educational technology developers, administrators, policymakers, researchers]
contributors: [editor]
confidence: high
ai_assist:
  - model: "openai/gpt-6"
    role: drafting
    date: "2026-12-11"
    agent: "Codex"
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-18"
    agent: "Codex"
---

## If you only have a minute

Probably the most important takeaway from [[ai-education|AI in education research]] is that **AI can help you perform better on an assignment while making you less capable of doing similar work on your own.**

It can also help you learn to do things you previously couldn't do.

For example, suppose you gave nearly 1,000 [[secondary-education|high school]] students some math problems to practice. Some students could use their textbooks and notes, others could also use a general-purpose AI [[conversational-ai|chatbot]], and a third group had access to an [[intelligent-tutoring|AI tutor]] designed with the help of their teachers.

**Which group would you expect to perform best on a subsequent exam when none of the students could use AI?**

Here's what [[generative-ai-guardrails-harm-learning|Bastani and colleagues (2025)]] found.

| Students who used… | Performance on practice problems | Performance on a subsequent exam without AI |
| --- | --- | --- |
| No AI | Comparison group | Comparison group |
| A general-purpose AI chatbot | 48% higher | 17% lower |
| An AI tutor designed to support learning | 127% higher | No significant difference |

Both AI tools used the same underlying model (GPT-4). The teachers helped design one of them to provide hints, anticipate common mistakes, and guide students through the problems. The other was similar to what students might encounter using a general-purpose chatbot. The percentages are relative differences from the group that practiced without AI.

Incidentally, notice that even the students who performed **127% better** on their practice problems didn't perform significantly better on the exam.

In another [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|experiment involving college physics students]], however, students using a specially designed AI tutor experienced more than twice the median [[learning-gains|learning gains]] of students participating in an [[active-learning|active learning]] classroom, in less time. This was for two particular lessons, with learning measured shortly afterward.

So does AI help or hurt learning?

Well, does having someone help you with your homework help or hurt your learning?

Probably depends quite a bit on what you and that other person are doing.

If I had to boil down the implications of thousands of research articles to a few recommendations, they would be the following.

- **Pay attention to what the person using AI is learning to do.** Successfully completing an educational activity and learning from that activity are two different things.
- **Use AI to create additional opportunities to practice, get [[feedback|feedback]], explore ideas, and apply what you're learning.** Be especially careful about using it to eliminate those opportunities.
- **Don't assume you'll recognize when AI is wrong, or when you're becoming overly dependent on it.** We aren't particularly good at either of these things (see [[automation-bias|automation bias]] and [[metacognition|metacognition]]).
- **Reconsider some of our existing educational practices.** AI is exposing problems with how we've traditionally taught, assessed, motivated, and supported students.
- **Learn more about how people learn.** Understanding learning, motivation, human behavior, and effective teaching will probably serve you longer than knowing how to use any particular AI tool.

## Who are you?

- [I'm a student](#if-you-are-a-student) · [Student handout](#handout-for-students-who-use-ai-to-study)
- [I'm an instructor or teacher](#if-you-are-an-instructor-or-teacher) · [Instructor handout](#handout-for-instructors-helping-students-learn-with-ai)
- [I'm a parent or caregiver](#if-you-are-a-parent-or-caregiver) · [Family handout](#handout-for-parents-and-caregivers-helping-children-learn-with-ai)
- [I'm an instructional designer](#if-you-are-an-instructional-designer) · [Instructional design handout](#handout-for-instructional-designers-deciding-what-ai-should-do)
- [I provide faculty or professional development](#if-you-provide-faculty-or-professional-development) · [Faculty development handout](#handout-for-faculty-developers-helping-instructors-make-decisions-about-ai)
- [I develop educational software or AI tools](#if-you-develop-educational-software-or-ai-tools) · [Developer handout](#handout-for-educational-software-developers-designing-ai-tools)
- [I'm an educational administrator or policymaker](#if-you-are-an-educational-administrator-or-policymaker) · [Administrator handout](#handout-for-administrators-and-policymakers-making-decisions-about-ai)
- [I conduct educational research](#if-you-conduct-educational-research) · [Researcher handout](#handout-for-researchers-studying-whether-ai-improves-learning)

If you have only a couple of minutes, try the handout for your role. Each one includes a research finding, some practices worth reconsidering and suggestions you can use right away. The longer discussion follows each handout.

## If you are a student

### Handout for students who use AI to study

**The short version.** You can spend an hour studying with AI, understand everything it tells you, and still do poorly on the exam. How much of that hour did you spend trying to remember, explain or use anything yourself? Have AI ask you some of the questions for a change.

In [[kreijkes-llm-note-taking-reading-comprehension-2026|an experiment in seven secondary schools]], students generally preferred using a chatbot to taking notes. Three days later, the students scored higher on all three measures of learning after taking notes than after using the chatbot alone.

**How I'd use AI to study**

- **Before you ask for an explanation, try giving one.** Close the book. Jot down what you remember. Draw a diagram. Start the problem. Now you have a much better idea of what to ask about.
- **If you're lost, get some help.** Ask for a worked example of a *similar* problem. Cover up the next step and see if you can figure out what to do and why.
- **Ask AI to quiz you.** "Give me one question at a time. Make me use what I've learned in a new situation. Wait for my answer. Ask me why another answer might seem right."
- **Don't let AI have the last word.** When it agrees with you, check the part you're least sure about against your course materials. If you can't settle a disagreement, show both explanations to your instructor or a tutor.
- **Find out what's allowed on each assignment.** If you're behind, ask your instructor what to tackle first. Having AI finish this week's work for you may make next week's work considerably harder.

**Before your next exam**, predict how many of ten practice questions you'll get right. Try them under exam conditions. A few days later, try different questions on what you missed. Which study habits are worth keeping?

### How much are you actually learning?

Think about the last assignment you completed with the help of AI.

- If you had to complete a similar assignment tomorrow without AI, how well do you think you would do?
- Could you explain your answers to someone else? Could you explain why some alternative answers would be incorrect?
- If AI had given you an incorrect answer, how likely is it that you would have noticed?
- Have you ever done well on homework assignments but then been surprised by how poorly you did on an exam covering the same material?

Before reading any further, you might actually try answering one of the questions from that assignment without looking at your previous answers.

How did you do?

### "But I understood everything the AI explained to me."

You probably did. Unfortunately, understanding something while someone is explaining it to you doesn't necessarily mean you'll be able to recall or apply it later.

Have you ever watched someone play a musical instrument, play a sport, draw a picture, or solve a math problem and thought it looked relatively easy, until you tried doing it yourself?

Something similar happens when you're studying. Rereading your notes, watching videos, and reading AI-generated explanations can all give you a misleading *feeling of knowing*.

Psychologists study this as part of [[metacognition|metacognition]] (our ability to monitor and regulate our own thinking and learning).

In one [[kreijkes-llm-note-taking-reading-comprehension-2026|study involving students in seven secondary schools]], students learned about historical events by taking notes, interacting with an AI chatbot, or doing both.

Students found using the chatbot easier, more enjoyable, and more helpful than taking notes.

Three days later, students scored higher after taking notes than after using the chatbot alone on **all three measures of learning**, including [[reading-education|reading comprehension]].

Unfortunately, how much you *feel* like you're learning isn't necessarily a good indication of how much you're actually learning.

### "Why do I need to learn this if AI can do it for me?"

That's actually a good question, and one your instructors should be prepared to answer.

There are certainly things you probably won't need to spend as much time learning to do in the future.

However, suppose you're hiring someone to prepare your taxes, design a bridge, diagnose a medical condition, or develop software for your business.

Would you be comfortable hiring someone who knew how to ask AI to do those things but couldn't tell you whether the results were correct?

One of the difficulties with becoming [[reducing-over-reliance|overly dependent on AI]] when you're first learning something is that you may be skipping some of the very experiences that would eventually allow you to use AI effectively and recognize its mistakes.

The more you know about a subject, the more useful AI can potentially be to you.

### Some suggestions for studying with AI

**1. Try answering the question yourself first.**

Even if you're fairly certain you'll get it wrong.

Trying to answer a question can help you identify gaps in your understanding and give you something specific to look for when you get feedback.

If you have absolutely no idea where to start, ask for a [[worked-examples|worked example]] of how to solve a similar problem.

**2. Have AI quiz you instead of just explaining things to you.**

One of the most effective study strategies is [[retrieval-spacing-interleaving|retrieval practice]] (testing yourself).

For example, you might try the following prompt with material you're permitted to share.

> I'm studying for an introductory psychology exam. Ask me one question at a time based on these learning objectives. Include situations where I have to apply what I've learned. Wait for my answer before giving me feedback. If I get something wrong, help me figure out why. Occasionally ask me a different question about something I missed earlier.

You'll probably find this more difficult than having AI generate a study guide for you.

That's part of the reason for doing it.

**3. Use AI to help you figure out why you're getting something wrong.**

> Here's how I attempted to solve this problem. At what point did I start going wrong? Don't solve the rest of the problem for me yet.

**4. Spread your studying out over several days.**

Have AI help you plan several shorter study sessions. Occasionally go back and practice material from earlier in the semester.

Being able to answer a question five minutes after studying something is a considerably easier accomplishment than being able to answer it two weeks later.

**5. Get a second opinion (especially when AI agrees with you).**

AI tools sometimes agree with users even when they're wrong (see [[ai-sycophancy|AI sycophancy]]).

Check important information against your textbook, course materials, original sources, instructors, tutors, etc.

**6. Find out what uses of AI are permitted on each assignment.**

Something that is encouraged in one course may be considered cheating in another. Even within the same course, the appropriate use of AI may vary from assignment to assignment.

And if you're using AI because you're overwhelmed, confused, behind on your work, or worried about failing, consider letting your instructor know you're having difficulties. You may have considerably more options for [[help-seeking|getting help]] than you realize.

### Something to try this week

Before your next exam, predict what grade you'll receive. Then take a practice exam without looking at your notes or getting help from AI.

Compare your predicted and actual scores.

You may learn something considerably more useful about how to prepare for your exam than you would from spending that same amount of time rereading your notes.

**See also**

- [[study-with-ai|How Should I Use AI to Study and Learn Effectively?]]
- [[prepare-students-ai-careers|How Do I Prepare for a Career Involving AI?]]
- [[verify-ai-output|How Can I Verify AI-Generated Information?]]
- [[cognitive-offloading|Cognitive Offloading]]
- [[help-seeking|Help-Seeking]]

## If you are an instructor or teacher

### Handout for instructors helping students learn with AI

**The short version.** Suppose you could prevent every student in your course from using AI to cheat. Would they now start earlier, read more carefully, ask for help and use your feedback? Build those opportunities into your course. For example, let students use your feedback to improve their grade.

In [[generative-ai-guardrails-harm-learning|a high school math experiment]], students with a general-purpose chatbot scored **48% higher on practice problems and 17% lower on a subsequent exam without AI** than the comparison group. Students using an AI tutor designed with teachers' help showed no significant exam difference from the comparison group.

**What I'd reconsider in my own course**

- **What earns the points?** Try an assignment with AI. What could you get full credit for without knowing how to do it? If students are supposed to evaluate evidence, give credit for explaining why they rejected a plausible source.
- **When should students use AI?** Distinguish what they'll need to do independently, what they'll do with AI and when they'll need to question it. Give examples with each assignment. "You may ask AI for objections to your argument. You decide which one deserves a response and explain why."
- **Why are students turning the work over to AI?** Ask them. If they're waiting until midnight to start, do the first five minutes together a week earlier. If they don't know how to start, talk them through an example.
- **What are you using AI for?** Have AI draft contrasting examples for discussion. Check them yourself. Review any AI feedback before passing it on. Don't use a [[should-we-use-ai-detectors|detector score]] as proof of cheating.

**Check a week later.** Can students evaluate a new source, explain a surprising result or adapt a solution? Keep accommodations in place. If judging AI advice is the goal, include some questionable advice.

### A little thought experiment

Imagine a student who does the following.

- Doesn't attend your lectures or watch your [[video-education|instructional videos]].
- Doesn't read the assigned readings.
- Uses AI to complete most of the homework assignments, papers, and discussion posts.
- Memorizes enough information to pass any remaining quizzes or exams.
- Finishes the semester with relatively little additional knowledge or skill.

What grade could that student potentially receive in your course?

An A? A B? A C?

Now imagine another student who does all the readings, attends class, struggles with the assignments, makes mistakes, gets feedback, and substantially improves their understanding and skills over the course of the semester.

Could that student potentially receive a lower grade than the first student?

If so, you may want to reconsider some aspects of your course design and grading practices.

Incidentally, some version of this problem existed long before ChatGPT.

### "My biggest problem with AI is that students are using it to cheat."

That's certainly a legitimate concern.

However, imagine that tomorrow someone invents a completely accurate [[ai-detection|AI detector]] that works with every current and future AI tool.

What percentage of your students would now do the following?

- Read the assigned readings?
- Start working on assignments earlier?
- Study more effectively?
- Seek help when they encounter difficulties?
- Apply the feedback you give them?
- Remember and use what they learned six months after completing your course?

Eliminating one way of avoiding learning doesn't necessarily result in students engaging in the activities that would help them learn.

And of course we don't currently have anything resembling a completely accurate AI detector. Existing detectors can misidentify human writing, fail to identify AI-generated writing, and disproportionately affect some groups of students. I would recommend against using detector scores to establish that a student cheated.

See [[should-we-use-ai-detectors|Should We Use AI Detectors?]].

### Reconsider what your assignments are assessing

Suppose one of your learning objectives is for students to be able to evaluate the credibility of information.

You require students to write a research paper incorporating five scholarly sources.

Previously, in the process of completing that assignment, students might have had to do all of the following.

1. Identify a researchable question.
2. Search for relevant information.
3. Read and compare multiple sources.
4. Evaluate the credibility of those sources.
5. Reconcile conflicting findings.
6. Develop and communicate an evidence-based argument.

AI can now potentially complete all six of those steps.

Even if the resulting paper is excellent, how much can you infer about the student's ability to do any of those things?

This is an issue of [[assessment-validity|assessment validity]].

You might consider incorporating some of the following activities into the assignment.

| Instead of relying entirely on… | You might also have students… |
| --- | --- |
| A bibliography | Explain why they included one source and rejected another. |
| A [[meta-analysis-systematic-review|literature review]] | Reconcile two apparently contradictory research findings. |
| A completed math problem | Diagnose an error in someone else's solution. |
| A lab report | Explain an unexpected result and propose a follow-up experiment. |
| A computer program | Modify the program in response to a new requirement. |
| A discussion post | Respond to a classmate's specific objection and reconsider their original position. |
| A final paper | Explain two substantive revisions they made and why. |

Of course, AI can potentially help students complete these additional activities as well.

That's one reason I wouldn't spend too much time trying to come up with completely AI-proof assignments. Instead, try to collect several different kinds of evidence of student learning, including opportunities for students to demonstrate their understanding under conditions appropriate to the skill you're assessing.

For an [[asynchronous-online-courses-ai|asynchronous online course]], this might include brief individual conferences, accessible recorded explanations, interactive cases, or periodic opportunities to apply previously learned material to unfamiliar situations.

See [[redesign-assessment-ai-era|Redesigning Assessment for the AI Era]].

### Reconsider why your students are using AI

If a student is using AI to complete your assignments for them, what's causing that behavior?

Perhaps the student…

- Sees little relevance to the assignment.
- Believes everyone else is using AI.
- Waited until the last minute.
- Doesn't believe they're capable of completing the assignment successfully.
- Is working two jobs and caring for family members.
- Doesn't know how to study or get started.
- Is more concerned about losing points than about learning.
- Has discovered they can get a better grade by having AI complete the assignment.

Would the same intervention work equally well for all eight of these students?

Probably not.

Several well-established psychological theories can help us think through these issues.

| Theory or framework | Questions you might ask about your course |
| --- | --- |
| [[self-determination-theory|Self-Determination Theory]] | Do students have meaningful choices? Opportunities to experience success? Connections with other people? |
| [[theory-of-planned-behavior|Theory of Planned Behavior]] | What do students believe about using AI? What do they think their classmates are doing? How capable do they feel of completing the work themselves? |
| [[self-efficacy|Self-Efficacy]] | Do students have sufficient evidence that they can succeed through their own efforts? |
| [[self-regulated-learning|Self-Regulated Learning]] | Have students learned how to plan, monitor their understanding, get help, and adjust their learning strategies? |
| [[belonging|Social Belonging]] | Do students feel comfortable admitting that they're having difficulties? |

These suggest considerably more possibilities for addressing [[ai-misuse-learning-harm|AI misuse]] than simply adding another paragraph to your syllabus.

For example, if procrastination is contributing to AI misuse, you might have students complete the first five minutes of a major assignment during class or as part of an earlier online activity.

If students doubt their ability to succeed, provide examples of previous students' struggles and improvement, opportunities for low-stakes practice, and feedback they can actually use before receiving a final grade.

### "But students will be using AI in their careers. Shouldn't we let them use it now?"

Often, yes.

However, consider the difference between what an experienced accountant and a beginning accounting student might learn from using AI to prepare a financial statement.

The accountant may save time completing something they've already learned how to do. The student may save time by avoiding the activity through which they would have learned how to do it.

You might distinguish among three different instructional goals.

- **Learning to perform a skill independently.** Have students practice and demonstrate the skill themselves, with appropriate instructional support.
- **Learning to perform a skill with AI.** Teach students how to use AI effectively and how to recognize and correct its mistakes.
- **Learning when and whether to use AI.** Have students compare alternatives and justify their decisions.

All three could potentially be learning objectives in the same course.

### Make your AI policies more specific

Instead of simply telling students that AI is permitted or prohibited, provide some examples associated with the particular assignment.

For example, for a research paper, you might give students these guidelines.

- **Encouraged.** Ask AI to suggest possible counterarguments to your own thesis.
- **Permitted with disclosure.** Get feedback on the organization of your draft and explain which suggestions you incorporated.
- **Not permitted.** Submit an AI-generated analysis of sources you haven't read.

Explain why you've made these distinctions in terms of what students are learning to do. See [[course-ai-policy|Developing a Course AI Policy]].

### What about using AI yourself?

There are some promising findings here as well.

In a [[roy-chatgpt-lesson-preparation-nfer-2024|randomized study involving 68 secondary schools in England]], science teachers using ChatGPT spent approximately 56 minutes a week preparing lessons and resources for the classes studied, compared with 82 minutes for the comparison group. Independent reviewers didn't find a significant difference in the quality of the materials.

Some things you might try using AI for include the following.

- Generating examples and non-examples of a difficult concept.
- Identifying potential misconceptions or confusing aspects of an assignment.
- Developing additional practice problems with feedback.
- Creating cases and scenarios relevant to students' interests and career goals.
- Suggesting alternative ways of explaining something students are struggling with.
- Identifying possible alignment issues among your learning objectives, activities, and assessments.

I'd be considerably more cautious about delegating [[ai-grading-fairness-reliability|grading]], [[ai-feedback-at-scale|consequential feedback]], and decisions about individual students to AI. Review generated materials yourself and protect [[privacy|student privacy]].

You might also consider what you could do with any time you save. For example, could you spend a little more of that time interacting with students who might otherwise receive relatively little individual attention?

### Something to try before next semester

Pick one important assignment in your course. Complete it yourself using AI, under conditions similar to those available to your students.

Then ask yourself the following questions.

1. What did I have to know to complete this assignment?
2. What could I get away with knowing absolutely nothing about?
3. Which of those things do I actually want my students to learn?
4. What changes could I make to give students more practice and provide me with better evidence of their learning?

**See also**

- [[reducing-over-reliance|How Do I Keep Students From Over-Relying on AI?]]
- [[reduce-ai-cheating|How Can I Reduce AI-Related Cheating?]]
- [[incorporating-ai-literacy|How Can I Incorporate AI Literacy Into My Courses?]]
- [[asynchronous-online-courses-ai|AI in Asynchronous Online Courses]]
- [[what-not-to-do-ai-education|What Should Educators Avoid Doing With AI?]]

## If you are a parent or caregiver

### Handout for parents and caregivers helping children learn with AI

**The short version.** You don't have to know the answer to be helpful. If you use AI, ask it for ways to find out what your child is thinking. Give your child a chance to teach you something.

Think about the last time you helped your child. Who read the directions, decided what to try, noticed a mistake and figured out how to fix it? You? Your child? The chatbot?

In [[paratutor-parent-child-tutoring|a small study of 23 families working on math problems]], children ages 10–12 stayed more involved in the reasoning when AI helped parents guide them than when families used a general-purpose chatbot. The researchers studied the conversations. They didn't establish how much children remembered later.

- **Do ask, "Show me where you got stuck."** Give your child time to explain. Ask if they'd like a hint, an example or someone to listen while they think it through.
- **Don't take over when you're in a hurry.** That includes having AI rewrite your child's story or finish the last few problems. If this keeps happening, tell the teacher how long the work is taking.
- **Do use AI together when appropriate.** Pick something your child is curious about. Ask AI for a prediction you can test together. "Which of these objects will float?" Check its suggestions together. Ask, "How could we find out if that's true?"
- **Don't assume the same rules apply everywhere.** Check what's allowed with the teacher. Choose age-appropriate tools and keep names, grades and private family information out of chats.

**What do you praise?** If the first thing we ask every day is "Did you finish?" we shouldn't be too surprised if finishing becomes the goal. Occasionally try "What can you show me how to do now that you couldn't do last week?"

### When should you be concerned?

Suppose your child used to spend an hour completing their math homework, frequently got stuck, and occasionally asked you for help.

Now they're completing their homework in 15 minutes, getting nearly everything correct, and rarely asking for assistance.

Would you consider that good news?

It certainly could be. They may have developed a much better understanding of the material.

It could also mean that someone or something else is doing increasingly more of the work for them.

In a [[generative-ai-guardrails-harm-learning|large experiment involving high school math students]], students with access to a general-purpose AI chatbot performed 48% better on practice problems but subsequently performed 17% worse on an exam without AI than students who practiced without it.

### "My child shouldn't need help with their homework."

Actually, learning [[help-seeking|how and when to get help]] is an important skill in itself.

Consider some of the different ways you might help a child learn to ride a bicycle.

You could hold onto the bicycle while they're learning to balance, demonstrate how to use the brakes, or help them get back up after falling.

You could also put them in a bicycle trailer and pull them around the neighborhood.

You'll probably get considerably farther using the latter approach.

The same issue applies to homework help from parents, tutors, siblings, and AI.

### Some things you might try

- Occasionally ask your child to teach you something they recently learned.
- Ask what they initially found difficult and what helped them figure it out.
- Have them show you an example of something AI got wrong.
- Encourage them to attempt a problem before asking for help, when appropriate.
- If they're struggling, help them formulate a specific question to ask their teacher.
- Ask their teacher which uses of AI are appropriate for the activities they're completing.
- Find out what information an AI tool collects, what ages it's intended for, and what supervision or permission is required.

You don't necessarily have to know the answer yourself to be helpful.

For example, with an age-appropriate, approved tool, you might ask the following question.

> My child is having difficulty understanding why 1/4 is smaller than 1/3. Suggest an activity we can do together using things we have around the house. Include some questions I can ask to find out what they're thinking.

You might end up folding two identical pieces of paper, one into thirds and the other into fourths. Ask your child to predict which piece will be bigger before you put one on top of the other.

Incidentally, having a child explain what they're thinking can be considerably more informative than simply finding out whether they got the answer right.

### What if my child is accused of using AI to cheat?

Ask what evidence is available, what the assignment instructions said, and whether your child has an opportunity to explain their work.

An [[should-we-use-ai-detectors|AI detector's score]] alone cannot establish that a student cheated.

And if your child is becoming overly dependent on AI, try to find out why. [[anxiety-and-stress|Anxiety]], difficulties with the material, lack of confidence, time pressures, and uncertainty about expectations may require different kinds of support.

**See also**

- [[parents-and-families|Parents and Families]]
- [[ai-guidance-children-under-13|Guidance on AI Use for Children Under 13]]
- [[ai-anxiety-wellbeing|AI Anxiety and Well-Being]]

## If you are an instructional designer

### Handout for instructional designers deciding what AI should do

**The short version.** Find the verbs in your learning objectives. Now look at the activity. Who actually gets to *compare*, *diagnose*, *interpret*, *design* or *defend* anything? Let AI remove obstacles to practicing those skills. Leave the practice in.

A student can have a lengthy conversation with an AI tutor while contributing very little original thinking. Counting the number of interactions won't tell you how intellectually engaged the student was.

In [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|two college physics lessons]], students made larger immediate gains with a specially designed AI tutor than in an active learning class. That tells us something about those lessons. It doesn't tell us what will happen if we put a chat window next to a reading assignment.

**Four design decisions worth revisiting**

- **Which difficulties should disappear?** Let AI help students navigate materials, hear a passage or translate directions. If the objective is to reconcile conflicting accounts, leave the disagreement for students to figure out.
- **What does the learner contribute?** If students click to reveal an explanation, try having them write their own first. Then have pairs resolve a difference in their explanations. See the [[icap-framework|ICAP framework]].
- **Who needs how much help?** Give beginners a worked example. Leave part of the next one for them to finish. Make hints available on request. Gradually withdraw hints as learners improve. Keep captions, screen readers and other accommodations available.
- **What happens after feedback?** Give students a chance to revise, explain a decision and try again in a different situation. An explanation on the last screen of a lesson may arrive too late to be of much use.

**Add two columns to your storyboard.** "What does the learner do?" and "What does AI do?" If a verb from your objective appears only in the AI column, you've found a good place to start redesigning.

### Who is doing the learning?

Suppose you've developed an online lesson in which students previously had to do the following.

- Read several articles.
- Identify the most important ideas.
- Compare different explanations.
- Organize those ideas into a concept map.
- Explain the relationships among the concepts.

You decide to make the lesson more engaging and accessible by incorporating an AI tool that summarizes the articles, identifies the main ideas, generates a concept map, and explains the relationships among the concepts.

Students love it. They complete the activity in half the time.

What happened to the learning objectives?

You may have just successfully automated most of the learning activity.

### "But we're reducing cognitive load."

Reducing [[cognitive-load-theory|cognitive load]] can certainly be helpful, particularly for students who are unfamiliar with a subject.

However, the instructional implications depend quite a bit on *which* cognitive activities you're eliminating.

For example, consider two uses of AI in a history course.

- AI helps a student navigate a poorly organized collection of historical documents.
- AI identifies the conflicting perspectives in those documents and develops an interpretation of why they differ.

If the learning objective involves interpreting conflicting historical accounts, there's a pretty important difference between these two uses.

The same AI-generated summary might be extremely helpful for one learning objective and counterproductive for another.

See [[cognitive-offloading|Cognitive Offloading]] and [[worked-examples|Worked Examples]].

### Reconsider what constitutes an interactive learning activity

One framework I find particularly useful for thinking about AI-enhanced instructional activities is Michelene Chi's [[icap-framework|ICAP framework]].

Consider four different ways of incorporating an AI-generated explanation into a lesson.

| Type of engagement | Example |
| --- | --- |
| Passive | Read an AI-generated explanation. |
| Active | Highlight important parts of the explanation. |
| Constructive | Develop an alternative explanation or identify an unstated assumption. |
| Interactive | Work with another student to resolve a disagreement about the explanation, building on each other's reasoning. |

Simply interacting with a chatbot doesn't necessarily constitute interactive engagement in the sense intended by this framework. A student could have an extensive conversation with an AI tool while contributing very little original thinking.

### Design for decreasing dependence on instructional support

There's a long history of research on [[scaffolding|scaffolding]], [[worked-examples|worked examples]], cognitive apprenticeship, and guided practice that is particularly relevant to designing AI-supported learning activities.

For example, you might design a sequence in which students do the following.

1. Study an example of someone solving a problem and explaining their decisions.
2. Complete a partially solved problem.
3. Solve a problem with hints available.
4. Solve a similar problem independently.
5. Apply what they've learned in an unfamiliar situation.
6. Evaluate an AI-generated solution containing a plausible mistake.

AI could be useful in developing and supporting every one of those activities.

The amount and type of assistance students need will vary considerably with their [[prior-knowledge|prior knowledge]]. Requiring a complete novice to struggle indefinitely before receiving any explanation can be just as counterproductive as immediately providing every answer.

### Reconsider what you mean by accessibility

AI can provide some very useful assistance with transcription, translation, alternative representations, organization, reading, and communication.

Be careful about assuming that an accommodation interferes with learning simply because it makes something easier.

For example, if a student uses [[speech-and-voice-technologies|text-to-speech]] to access a [[biology-education|biology]] textbook, and your objective is understanding cellular respiration, what educational purpose would be served by making it more difficult for that student to access the text?

The answer might be different in an activity specifically designed to assess independent reading fluency.

See [[ai-disabled-neurodivergent-learners|How Can AI Support Disabled and Neurodivergent Learners?]].

### Something to try on your next design project

Add two columns to your existing course alignment document or storyboard.

| Learning objective | What does the learner actually do? | What does AI do? |
| --- | --- | --- |
| Evaluate competing explanations | Identify assumptions and weigh evidence | Provide alternative explanations to evaluate |
| Diagnose an error | Locate and explain the error | Generate examples containing common errors |
| Communicate with a client | Ask questions and respond to concerns | Simulate a client with particular needs |
| Develop an argument | Select evidence and defend a position | Raise objections and identify possible weaknesses |

If most of the verbs in your learning objectives have migrated into the AI column, you may want to revisit your design.

**See also**

- [[designing-ai-into-learning|Designing AI Into Learning]]
- [[learning-design|Learning Design]]
- [[transfer-of-learning|Transfer of Learning]]
- [[universal-design-for-learning|Universal Design for Learning]]

## If you provide faculty or professional development

### Handout for faculty developers helping instructors make decisions about AI

**The short version.** If instructors leave a workshop more comfortable using AI, is that necessarily good news for students? Have instructors bring something they teach, revise it, try it and come back with evidence of what their students learned.

In [[ai-literacy-assessment-misalignment|a preprint involving 288 K–12 teachers]], 43 teachers consistently rated their AI literacy relatively high and performed less well on an assessment. Another 59 showed the opposite pattern. Some of us may need a little *less* confidence in how we're using AI.

**What I'd change about faculty development**

- **Start with a problem instructors are having.** Are students submitting work they can't explain? Ignoring feedback? Waiting too long to ask for help? Those problems call for different changes in teaching. Some won't require AI.
- **Let people discover what they're assuming.** Before showing a study's results, ask participants to predict them. Before demonstrating a tool, ask what they think a student could skip if they used it on one of their assignments.
- **Have participants practice making decisions.** Give them a plausible but misleading AI explanation, feedback that overlooks a misconception, or a disputed accusation of cheating. What would they do next? What evidence would change their minds?
- **Give colleagues time to work on their own courses.** Pair people who teach similar skills. Have them revise an assignment, design practice or plan a check for understanding. Give them time to try each other's revisions.
- **Follow up after they've taught the lesson.** Have colleagues compare a few anonymized samples of student work. What did students do differently? Who still had difficulties? What would you change next time?

**One change to your evaluation form.** Ask, "What will your students get to practice that they weren't practicing before?" Put a date on the calendar to find out what happened.

### How effective was your last AI workshop?

What percentage of participants subsequently did any of the following?

- Modified an assignment or assessment.
- Changed how they provided feedback.
- Incorporated an [[ai-literacy|AI literacy]] activity into a course.
- Changed how they addressed suspected academic misconduct.
- Collected better evidence of student learning.

How would you know?

We sometimes make the same assumptions about faculty learning that we're encouraging faculty to reconsider about student learning.

We provide a presentation, demonstrate some interesting tools, share a list of resources, and ask participants how useful they found the experience.

Then we hope they'll apply what they learned.

### "Faculty need to become more comfortable using AI."

Some certainly do.

Others may need to become a little less comfortable with some of the ways they're already using it.

In a [[ai-literacy-assessment-misalignment|study involving 288 teachers]], researchers compared teachers' self-reported AI literacy with their performance on an assessment of AI literacy.

Among the participants, 43 consistently rated themselves relatively highly while performing less well on the assessment. Another 59 showed the opposite pattern. Overall, the relationships between perceived and demonstrated competence were weak. This study was available as a preprint and involved K–12 teachers, so I'd be cautious about generalizing the precise numbers to [[higher-ed|college]] faculty.

Increasing confidence in using AI and increasing competence in using AI are different professional development objectives.

### Some alternatives to the traditional AI tools workshop

**1. Have participants try completing their own assignments using AI.**

Ask them to identify what students could avoid learning while still successfully completing the assignment.

Then give them time to redesign it.

**2. Have participants evaluate some actual examples.**

Here are a few possibilities, using fictional or appropriately de-identified examples where needed.

- Three student papers, some written with AI assistance.
- Several AI-generated multiple-choice questions containing different kinds of problems.
- AI-generated feedback on an intentionally flawed student response.
- A student [[academic-integrity|academic integrity]] case involving ambiguous evidence.
- An AI-generated lesson plan that looks impressive but provides few opportunities for students to practice.

Have participants make decisions individually before discussing them with colleagues.

**3. Incorporate prediction and feedback into your workshops.**

Before presenting research findings, ask participants to predict them.

For example, in a [[generative-ai-guardrails-harm-learning|high school math experiment]], students practiced with a general-purpose chatbot, a specially designed AI tutor, or no AI. Which group would participants expect to perform best on an exam without AI? How confident are they that they can identify AI-generated writing?

People may be more inclined to reconsider a belief when they've first had an opportunity to recognize that they hold it.

See [[refutation-text|Refutation Text]] and [[misconceptions|Misconceptions]].

**4. Develop [[discipline-specific-aied|discipline-specific]] learning communities.**

An English instructor, a welding instructor, a nursing instructor, and a calculus instructor may have considerably different concerns about AI.

Give participants opportunities to work with colleagues on particular problems associated with teaching their disciplines.

**5. Follow up after the workshop.**

For example, you might organize a three-session program.

| Session | Activity |
| --- | --- |
| Before the semester | Redesign an existing assignment with colleagues. |
| During the semester | Examine student work, student questions, and unexpected difficulties. |
| After the semester | Evaluate the results, revise the assignment, and share examples. |

### Something to reconsider

Suppose every AI tool you demonstrated in your workshops last year disappeared tomorrow.

How much of what participants learned would still be useful to them?

Knowledge of [[assessment|assessment design]], [[motivation|student motivation]], [[feedback|feedback]], [[learning-theories|learning science]], [[accessibility|accessibility]], [[verify-ai-output|verification]], and [[ethics|ethical decision-making]] would probably survive quite a few changes in technology.

I'd make those recurring themes throughout an AI professional development program.

**See also**

- [[faculty-development-ai|How Do I Design Faculty Development for AI That Actually Changes Practice?]]
- [[faculty-ai-competencies|Faculty AI Competencies]]
- [[educational-development|Educational Development]]

## If you develop educational software or AI tools

### Handout for educational software developers designing AI tools

**The short version.** A feature can work exactly as designed and make it easier for students to avoid learning. Before you ship it, ask what students will get *more* practice doing and what they'll get *less* practice doing.

Incidentally, the person who could make the best use of your AI feature might be a teacher or tutor. In [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|a randomized study of Tutor CoPilot]], 66% of students whose human tutors had access to AI suggestions passed an end-of-session check, compared with 62% in the comparison group. There was no significant difference on year-end math tests.

**Decisions to revisit before your next release**

- **Look at the default action.** Does "Improve my writing" replace a paragraph? Try pointing out an ambiguous sentence and letting the writer revise it. If typing is the obstacle, offer dictation.
- **Don't assume you know why someone made a mistake.** They might misunderstand the concept, the directions or the interface. Ask a question that distinguishes those possibilities. Let people correct the tool's assumptions.
- **Give learners control over help.** Offer examples, hints, undo and a way to start again. Don't trap a beginner in an endless series of questions. Let a student who says "Wait, I see it" finish.
- **Test what could go wrong for different users.** Try a correct answer with faulty reasoning and a valid solution missing from the answer key. Can a student who uses a screen reader review and correct the feedback? Give students a way to reach a person. Can the feature work without storing their conversations?

**What would convince you the feature helped?** Try a new task later. Report separately what students can do independently, what they can do with help and whether they can recognize an AI error. A single "mastery" score can hide all three distinctions.

### Would your product pass this test?

Suppose students use your educational application for an entire semester.

Their scores within the application improve. They complete more activities. They report that they find it helpful. Teachers report that it saves them time.

Then someone independently assesses the students' ability to apply what they've learned to unfamiliar problems.

There's no difference between students who used your application and students who didn't.

Would you still consider your product successful?

Possibly, depending on its purpose and costs. But if you're claiming that it improves learning, you've got a problem.

### "Once the underlying AI gets sufficiently intelligent, we'll have an excellent tutor."

Imagine hiring a calculus tutor who can do the following.

- Correctly solve every problem in your textbook.
- Instantly generate an explanation of every solution.
- Give students complete answers whenever they request them.

The tutor rarely finds out what students are thinking, doesn't notice when students are becoming increasingly dependent on assistance, and has no idea what students remember from one session to the next.

Would you consider that person an excellent tutor?

Being knowledgeable about a subject and knowing how to help someone else learn that subject are different competencies.

This distinction has a long history in educational research (see [[tpack|pedagogical content knowledge and TPACK]]).

### Every interface decision is potentially an instructional decision

Consider some of the alternatives available when a student encounters a difficult problem.

| Feature | Alternative worth investigating |
| --- | --- |
| Show answer | Show a related worked example |
| Generate explanation | Ask the student what they think is happening first |
| Rewrite my essay | Identify one area that needs clarification |
| Give me another hint | Ask the student to apply the previous hint |
| Congratulations! | Explain which part of the reasoning was effective |
| Continue to next lesson | Schedule a later opportunity to retrieve and apply the concept |
| Display a mastery score | Show what the student can do independently and with assistance |

These are design hypotheses worth testing. Some students will need more explicit instruction, and making every interaction an endless series of [[socratic-method|Socratic questions]] can be frustrating and ineffective.

### Consider developing AI tools for the people helping students learn

One of the more interesting examples is [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|Tutor CoPilot]].

Instead of replacing human tutors with AI, researchers developed an AI tool that provided human tutors with suggestions during tutoring sessions.

In a randomized experiment, students whose tutors had access to the tool were **4 percentage points more likely to demonstrate mastery** of the topic on an exit ticket. Among students working with lower-rated tutors, the difference was 9 percentage points.

This suggests some interesting alternatives to developing yet another general-purpose student chatbot.

For example, what if AI helped an instructor or tutor do any of the following?

- Identify a student's underlying misconception.
- Come up with a useful follow-up question.
- Recognize that several students are having the same difficulty.
- Develop a different representation of a difficult concept.
- Notice which students aren't getting opportunities to participate.

### Reconsider what personalization means

Giving every student a slightly different explanation of the same material is one relatively limited form of [[personalized-learning|personalization]].

Suppose two students answer the same math question incorrectly.

One doesn't understand fractions. The other understands fractions perfectly well but misinterpreted the wording of the question.

They probably need different instructional interventions.

A genuinely useful [[adaptive-learning|adaptive system]] should help identify those differences, acknowledge uncertainty about its diagnosis, and give students and instructors opportunities to correct its assumptions.

### What should you be measuring?

In addition to [[usability-research|usability]], engagement, completion, and satisfaction, consider measuring the following.

- Performance on independently developed assessments.
- Retention several weeks or months later.
- [[transfer-of-learning|Transfer to unfamiliar problems and situations]].
- Changes in the amount of assistance students require.
- Students' ability to recognize their own mistakes.
- Differences in outcomes among students with different levels of prior knowledge, language proficiency, and [[accessibility|accessibility]] needs.
- Additional work the system creates for instructors.
- What happens when the system provides incorrect or inappropriate guidance.

And give faculty and students meaningful control over how the system operates and what happens to their data.

**See also**

- [[designing-educational-ai-software|Best Practices for Designing Educational AI Software]]
- [[developing-ai-tutor|Developing an AI Tutor]]
- [[what-personalized-learning-means|What Does Personalized Learning Mean?]]
- [[checking-whether-educational-ai-works|Checking Whether Educational AI Works]]
- [[pedagogical-safety|Pedagogical Safety]]

## If you are an educational administrator or policymaker

### Handout for administrators and policymakers making decisions about AI

**The short version.** If everyone at your institution used AI twice as often next year, would you consider that a success? Decide which student outcome you want to improve. Try a small pilot and compare it with the help students already get.

**If students aren't getting help, find out why.** A chatbot available at midnight could help a student who works evenings. It may do very little for someone who doesn't recognize that they're falling behind.

**Before you adopt, require or renew a tool**

- **Compare ways of solving the same problem.** What would the same money buy in tutoring hours, advising, accessible materials or faculty time to improve courses? Include training, technical support and time spent correcting errors.
- **Ask what improved and for whom.** Request a comparison with what students do now. Look at later learning, completion and access to help. Find out who stopped using the service and why.
- **Try your policy on real decisions.** Ask students, faculty and advisors separately whether translating directions, revising a draft and generating a solution are permitted. If their answers differ, give examples and clarify who decides.
- **Give students a way to challenge mistakes.** In [[ai-scoring-language-bias-physics|a study of 116 physics explanations]], all 11 automated approaches tended to underrate understanding when students expressed themselves less clearly. Check errors across groups. Name a person who can reverse a decision in time to matter.
- **Protect access and privacy.** Find out what gets saved, who can see it and what happens when students can't pay, can't use the interface or decline to provide personal information. Offer another way to get the same help without a penalty or a longer wait.

**Agree on a reason to change course before you start.** For example, "If we get faster replies but fewer students get their problems resolved before the deadline, we'll restore evening staffing." Give students a voice in that decision.

### Suppose you had an additional \$100,000 to spend on improving student success.

Which of the following would you invest in?

- A campus-wide AI assistant.
- Additional human tutors.
- An AI assistant for existing tutors.
- An AI detection service.
- Faculty release time to redesign high-enrollment courses.
- Additional academic advising.
- A faculty development program.
- Emergency financial assistance for students.

What information would you need to make that decision?

Now consider how your institution is currently making decisions about purchasing AI products.

Are the alternatives being compared with one another?

### "We need an AI strategy."

You probably do.

You might also want to consider whether your existing strategies for improving student learning, retention, accessibility, workforce preparation, and faculty effectiveness adequately address the opportunities and problems associated with AI.

For example, if students aren't taking advantage of existing tutoring services, making an AI tutor available 24 hours a day may help with scheduling difficulties.

It may do considerably less for students who don't recognize that they're struggling, feel embarrassed about asking for help, or don't know how to formulate a useful question.

Providing access to an educational resource and getting students to benefit from that resource are two different problems.

See [[help-seeking|Help-Seeking]] and [[student-support-and-success|Student Support and Success]].

### Reconsider how you're developing AI policies

Here's a relatively simple way to evaluate your institution's [[educational-policy-ai|AI policy]].

Give a group of students, faculty members, advisors, and administrators the same scenarios.

For example, imagine that a student does each of the following.

- Uses AI to translate assignment instructions.
- Uses AI to generate an outline for a paper.
- Uses AI to identify grammatical errors.
- Uses AI to rewrite several paragraphs.
- Uses AI to explain why their computer program isn't working.
- Uses AI to generate practice questions from their notes.
- Uses an accessibility tool that incorporates [[generative-ai|generative AI]].

Ask participants to indicate whether each activity is permitted, prohibited, requires disclosure, or depends on the particular assignment.

Then compare their answers.

If the people responsible for developing and enforcing the policy can't agree on how it applies to common situations, you might reconsider how reasonable it is to expect students to understand it.

### Be particularly cautious about automated decisions affecting students

AI tools can potentially assist with grading, advising, identifying struggling students, and allocating support services.

They can also systematically disadvantage particular groups of students.

For example, in a [[ai-scoring-language-bias-physics|study of 116 written explanations of physics concepts]], researchers evaluated 11 different [[automated-assessment|automated scoring]] approaches. All tended to underestimate conceptual understanding in explanations of lower linguistic quality.

Interestingly, similar problems have been identified with human graders as well.

An overall accuracy or agreement score can conceal some very consequential differences in who is receiving an inaccurate assessment.

For any consequential use of AI, I'd want answers to a few questions.

- Who is responsible for reviewing decisions?
- How can a student question or appeal a decision?
- How often does the system make mistakes, and with whom?
- What information is being collected and retained?
- What happens if students can't or prefer not to use the system?
- What happens if the vendor changes its terms, models, or pricing?

### Some questions to ask AI vendors

1. What did students actually learn as a result of using your product?
2. How was that learning measured?
3. What were students in the comparison group doing?
4. How well did students perform when they weren't using your product?
5. How much did they remember several weeks or months later?
6. Which students benefited least?
7. Has anyone independent of your company replicated the findings?
8. What additional faculty time, training, support, and infrastructure will we need?
9. Would we get similar results using something considerably less expensive?
10. What evidence would convince you that your product isn't appropriate for our institution?

That last question might be particularly interesting.

### Something worth investing in regardless of which AI tools you purchase

Give faculty the time, assistance, and opportunities to work with colleagues and instructional designers to improve their courses and assessments.

An investment in faculty members' ability to design effective learning experiences, evaluate evidence, and exercise professional judgment may continue to benefit students long after your current AI subscription expires.

**See also**

- [[institutional-ai-policy|How Do We Write and Implement an Institutional AI Policy?]]
- [[adopting-ai-options-and-issues|Options and Issues in Adopting AI]]
- [[governance|AI Governance]]
- [[equity-in-ai-education|Equity in AI Education]]
- [[should-we-use-ai-detectors|Should We Use AI Detectors?]]

## If you conduct educational research

### Handout for researchers studying whether AI improves learning

**The short version.** Could students turn in better papers, earn higher grades and report learning more, all while learning less? Include a task that shows what students can do with what they learned a week or a month later.

In [[generative-ai-guardrails-harm-learning|a high school math experiment]], students using a general-purpose chatbot did better during practice and worse on an unassisted exam than students without AI. In [[kestin-ai-tutoring-outperforms-active-learning-rct-2025|two college physics lessons]], students using a specially designed tutor made larger immediate gains than students in an active learning class. Which study tells us whether AI works?

Neither answers that question in general. I'd be more interested in *what the students and teachers did differently* and how that might account for the results.

**Questions worth settling before you collect data**

- **Which capability are you studying?** Distinguish doing the work independently, doing it well with AI and recognizing when to question AI. Each calls for a different assessment.
- **What are you comparing?** If only one group gets practice, hints and opportunities to revise, you're comparing two instructional approaches. Add a group with similar support if you want to isolate what AI contributes.
- **What actually happened?** Document the model, instructions, materials and teacher involvement. Examine how students sought help, used feedback or overruled advice. Two students with access to the same tool may have had very different experiences.
- **What lasted?** Include an unfamiliar task and a delayed check. If collaboration with AI is the goal, include situations in which its suggestions are plausible but wrong.
- **Whose experience is missing?** Look for differences by prior knowledge and access. Report who dropped out and how uncertain the estimates are. Protect privacy when reporting on small groups.

**Before submitting the paper**, replace "AI improved learning" with a sentence naming the learners, the activity, the comparison, what improved, when you measured it and what help was available.

### What would someone be justified in concluding from your study?

Suppose you found that students using AI did all of the following.

- Completed an assignment more quickly.
- Produced higher-quality papers.
- Reported greater satisfaction.
- Reported that they learned more.
- Received higher course grades.

Would you be justified in concluding that AI improved student learning?

Possibly. But you could also obtain all five of those results in a situation in which students learned less.

This is one of the more consequential methodological problems in [[research-methods-aied|AI in education research]].

### Reconsider the dependent variable

Consider the following distinctions.

| If you're interested in… | Be careful about relying exclusively on… | Consider also measuring… |
| --- | --- | --- |
| Learning | Quality of AI-assisted work | Independent performance and delayed retention |
| [[critical-thinking|Critical thinking]] | A self-report critical thinking scale | Evaluation of unfamiliar claims and evidence |
| AI literacy | Confidence using AI | Detection and correction of plausible AI errors |
| Metacognition | Perceived improvement | Accuracy of predictions about one's own performance |
| Engagement | Clicks, messages, and time on task | Explanations, revisions, questions, and reasoning |
| [[ai-feedback-quality|Feedback effectiveness]] | Quality of feedback generated | How learners use feedback and perform subsequently |
| [[creativity]] | Quality of a generated product | Independent idea generation and diversity of subsequent solutions |
| Faculty development | Attendance and satisfaction | Changes in [[pedagogy|teaching practices]] and [[student-experience|student experiences]] |
| Equity | Average performance | Differences in benefits, errors, and access across groups |

See [[self-report-measures|Self-Report Measures]] and [[assessment-validity|Assessment Validity]].

### "Does AI improve learning?"

Does using books improve learning?

Does working with another person improve learning?

Does using the Internet improve learning?

These are all potentially researchable questions, although you might have difficulty figuring out what to do with the answers.

An AI system can function as a textbook, answer key, tutor, simulated patient, editor, collaborator, calculator, search engine, coach, or someone who completes your homework for you.

Sometimes within the same conversation.

We need considerably more specificity about what people are doing with AI, what they would otherwise have been doing, and what changes as a result.

### Pay more attention to the comparison condition

Suppose an AI tutor provides students with individualized practice, immediate feedback, worked examples, hints, and opportunities to correct their mistakes.

Students in the comparison group listen to a lecture.

If the AI group performs better, how much of the difference is attributable to AI?

What would happen if you provided the comparison group with the same practice opportunities, feedback, examples, and hints using conventional instructional materials?

This is a variation on a decades-old debate in educational technology research about the relative contributions of instructional media and instructional methods.

AI complicates that debate considerably, since it can dynamically participate in and modify the instructional method itself.

### Consider some alternative theoretical perspectives

Much of the discussion around AI involves an implicit assumption that knowledge is something that can be transferred from one information-processing system to another.

If learning primarily consisted of receiving accurate, appropriately formatted information, the educational problem would be considerably simpler than it is.

Several other perspectives suggest different research questions.

| Theoretical perspective | Example research question |
| --- | --- |
| [[constructivist|Constructivism]] | How does AI assistance influence learners' construction and revision of their own explanations? |
| [[sociocultural-learning|Sociocultural Learning]] | How does AI change participation, apprenticeship, dialogue, and relationships within a learning community? |
| [[distributed-cognition|Distributed Cognition]] | What capabilities emerge from the combined activity of people, AI systems, and other resources? |
| [[embodied-learning|Embodied Learning]] | What happens when physical manipulation, perception, experimentation, and action are replaced by language-based explanations? |
| [[situated-learning|Situated Learning]] | Can learners apply what they learned through AI-supported activities in the situations in which the knowledge is actually needed? |
| [[self-determination-theory|Self-Determination Theory]] | Under what conditions does AI support or undermine [[self-determination-theory|autonomy, competence, and relationships]]? |
| [[activity-theory-aied|Activity Theory]] | How does introducing AI change the goals, roles, rules, and division of labor within an educational activity? |

For example, imagine trying to teach someone to ride a bicycle entirely through a conversation with an extremely knowledgeable AI tutor.

Now consider how much of our understanding of more abstract concepts (force, equilibrium, acceleration, limits, rates of change, etc.) might also involve experiences of acting upon and interacting with the world.

What might an AI tutor designed from an embodied or enactivist perspective look like?

Perhaps it would spend considerably less time generating explanations and considerably more time getting students to manipulate objects, make predictions, observe phenomena, test ideas, and reconsider their interpretations.

These are theoretical and design possibilities that I'd particularly like to see investigated.

### Some research questions I'd like to see more attention given to

- What happens when students have access to AI throughout an entire degree program?
- How do students who initially develop expertise without AI differ from those who develop expertise with extensive AI assistance?
- What kinds of knowledge and experience are necessary to recognize AI-generated errors?
- When does [[cognitive-offloading|cognitive offloading]] free up resources for more sophisticated thinking, and when does it interfere with the development of expertise?
- How does AI affect students' willingness to persist, seek help, tolerate uncertainty, and revise their beliefs?
- How does extensive interaction with AI affect students' interactions with instructors and other students?
- Can AI help instructors become more effective teachers even when the AI is no longer available?
- What relatively inexpensive, non-AI interventions produce comparable or better educational outcomes?
- How can we design educational AI that helps people become progressively less dependent on its assistance?
- What educational capabilities become possible through sustained [[human-ai-collaboration|human-AI collaboration]] that neither could accomplish independently?

That last question is particularly important. Measuring independent performance is essential when we're interested in the development of independent capabilities. It doesn't capture everything we might legitimately want students to learn about working with other people and technologies.

We need good measures of both.

**See also**

- [[limitations-in-aied-research|Limitations in AI in Education Research]]
- [[research-gaps-aied|Notable Gaps in the Research Literature]]
- [[evaluating-ai-interventions-methods|Evaluating AI Interventions]]
- [[reporting-interpreting-aied-research|Best Practices for Reporting and Interpreting AI in Education Research]]
- [[theories-and-frameworks|Theories and Frameworks]]

## A few things to keep in mind about AI in education research

Having thousands of research articles on a topic doesn't necessarily mean we have that many independent, equally reliable pieces of evidence supporting a particular conclusion.

Some of these articles are experiments, some are surveys, some are literature reviews, some describe the development of new technologies, some are theoretical papers, and some are preprints that haven't yet undergone peer review.

Also, a considerable amount of [[history-of-aied|research on AI in education predates the release of ChatGPT]].

There are several reasons to be cautious about interpreting individual findings.

- Many studies involve relatively small numbers of participants in particular courses or institutions.
- Many measure relatively short-term outcomes.
- Some rely heavily on participants' perceptions of their own learning.
- Some compare substantially different instructional approaches.
- AI tools can change considerably between the time a study is conducted and the time it's published.
- The students who choose to use a particular technology may already differ from those who don't.
- An average improvement can conceal substantial differences in who benefits and who experiences difficulties.

See [[limitations-in-aied-research|Limitations in AI in Education Research]] for more information.

I'd be particularly cautious about generalizing from a headline indicating that AI improves or harms learning by some particular percentage.

However, we also don't have to wait another ten years to make informed educational decisions.

We already have decades of research on learning, memory, motivation, feedback, practice, instructional design, human-computer interaction, and the development of expertise that can help inform those decisions.

AI gives us some interesting new ways to apply, investigate, and occasionally reconsider that research.

## One final thought

Imagine that you could acquire all the products of someone else's education.

You could have all their completed assignments, their notes, their research papers, their computer programs, their [[technical-and-professional-writing|lab reports]], their correct answers to exam questions, etc.

Would you then have their education?

Obviously, there are some fairly important things missing.

Now imagine that you had access to someone who could provide you with additional explanations whenever you needed them, help you practice things you were struggling with, challenge your assumptions, introduce you to alternative perspectives, simulate situations you might encounter in your career, and give you feedback whenever you attempted something new.

What might you be able to learn that you previously couldn't?

AI potentially makes both of these scenarios available to considerably more people.

**Which of these experiences are we designing our educational systems to encourage, reward, and make possible?**

## Where to go next

If you'd like to explore some of the research behind these recommendations, you might start with the following.

- [[top-10-findings-ai-education-instructors|The Top 10 Findings From AI in Education Research]]
- [[addressing-common-misconceptions-ai-education|Common Misconceptions About AI in Education]]
- [[does-ai-help-students-learn|Does AI Help Students Learn?]]
- [[what-not-to-do-ai-education|What Should Educators Avoid Doing With AI?]]
- [[making-ai-better-at-supporting-learning|How Can We Make AI Better at Supporting Learning?]]
- [[interpreting-and-applying-aied-research|How to Interpret and Apply AI in Education Research]]
