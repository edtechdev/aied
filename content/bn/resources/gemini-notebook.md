---
title: "Gemini Notebook"
created: "2026-09-22T02:55:00-04:00"
type: resource
summary: "Google-এর উৎস-ভিত্তিক নোটবুক সহায়ক (জুলাই 2026 পর্যন্ত NotebookLM): কিছু নথি আপলোড করে প্রশ্ন করুন, পড়ার সহায়ক তৈরি করুন, এবং সেই উৎসে ভিত্তি করে অডিও, ভিডিও ও স্লাইড আউটপুট বের করুন।"
url: https://notebook.google/
author: "Google Labs"
author_url: https://notebook.google/
resource_type: [custom app builder, application]
access: [free with account, freemium]
last_verified: "2026-09-22"
technology: [generative-ai, rag, llm, multimodal]
foundations: [ai-literacy]
pedagogy: [self-directed-learning, retrieval-spacing-interleaving, video-education]
audience: [learners, instructors, researchers]
level: [secondary, higher ed]
confidence: high
verified: [links]
translation_of: resources/gemini-notebook
source_updated: "2026-09-22T04:10:00-04:00"
translation_note: "ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-03"
    agent: hermes-agent
connected_concepts: [rag, ai-literacy, self-directed-learning, retrieval-spacing-interleaving, generative-ai, multimodal, video-education, hallucination-risk]
---

*ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।*

**Gemini Notebook** Google Labs-এর [[rag|রিট্রিভ্যাল-অগমেন্টেড]] পড়া ও গবেষণা সহায়ক, যা জুলাই 2026-এ নাম বদলের আগে NotebookLM নামে পরিচিত ছিল। একটি নোটবুক হলো পাঠকের বাছা উৎসের একটি সেট — PDF, নথি, স্লাইড, ওয়েবসাইট, পেস্ট করা লেখা, বা YouTube ভিডিওর ট্রান্সক্রিপ্ট — আর সহায়কটি যে উত্তরই দেয় তা সেই উপকরণ থেকেই নেওয়া, সেখানে ফিরে যাওয়া সাইটেশনসহ। যেখানে একটি সাধারণ-উদ্দেশ্যের [[conversational-ai|চ্যাট সহায়ক]] তার প্রশিক্ষণ-ডেটা থেকে উত্তর দেয়, সেখানে Gemini Notebook উত্তর দেয় পাঠকের নিজের নথির তাক থেকে, আর এই সীমাবদ্ধতাই পণ্যটি।

## এটি দিয়ে যা করতে পারেন

পুরো উৎস-সেটজুড়ে প্রশ্ন করুন, দীর্ঘ নথি সারসংক্ষেপ করুন, এবং সাইটেশন অনুসরণ করে উত্তরের সঙ্গে যে অনুচ্ছেদ থেকে তা এসেছে তা মিলিয়ে দেখুন। চ্যাটের বাইরে Notebook পড়া ও উপস্থাপনার উপকরণ তৈরি করে: Audio Overviews, দুটি কৃত্রিম উপস্থাপকের মধ্যে পডকাস্ট-ধাঁচের কথোপকথন যা প্রশ্ন দিয়ে থামানো যায়; [[video-education|Video Overviews]], যার মধ্যে 2026-এ যোগ হওয়া ছোট উল্লম্ব সংস্করণও আছে; [[visualization|Mind Maps]], Reports, [[retrieval-spacing-interleaving|Flashcards]], Quizzes, Data Tables, Infographics ও Slide Decks। জুলাই 2026-এর একটি হালনাগাদ প্রতিটি নোটবুককে কোড চালানোর জন্য একটি নিরাপদ ক্লাউড কম্পিউটার দেয়, যা সরঞ্জামটিকে উৎস সারসংক্ষেপ করা থেকে সেগুলো বিশ্লেষণের দিকে বাড়িয়ে দেয়।

## এটি কাদের জন্য

[[self-directed-learning|স্ব-পরিচালিত শিক্ষার্থী]], যাঁরা নিজের কোর্স-উপকরণ থেকে পুনরালোচনা করেন; প্রশিক্ষক, যাঁরা পাঠ্যসূচি জড়ো করে একটি প্রশ্নযোগ্য সারসংক্ষেপ বানান; এবং গবেষক, যাঁরা একটি সাহিত্য-সেট ধরে কাজ করেন। বিনামূল্যের স্তর ব্যক্তিগত Google অ্যাকাউন্ট থাকা যে-কোনোর জন্য খোলা এবং শ্রেণিকক্ষে ব্যবহারের পাঠক এখানেই; বেশি সীমা, দীর্ঘ উৎস ও শেয়ারিং আসে পেইড Workspace ও Google One AI স্তরে।

## টীকা ও সতর্কতা

Google বলে ব্যক্তিগত-অ্যাকাউন্টের বিষয়বস্তু তার মডেল প্রশিক্ষণে ব্যবহার হয় না, যদি না ব্যবহারকারী প্রতিক্রিয়া জমা দেন; Workspace আপলোড, প্রশ্ন ও উত্তর প্রতিক্রিয়া দিলেও প্রশিক্ষণে ব্যবহার হয় না; এবং [[privacy|ডেটা তৃতীয় পক্ষের সঙ্গে শেয়ার হয় না]]; তবে মোছে ফেলা নোটবুক পুনরুদ্ধার করা যায় না। উপরের সক্ষমতা-দাবিগুলো বিক্রেতার নিজের, আর একটি জেলা বা প্রতিষ্ঠান পণ্যের পাতার বদলে নিজের ডেটা-প্রক্রিয়াকরণ চুক্তির সঙ্গে সেগুলো মিলিয়ে দেখা উচিত। 2026-এর প্রতিবেদনে তৈরি পডকাস্টে ব্যবহৃত কণ্ঠ নিয়ে একটি মামলাও ছিল, যা Google অস্বীকার করেছে — মনে করিয়ে দেয় অডিও আউটপুট উৎস-ভিত্তির সুরক্ষা থেকে আলাদা [[legal-issues-and-risks|মূর্তি-সংক্রান্ত প্রশ্ন]] তোলে। তৈরি ফ্ল্যাশকার্ড, কুইজ ও সারাংশকে উৎসের বিপরীতে যাচাই করার খসড়া হিসেবে ধরুন, এবং লক্ষ্য রাখুন বিনামূল্যের স্তরের সীমা নোটিশ ছাড়াই বদলায়।
