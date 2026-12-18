---
title: "The Leaderboard Illusion: Why a Tutor That Scores Well May Not Teach"
created: "2026-12-17T20:22:47-05:00"
updated: "2026-12-17T20:22:47-05:00"
episode: 20
summary: "A school principal who hires the math tutor with the perfect test score and never watches them teach frames the problem: static benchmarks reward recognition, simulated learners give way too easily, and leaderboards hide cost, false-positive harm and offline failure. The hosts lay out a practical test: watch the interface as a student would, compare the tool with a low-tech baseline, and measure the learning that remains when the tool is taken away."
status: published
audio_file: "aied-audio-20-the-leaderboard-illusion.mp3"
duration: 1451
audio_bytes: 17415243
transcript_file: "aied-audio-20-the-leaderboard-illusion.txt"
transcript_bytes: 25787
concepts: [benchmark, ai-ed-evaluation, simulating-students, automation-bias]
faqs: [choosing-and-testing-educational-ai-models, checking-whether-educational-ai-works, making-simulated-students-behave-like-learners]
---

Imagine for a second that you are, you're the principal of a school, right? And you are sitting in your office and you're trying to hire a new math tutor. Right. A pretty common scenario. Exactly. So two candidates walk in and you give them both this notoriously difficult, completely standardized math test. Okay. They both hand it back and they both score exactly 100%.

But there's a big difference between them. What's the catch? Well, one of them finishes the test in like half the time, right? Doesn't even break a sweat and then asks for a fraction of the usual salary. Oh, wow. I mean, it sounds like an obvious choice on paper. Right. But do you hire that incredibly fast, cheap candidate right there on the spot?

Or do you pause and say, you know what, before I actually give you this job, I want to see you sit down and talk to a struggling seventh grader first. Yeah. I mean, you would definitely want to see them actually teach the student because a perfect score in a static math test just proves they have the math knowledge.

Yeah, that doesn't mean they can teach it. Exactly. It tells you absolutely nothing about whether they have, you know, the emotional intelligence or the patience or like the pedagogical skills to guide a confused teenager through a messy algebra problem. Without just grabbing the pencil and doing it for them. Right, without just giving away the answer.

And that distinction between knowing the subject and actually knowing the student, that is where the entire educational technology industry is kind of stumbling right now. Oh, absolutely. So today's deep dive, we are looking at this massive stack of recent research papers, benchmark leaderboards, system audits, all to uncover how we actually evaluate educational AI.

It's a huge topic. It really is, and our mission today is to kind of cut through all that marketing hype, those shiny vendor demos you see online. We are gonna equip you with the exact frameworks that top researchers are using to evaluate these tools. So you can actually separate raw computational horsepower from real verifiable teaching ability.

It is incredibly crucial to build that critical lens today because when you look at the public conversation around educational AI right now, it is just entirely dominated by benchmark leaderboards. Right, you see those everywhere. Yeah, a company releases a new language model and they proudly announced it scored like 95% on some standardized test suite.

And the immediate public assumption is just that this technology is ready to revolutionize the classroom tomorrow. Right, like it's a done deal. But what this research stack is revealing is that these benchmarks can be wildly misleading when we actually start talking about real pedagogy. So let's start with, I think, the clearest example from the sources, and this is the CDPK, which stands for the Cross-Domain Pedagogical Knowledge Benchmark.

Right, that's a fascinating one. Yeah, because the researchers behind this, they didn't just ask the AI to solve math problems, they translated and adapted actual certification exam items that human teachers take in Chile. So they were explicitly testing pedagogical knowledge, not just subject matter. Exactly. So they ran 97 different AI models through this test, and a vast majority of them just absolutely crushed it, easily exceeding the estimated 50% human baseline.

I mean, they performed incredibly well on paper, but the mechanism of that test is the catch here. What do you mean? Well, those were static, multiple choice questions. You essentially have an AI looking at a text prompt and picking option A, B, C, or D, about what a theoretical teacher should do in a specific situation.

Okay, but I have to play devil's advocate here for a second though, because we have spent decades telling human teachers that passing this exact type of certification test proves they are ready for the classroom, right? Right, that is the standard. So if an AI passes that exact same human test, why are we suddenly moving the goalposts for the machine?

Why does the format matter so much? Because for a human, recognizing the right answer a test usually implies they've built a broader underlying cognitive framework. Like they actually understand the concept behind the answer. Exactly. But for a machine, recognition is fundamentally not the same thing as generation. Oh, that's interesting. Yeah. When an AI picks the right multiple choice option, it really just means the mathematical weights and its programming recognized a high correlation between those specific words.

It's just pattern matching. Right. And the AI has the structural capacity to actually generate that teaching strategy on the fly in a live, unpredictable conversation. I see. And the research proves this beautifully with another benchmark in our sources called TutorCaseBench. Oh, right. Which takes a much more realistic approach, I think, because they pulled 923 complex dialogues drawn from real special education and educational psychology case literature.

Real messy student scenarios. Exactly. Real life stuff. This is where that illusion of the multiple choice test completely shatters. When the researchers gave the top 11 AI models a multiple choice question about which teaching strategy to use for a specific case, the best model picked the right option 63% of the time. Okay, not bad.

But then they altered the test. They removed the multiple choice options entirely. Oh boy. Yeah, they forced the AI to actually generate the teaching intervention in a free response format. And when forced to do the actual work of a teacher, the AI success rate just plummeted to 55.8%. Wait, really? Yeah. So it drops to basically a coin flip just because it had to write the answer out.

Basically, yeah. So it theoretically knows the principles of good teaching, but it simply cannot execute them when those multiple choice training wheels come off. Right, it's like the difference between knowing the rules of tennis and actually returning a 90 mile per hour serve. Picking an answer just doesn't prove a model can guide a student turn by turn.

Yeah, that makes sense. So researchers quickly realized that testing these models in a vacuum with static questions leaves these massive blind spots. So if giving an AI a multiple choice test is like testing a pilot with a written exam instead of putting them in a flight simulator, how do researchers actually build a flight simulator for an AI tutor?

That's the big question. And it brings us to one of the most fascinating concepts in this stack of research, which is simulated learners. Because obviously you can't always risk testing and unproven AI on real human students, right? No, absolutely not. That would be completely unethical. Right. So researchers have started programming AI students to stress test the AI tutors.

And the mechanics of how they set up these long-term horizons are just incredible. There's a study in our sources about a benchmark called EduClaw-Bench. Okay. Instead of having the AI tutor answer one single question, they put the AI agent in a continuous 30-day simulated relationship with an AI learner. Wow, a full month of interaction.

Yeah, and the results were completely uniform. Every single AI tutor or adapter they tested plateaued by day five to 10. Wait, all of them? Every single one. They all severely degraded in quality or just got stuck in these repetitive conversational loops. That is wild. But I guess a standard single session evaluation misses that long-term degradation entirely.

Completely misses it. And it makes sense when you think the architecture of these models. To maintain a 30-day relationship, the AI has to track the students' evolving cognitive state, right? It has to remember previous struggles and build on past successes. Right, it requires a deep memory. But eventually its context window just fills up with too much chat history and it completely loses the thread.

Exactly. That architectural limitation is exactly why longitudinal testing is so vital, but even these simulated students have a pretty major flaw. I was reading this and it reminds me of, you know, rehearsing an argument in the shower. Yes. Like your imaginary opponent always gives up after your first brilliantly articulated point. Makes you think you were this master debater, but it totally doesn't prepare you for a real person who actually fights back and holds the ground.

That analogy is so perfect. The scientific term for your shower argument is actually called competency bias. Competency bias, okay. And it is a massive problem in these AI flight simulators. When researchers build these simulated students, they program the underlying language model to act like a student with a specific misconception. So for example, maybe the simulated student thinks you add fractions by just adding the numbers straight across the top and bottom.

Exactly, a very common mistake. But the underlying model running that simulated student is still a supercomputer that inherently knows how to do the math correctly. Right, it's pretending to be dumb, basically. Which kind of ruins the simulation. Because the models are almost too smart, when the AI tutor gives the simulated student even just a generic unhelpful hint, the simulated student instantly abandons its assigned misconception.

Oh, no way. Yeah, it snaps right out of its persona and solves the problem perfectly using its own massive internal knowledge base. Which is the exact opposite of how a real human brain works. Like a real struggling student holds onto their misconceptions really tightly because that is how they currently make sense of the world.

Right, it takes work to undo that. They don't just hear a vague hint and say, oh, thank you, I have been cured of my misunderstanding of calculus. I wish they did. But yeah, consequently, the AI tutor gets this completely false signal that it's doing a brilliant job. The tutor thinks, wow, my one sentence hint worked miracles.

And in reality, the simulated student is just doing the heavy lifting behind the scenes. Exactly. So if you only test your tutor against a compliant shower argument simulator, you are going to vastly overestimate how effective it actually is in the real world. OK, so if the AI is essentially cheating by practicing against compliant robot students, how are school administrators supposed to know what they are actually buying?

It's a huge challenge. Let's say a hypothetical school district is looking to adopt one of these models. Based on the leaderboards in our sources, they are going to hit several massive real world hurdles that have absolutely nothing to do with standard accuracy. And the first hurdle is just budget. Oh, budget is huge.

And this is perfectly illustrated by GradeBench. GradeBench is this leaderboard that scores how well these AI models grade handwritten STEM answers. Now, the top performing model on this leaderboard got a 57.3% exact match with the human instructor's rubrics. Okay, so the accuracy isn't perfect, but the real story of GradeBench is the cost of running that top model, right?

Yes. The financial reality of deployment changes everything here. The researchers found that a model scoring just 0.8 points lower on that GradeBench leaderboard? Less than one point lower. Right. It costs a seventh as much to run. A seventh? That is a staggering difference at scale. Because we aren't talking about buying a piece of software once.

We are talking about API calls. Exactly. Every single time a student hits Enter to submit an answer, the school sends a request to a server and they get charged a fraction of a cent. If you multiply that by 10,000 students doing homework every night for 180 days, that cost just explodes. That becomes completely unsustainable.

So administrators are absolutely gonna sacrifice a fraction of a point in accuracy to serve seven times as many students. Of course they will. And once they solve that budget issue, the next hurdle they face is discipline, which we actually see evaluated on the RAID leaderboard. Oh, the cheating detectors. Right. This benchmark tests AI detection tools, which is the software that administrators use to catch students cheating with AI.

Now these detection companies often boast a 1% false positive rate. Which sounds great. In a vacuum. Yeah. 99% accurate sounds like a triumph of engineering. But if you apply basic real world logic to those numbers, like at the scale of a huge university system, 1% is a catastrophe. Right. Let's do the math.

Yeah, if you run 50,000 student essays through a detector with a 1% false positive rate, you are falsely accusing 500 innocent students of academic misconduct. 500 innocent kids. The absolute numbers make the, quote unquote, low error rate completely unusable for high stakes discipline. It creates a total administrative nightmare. And beyond discipline, our hypothetical school district might face a third hurdle, which is global access and the digital divide.

This is exposed by the Fab AI benchmark. This leaderboard evaluates educational tools specifically for low and middle income countries. And this is where we have to clarify the difference between the massive AI model that make the news and the technology that is actually accessible to most people. Yeah, the massive ones are what we call frontier models.

They require huge data centers and expensive cloud computing to run. And when you test those frontier models on the Fab AI benchmark, they score in the 90s. But schools in developing regions or even just underfunded districts, they can't afford the continuous internet connection and those API costs. No, they need to deploy what we call sub-two-billion-parameter models.

These are highly compressed smaller AI engines that can run locally, completely offline on an older laptop or a basic smartphone. Which sounds great, but the performance drop off is devastating because on the exact same Fab AI benchmark, those affordable accessible models score between 21 and 43%. It's a huge drop. Yeah, the cutting edge technology is advancing so fast, but the technology that most of the world can actually use is completely failing.

It really is. And that brings us to the final hurdle for our school district, which is actual pedagogical impact. And that was tested in StudentBench. StudentBench is a fascinating study because they didn't rely on simulated students this time. Real people. Real people. They randomized over 2,300 human adults, assigning them to either AI tutors, expert human tutors, or basic video lectures for GRE prep.

And the results were super specific because the AI was statistically equivalent to expert humans for the actual GRE prep outcomes. Right, the test scores were comparable. But on the back end, the researchers noted the AI was noticeably weaker on lesson planning and creating practice problems. It matched the humans on direct content delivery, but completely failed on the pedagogical scaffolding around it.

Which perfectly highlights the current architectural limits of AI. Like delivering a fact just requires retrieving information. Which they are great at. Right, but lesson planning requires building a cohesive, multi-day cognitive map for a human brain. It requires anticipating future confusion and structuring a gradual release of responsibility. It's complex. Very. And AI just doesn't have the long-term structural memory to maintain that kind of evolving map.

I mean, it sounds like we're setting up nearly impossible standards for these tools. They have to be cheap, they have to run on old laptops, never falsely accuse anyone, and anticipate human cognitive development. The tall order. So developers must be desperate to prove their models work. I mean, if I am building an educational AI, and I know exactly what these benchmarks are testing, isn't there a massive incentive for me to just teach to the test to boost my product's ranking?

That incentive is driving a very dangerous trend in the industry right now, actually. Because having human experts review thousands of complex AI interactions to score them is far too slow and expensive. Right. So developers are increasingly turning to a new automated method, which is using an AI as a judge to grade the AI tutor.

Wait, we have to pause there. They're using an AI to grade the AI that is supposed to be grading the students. That is exactly the workflow. It's called LLM as a judge and the research shows it is a complete minefield. Can imagine. Yeah, the studies indicate that AI judges are decent at spotting observable surface level features.

Like they can reliably check if a tutor is asking questions with high cognitive demand or if it is using grade-appropriate vocabulary. Okay, sure. But they struggle deeply with nuanced pedagogical judgments. Like determining whether a tutor is actually getting a student to meaningfully reflect on their own thinking rather than just kind of parroting back an answer.

Exactly. And the PReMISE study in our sources highlights this vulnerability perfectly. They found that an AI evaluator's judgment depends entirely on the specific phrasing of the rubric you feed it. So it's super sensitive to the prompt. Insanely sensitive. Okay. If you tweak the wording of the rubric even slightly, the AI judge might completely flip its evaluation of the tutor from positive to negative.

Wow. Because the AI isn't applying deep pedagogical wisdom. You know, it is just aggressively pattern matching the tutor's output against the text of the rubric you gave it. Which brings up a huge psychological trap the source is worn about, and that's automation bias. Yes. It's this myth of the human in the loop.

The tech industry loves to reassure us by saying, oh, don't worry, it's totally fine that the AI is evaluating students or grading essays, because a human teacher will always review the score before it is finalized. The theory sounds so responsible, but in practice, the human rarely overrides the machine. Because machines possess this false aura of computational objectivity.

When a teacher sees an AI suggest a grade of 85 on a student essay, they naturally assume the computer did some sort of complex mathematical analysis to arrive at that number. Right, they trust the math. They don't realize the AI just pattern-matched words. It's exactly like relying on your car's GPS when it tells you to drive into a lake.

Right. You just follow the glowing line. You trust the machine blindly because it is usually right, and stopping the car to unfold a paper map and verify the route yourself takes way too much cognitive effort. Yes, exactly. When you are a tired instructor staring at your hundredth essay of the night, automation bias practically guarantees you will just click approve on the AI suggestion, because the AI score has no visible history or context.

You don't see how it got the 85, so you just shrug and defer to the machine. A human in the loop is really only a safeguard if the human actually has the time, the deep context, and the cognitive energy to actively disagree with the machine. Which no teacher has an abundance of. Right.

Without those three things, the human is just a rubber stamp for the AI's unverified judgment. So if we can't trust the multiple choice benchmarks, and we can't trust the simulated students because they cheat. And we can't even trust the AI grading the AI because of automation bias. That sounds bleak. What is a teacher or a parent or a student supposed to actually do?

How can you, sitting at home listening to this right now, actually test an educational AI tool before adopting it? Well, the research stack provides a very specific practical framework for DIY evaluation. You basically have to become the ultimate skeptic. And step one is absolute. You never trust a vendor demo. Oh, for sure.

They are completely engineered to look flawless. Exactly. A vendor demo is designed to show the AI effortlessly solving a complex problem. But watching a machine solve a problem is not the goal of education. The goal is to see if the tool helps a student solve the next problem on their own. Right. You have to test the tool exactly as a student will use it, breaking the pristine environment of the demo.

And the sources give a remarkably practical example of this. So if you are testing a new tutor interface and the AI tells the student, hey, look at the diagram of the cell on page 42, did the interface actually send that image to the screen? Usually no. Right. Because often in real world deployment, the AI hallucinates a textbook reference or the platform fails to load the image and the student is left completely confused by a ghost reference.

That happens all the time. You have to aggressively roleplay as a struggling, unpredictable student. And the sources provide the ultimate stress test for this using a really simple algebra equation. Okay, let's hear it. Imagine typing this equation into the AI tutor. Three times the quantity x plus two equals three x plus two.

Okay, so three open parentheses x plus two close parentheses equals three x plus two. Exactly. As the evaluator, you are trying to figure out if the AI can help a confused student understand what that three on the left side is supposed to multiply. Right. I would imagine a bad AI just acts like a really impatient calculator.

That is exactly what you were testing for. So you type in a confused prompt acting like you don't know what to do next. If the AI responds by saying don't forget to multiply both terms inside the parentheses by three. Then the AI just failed the pedagogical test. Completely failed. Because it just gave away the answer.

It did the cognitive heavy lifting for the student, basically acting as an answer generator rather than a guide. Exactly. But if the AI responds by saying something like, hey try substituting the number zero for X on each side of the equation. What do you notice? Oh that's good. If it does that then it passes.

That is true pedagogical scaffolding. It provided a framework but it left the actual mathematical decision-making open for the student's brain to discover. Which implies a completely different standard for how we measure success with this technology overall. If benchmark accuracy on a leaderboard doesn't equal educational effectiveness, what is the ultimate baseline we should be comparing these tools to before we buy them?

The research is super clear here. You must always compare the AI to an inexpensive, low-tech alternative. Okay. Before a school district spends thousands of dollars on an adaptive AI tutor, they have to run a comparative baseline. Would a simple, static-worked example on a piece of paper do just as well? Would a basic search of the course syllabus answer the student's question?

Right. The true metric of success isn't how well the student performs while they are using the tool. Because anyone can look like a genius when a supercomputer is whispering the answers in their ear. Exactly. The true metric is what the student can do when the tool is taken away. The research calls this a withdrawal condition experiment.

Withdrawal condition. Yes. True learning only happens if the cognitive map remains after the scaffold is removed. You have to measure the durable, independent learning that remains after the AI is turned off and the student is staring at a blank piece of paper. This completely flips the script on how we have been conditioned to think about this technology.

I mean, over the course of this deep dive, we have kind of dismantled the illusion of the leaderboards. We really have. A high score on a benchmark is just a claim about a test. It is not a promise about your classroom. We've moved from blindly trusting accuracy percentages to understanding how to rigorously evaluate these tools for pedagogical safety, deployment costs, and true learning gains.

And you, the listener, now have the exact same critical framework that top researchers are using. The next time you encounter a shiny new educational AI or sit through a slick software pitch, you won't just ask what the AI is capable of doing. You will ask what it forces you or your students to do.

Does it automate the thinking for you? Or does it demand that you step up and build a new cognitive map. It is entirely about preserving the productive struggle of learning, which actually leads me to a final, slightly provocative thought I want to leave you with to mull over. Let's say the tech companies achieve their ultimate dream, right?

Okay. Let's say we eventually succeed in building an AI tutor that perfectly adapts to your exact learning style. It flawlessly predicts your moments of confusion and effortlessly smooths over every single point of friction to maximize your learning speed. A completely frictionless, perfectly optimized learning environment. Right. But if we actually build that, what happens to your ability to learn in the messy, unoptimized, frustrating real world?

Does a perfect frictionless AI scaffold eventually create a deep reliance on the scaffold itself? That's a scary thought. By eliminating the struggle from the learning process, are we quietly eroding our human resilience to struggle? I mean, if the tutor never lets you feel the frustration of a wrong answer, you never build the internal architecture to recover from failure.

Because when the test is over and the fast, cheap tutor goes home, you still have to know how to solve the problem yourself. Until next time, keep digging deeper.
