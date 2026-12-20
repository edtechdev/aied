---
title: "OpenMAIC"
created: "2026-09-20T17:30:00-04:00"
type: resource
summary: "MAIC-এর ওপেন-সোর্স রিলিজ: একটি মাল্টি-এজেন্ট শ্রেণিকক্ষ, যা একটি বিষয় বা নথিকে স্লাইড, কুইজ, ইন্টারঅ্যাকটিভ সিমুলেশন ও প্রকল্পভিত্তিক কার্যকলাপে বদলায়, এবং এআই শিক্ষক ও সহপাঠীরা তা পরিবেশন করে।"
url: https://github.com/THU-MAIC/OpenMAIC
author: "Tsinghua University MAIC team"
resource_type: [custom app builder, developer tool, collection of tools, agent skill]
access: [free]
license: "MIT"
last_verified: "2026-09-20"
foundations: [agentic-ai, learning-design]
pedagogy: [project-based-learning, online-teaching-and-learning]
technology: [generative-ai, llm, multimodal, conversational-ai]
assessment: [automated-question-generation]
level: [higher ed, k 12]
audience: [instructors, curriculum designers, instructional designers, learners, educational technology developers]
confidence: high
connected_resources: [deeptutor, lesson-md]
connected_videos: [openmaic-one-click-classroom]
translation_of: resources/openmaic
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-03"
    agent: hermes-agent
connected_concepts: [agentic-ai, generative-ai, llm, open-source, project-based-learning, online-teaching-and-learning, personalized-learning, teacher-role, intelligent-tutoring, simulation]

---


*ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।*

**OpenMAIC** হলো [[intelligent-tutoring|MAIC গবেষণায়]] বর্ণিত MAIC মাল্টি-এজেন্ট শ্রেণিকক্ষের ওপেন-সোর্স রিলিজ: একটি বিষয় বর্ণনা করুন বা নিজের উপকরণ সংযুক্ত করুন, আর এটি একটি পূর্ণ পাঠ তৈরি করে — স্লাইড, কুইজ, ইন্টারঅ্যাকটিভ HTML সিমুলেশন ও প্রকল্পভিত্তিক কার্যকলাপ — তারপর তা পরিবেশন করে এআই শিক্ষক ও এআই সহপাঠীদের মাধ্যমে, যারা কথা বলে, হোয়াইটবোর্ডে আঁকে এবং আলোচনায় অংশ নেয়। এটি সেই শ্রেণিকক্ষের কোড, যা কেবল পড়া নয়, চালানো যায়।

## এটি দিয়ে যা করতে পারেন

এক-ক্লিক জেনারেশন একটি প্রম্পট, আপলোড করা নথি, অডিও বা ভিডিও থেকে কয়েক মিনিটে একটি পাঠ তৈরি করে। মাল্টি-এজেন্ট স্তর যোগ করে শ্রেণিকক্ষ-আলোচনা যেখানে শিক্ষার্থী যোগ দিতে পারে বা ডাকা হতে পারে, হোয়াইটবোর্ড-চিত্রসহ পারসোনাদের মধ্যে গোলটেবিল বিতর্ক, এবং মুক্ত প্রশ্নোত্তর যেখানে শিক্ষক স্লাইড বা ডায়াগ্রাম দিয়ে উত্তর দেন। সেশনগুলো স্লাইড-ডেক, কুইজ, ইন্টারঅ্যাকটিভ সিমুলেশন ও PBL সমর্থন করে, এবং সম্পাদনযোগ্য `.pptx` বা ইন্টারঅ্যাকটিভ `.html` হিসেবে রপ্তানি হয়। সংস্করণ 1.0.0 (আগস্ট 2026) যোগ করেছে একটি এজেন্ট ওয়ার্কবেঞ্চ: একটি চ্যাট-প্রথম কর্মক্ষেত্র যা পুরো কোর্স পরিকল্পনা ও সংশোধন করে, সার্ভার-সমর্থিত টেকসই সেশন যা বাতিল, পুনরায় চালু বা পরিচালনা করা যায়, এবং 24টি অন্তর্নির্মিত স্কিল যা স্লাইড, কুইজ, ইন্টারঅ্যাকটিভ, ছবি, ভিডিও ও কণ্ঠ কভার করে। একটি `SKILL.md` প্যাকেজ একটি এজেন্ট-হারনেসকে মেসেজিং অ্যাপ থেকে শ্রেণিকক্ষ বানাতে দেয়।

## এটি কাদের জন্য

প্রশিক্ষক ও কোর্স-দল, যাঁরা তৈরি উপকরণ চান যা তাঁরা তবুও সম্পাদনা করতে পারেন; ইনস্ট্রাকশনাল ডিজাইনার, যাঁরা মাল্টি-এজেন্ট কার্যকলাপের প্রোটোটাইপ বানান; এবং ডেভেলপার, যাঁদের হোস্টেড পণ্যের বদলে একটি স্ব-হোস্টযোগ্য শ্রেণিকক্ষ দরকার। স্কুলগুলো এটি Vercel-এ বা Docker দিয়ে স্থাপন করতে পারে, আর প্রকল্পটি open.maic.chat-এ একটি হোস্টেড ডেমো দেয়।

## টীকা

MIT লাইসেন্সপ্রাপ্ত, সঙ্গে ইংরেজি ও চীনা ব্যবহার-নির্দেশিকা এবং Discord ও Feishu-তে একটি সক্রিয় কমিউনিটি। এটি মডেল-নিরপেক্ষ: আপনাকে অন্তত একটি LLM প্রোভাইডার-কী দিতে হবে, আর ঐচ্ছিক স্থানীয় উপাদান (স্থানীয় মডেলের জন্য Lemonade, বাচন-স্বীকৃতির জন্য FunASR) স্ট্যাকের আরও অংশ অফলাইনে চালাতে দেয় — তাই "বিনামূল্যে" সফটওয়্যারকেই বোঝায়, ইনফারেন্সের বিল নয়। এর পেছনের নিবন্ধটি *Journal of Computer Science and Technology*-তে প্রকাশিত (2026, DOI 10.1007/s11390-025-6000-0), এবং সেপ্টেম্বর 2026 নাগাদ রিপোজিটরিতে 38,000-এরও বেশি স্টার ছিল।
