---
title: "LearnCard"
created: "2026-12-13T14:30:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "W3C Verifiable Credentials-এর জন্য একটি ওপেন-সোর্স ওয়ালেট, SDK ও নেটওয়ার্ক, সঙ্গে ব্যাজ ইস্যু করার একটি CLI ও এজেন্ট স্কিল এবং একটি MCP কানেক্টর যা Claude বা ChatGPT-কে শিক্ষার্থীর ক্রেডেনশিয়াল পড়তে ও সেশন-সারাংশ যাচাইযোগ্য রেকর্ড হিসেবে ফেরত সংরক্ষণ করতে দেয়।"
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।"
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।*

**LearnCard** হলো Learning Economy Foundation-এর একটি ওপেন-সোর্স প্রচেষ্টা — এমন একটি [[learner-identity|আজীবন শেখার রেকর্ড]], যা [[lifelong-learning|সারাজীবনের শিক্ষা]]কে সমর্থন করে এবং প্রতিষ্ঠানের নয়, শিক্ষার্থীর হাতে থাকে: ওয়েব, iOS ও Android-এ একটি ওয়ালেট অ্যাপ, সঙ্গে W3C Verifiable Credentials ইস্যু করার একটি SDK ও নেটওয়ার্ক, সাধারণত Open Badges 3.0, যাতে এক সিস্টেমে নেওয়া একটি ব্যাজ ইস্যুকারীকে ডাকতে না হয়েই অন্য সিস্টেমে যাচাই করা যায়।

## এটি দিয়ে যা করতে পারেন

**ইমেইল ঠিকানা আছে এমন যে কাউকে একটি ক্রেডেনশিয়াল ইস্যু করুন।** প্রবাহটি ইস্যুকারী → ক্রেডেনশিয়াল → ধারক → যাচাইকারী। `send()` একটি প্রোফাইল, একটি DID, বা Universal Inbox-এর মাধ্যমে একটি ইমেইল বা ফোনে পৌঁছে দেয়, যা প্রাপককে একটি দাবি-লিঙ্ক দেয়; দাবি করলে ক্রেডেনশিয়ালটি ধারকের নিয়ন্ত্রণাধীন একটি DID-এর অধীনে এনক্রিপ্ট করে সংরক্ষিত হয়। ইস্যুকারী একটি ক্রেডেনশিয়ালের স্ট্যাটাস চিহ্নিত করতে পারে, কিন্তু ধারকের কাছে থাকা ডেটার কপিতে হাত দিতে পারে না।

**একটি এআই সহায়ককে শিক্ষার্থীর প্রকৃত রেকর্ড দিন।** `https://mcp.learncard.ai/`-এ থাকা MCP কানেক্টর Claude (Pro বা তার বেশি) বা ChatGPT-কে (Plus বা তার বেশি) সম্মতিসহ শিক্ষার্থীর ক্রেডেনশিয়াল পড়তে দেয়, ফলে টিউটরিং সেই ভিত্তিতে গড়ে উঠতে পারে যা ব্যক্তি দৃশ্যতই করেছে — আর একটি সেশন-সারাংশ যাচাইযোগ্য ক্রেডেনশিয়াল হিসেবে ফেরত সংরক্ষণ করা যায়। শিক্ষার্থী সংযোগের সময় প্রবেশাধিকার অনুমোদন করে এবং সংযোগ বিচ্ছিন্ন করতে পারে।

**একটি এজেন্ট থেকে এটি দিয়ে বানান।** `npx @learncard/cli skill install` একটি Claude Code, Cursor বা Codex প্রকল্পে একটি LearnCard স্কিল লেখে, আর ডকুমেন্টেশন `llms.txt`, `llms-full.txt` এবং যেকোনো পাতা `.md` হিসেবে প্রকাশ করে। CLI প্রতিটি কমান্ডে এক লাইন JSON ফেরত দেয়, `--write` ছাড়া লেখা প্রত্যাখ্যান করে, আর এজেন্ট-নির্দেশনা স্পষ্ট: `--network staging`-এ থাকুন, কখনো প্রম্পট করবেন না, কখনো সিড প্রিন্ট করবেন না।

**হোস্ট করা অংশ ছাড়াই [[open-source|ওপেন-সোর্স]] অংশগুলো ব্যবহার করুন।** ওয়ালেট, SDK ও নেটওয়ার্ক উপাদান একটি MIT রিপোজিটরিতে; সহোদর প্ল্যাটফর্ম LearnCloud একটি হোস্ট করা LER পরিষেবা।

## এটি কাদের জন্য

রেজিস্ট্রার, কর্মসূচি-নকশাকার ও [[edtech-platform|প্ল্যাটফর্ম]] দল, যাঁরা বহনযোগ্য মাইক্রো-ক্রেডেনশিয়াল চান; শিক্ষার্থীর রেকর্ডের উপর টিউটর বা ড্যাশবোর্ড বানানো ডেভেলপার; এবং সেই শিক্ষার্থীরা, যাঁরা স্কুল, ক্লাব ও নিয়োগকর্তা জুড়ে একটিই ওয়ালেট চান।

## টীকা ও সতর্কতা

এআই-মুখী বৈশিষ্ট্যগুলো পেইড চ্যাট স্তরের উপর নির্ভর করে, আর কানেক্টর কেবল তখনই একটি ওয়ালেট পড়ে যখন শিক্ষার্থী তা অনুমোদন করে। প্রোডাকশনে ইস্যু করা বাস্তব জগতের কাজ: এজেন্ট-ডকুমেন্টেশন বলে পাঠানো কিছু ফেরত নেওয়া যায় না, আর একটি ফোল্ডারের `.env`-এ থাকা সিডই ইস্যুকারীর পুরো ক্ষমতা, তাই CLI-র স্টেজিং-আগে নিয়মটি নিছক আচার নয়। ডিজিটাল ব্যাজের গ্রহণ দীর্ঘদিন ধরে কম, আর একটি আদর্শ ফরম্যাট যাচাইয়ের সমাধান করে, কেউ যাচাই করবে কি না তা নয়।

একই ফাউন্ডেশন LearnCloud, ScoutPass (World Scouting-এর ওয়ালেট, যা তাদের দাবি অনুযায়ী প্রথম সপ্তাহেই 70,000-এর বেশি ব্যাজ ইস্যু করেছে), LEGO Foundation-এর সঙ্গে SuperSkills!, Metaversity, Skills Bridge এবং Internet of Education চালায়।

## সংযুক্ত ধারণা

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
