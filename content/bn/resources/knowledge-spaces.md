---
title: "নলেজ স্পেসেস"
type: resource
summary: "Claude Code-এর দশটি এজেন্ট স্কিলের একটি বিনামূল্যের, MIT-লাইসেন্সপ্রাপ্ত সেট, যা কোর্স-উপকরণকে নলেজ স্পেস থিওরি অনুসারে জ্ঞান-গ্রাফ, অ্যাডাপটিভ মূল্যায়ন ও ব্যক্তিগতকৃত শিক্ষণ-পরিকল্পনায় পরিণত করে।"
url: https://github.com/vanderbilt-data-science/knowledge-spaces
source_code: https://github.com/vanderbilt-data-science/knowledge-spaces
author: "Vanderbilt Data Science Institute"
author_url: https://www.vanderbilt.edu/datascience/
resource_type: [agent skill]
access: [free]
last_verified: "2026-11-27"
foundations: [learning-design, curriculum-design]
technology: [adaptive-learning, knowledge-graph, intelligent-tutoring, personalized-learning, learning-analytics]
assessment: [assessment]
audience: [instructors, instructional designers, educational technology developers, researchers]
level: [higher ed]
connected_concepts: [adaptive-learning, knowledge-graph, assessment, personalized-learning, learning-analytics, curriculum-design, intelligent-tutoring]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/knowledge-spaces
source_updated: "2026-11-27T14:35:00-05:00"
translation_note: "ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।*

**নলেজ স্পেসেস** হলো Vanderbilt Data Science Institute-এর Claude Code-এর দশটি এজেন্ট স্কিলের একটি সেট, যা একটি কোর্সের নিজস্ব উপকরণের উপর নলেজ স্পেস থিওরি-র পূর্ণ পাইপলাইন প্রয়োগ করে। এটিকে একটি সিলেবাস, পাঠ্যপুস্তক বা মান-নথি দিন, আর স্কিলগুলো পারমাণবিক জ্ঞান-একক বের করে, পূর্বশর্ত-সম্পর্ক প্রস্তাব করে, সম্ভাব্য জ্ঞান-অবস্থাগুলো গড়ে, তারপর সেই কাঠামো অ্যাডাপটিভ মূল্যায়ন ও শিক্ষণ-পরিকল্পনায় ব্যবহার করে। আউটপুট একটি JSON [[knowledge-graph|জ্ঞান-গ্রাফ]]।

## এটি দিয়ে যা করতে পারেন

চারটি ধাপ স্কিলগুলোকে সংগঠিত করে। ডোমেইন বিশ্লেষণ একক বের করে ও শেখার লক্ষ্যকে উপাদানে ভাগ করে; কাঠামো নির্মাণ পূর্বশর্ত-সম্পর্ক গড়ে ও সম্ভাব্য অবস্থা, ফ্রিঞ্জ ও শেখার পথ তালিকাভুক্ত করে; প্রয়োগে আছে BLIM বা PoLIM দিয়ে অ্যাডাপটিভ মূল্যায়ন, ব্যক্তিগতকৃত উপকরণ তৈরি ও তাৎক্ষণিক লেকচার-পরিকল্পনা; রক্ষণাবেক্ষণ [[curriculum-design|পাঠ্যক্রম]] বদলালে কাঠামো হালনাগাদ করে। একটি ভ্যালিডেশন স্কিল কাঠামো ব্যবহারের আগে গাণিতিক ও শিক্ষামূলক বৈশিষ্ট্য যাচাই করে। প্রকল্পটি পাইপলাইনকে নলেজ স্পেস থিওরি, কম্পিটেন্স-ভিত্তিক KST, ফর্মাল কনসেপ্ট অ্যানালাইসিস ও এভিডেন্স-সেন্টার্ড ডিজাইনে দাঁড় করায়, সঙ্গে 60টিরও বেশি তথ্যসূত্রের গ্রন্থপঞ্জি।

## এটি কাদের জন্য

যে প্রশিক্ষকরা একটি কোর্সের পেছনের পূর্বশর্ত-কাঠামো দেখতে চান, [[adaptive-learning|অ্যাডাপটিভ]] পথ গড়ে তোলা [[learning-design|ইনস্ট্রাকশনাল ডিজাইনাররা]], এবং যে ডেভেলপারদের ad hoc ট্যাগিংয়ের বদলে একটি নীতিভিত্তিক মডেল দরকার। গবেষকরা পাইপলাইন দিয়ে অধ্যয়নের জন্য কাঠামো তৈরি করতে পারেন, তবে ফলিত গ্রাফগুলোকে যাচাইকৃত ডোমেইন-মডেল নয়, অনুমান হিসেবে ভাবা উচিত।

## টীকা ও সতর্কতা

রিপোজিটরিটি MIT-লাইসেন্সপ্রাপ্ত ও ক্লোন করতে বিনামূল্যে, কিন্তু এটি স্বতন্ত্র সরঞ্জাম নয়: এতে Claude Code CLI ও Python 3.9 বা তার পরে লাগে, আর স্কিলগুলো ব্যবহারে Anthropic মডেলের ব্যবহার খরচ হয়, তাই সফটওয়্যার বিনামূল্যে কিন্তু ইনফারেন্স নয়। পূর্বশর্ত প্রস্তাবের সময় Claude ডোমেইন-বিশেষজ্ঞের ভূমিকা নেয়, আর ভ্যালিডেশন স্কিল অভ্যন্তরীণ গাণিতিক ও শিক্ষামূলক বৈশিষ্ট্য যাচাই করে, নির্দিষ্ট পাঠ্যক্রমের জন্য ওই সম্পর্কগুলো সঠিক কি না তা নয়; প্রশিক্ষককে এখনও গ্রাফটি পর্যালোচনা করতে হয়। প্রকল্পটি নতুন — তিনটি কমিট, কোনো রিলিজ নেই, এবং 27 নভেম্বর 2026-এ যাচাই করার সময় 35টি স্টার ও 5টি ফর্ক — আর এর নিজের অবদান-নির্দেশিকায় প্রকৃত শিক্ষার্থী-ডেটার বিরুদ্ধে অভিজ্ঞতাভিত্তিক যাচাই ও LMS ইন্টিগ্রেশন বাকি কাজ হিসেবে তালিকাভুক্ত।

## সংযুক্ত ধারণা

[[adaptive-learning|অ্যাডাপটিভ লার্নিং]], [[knowledge-graph|জ্ঞান-গ্রাফ]], [[assessment|মূল্যায়ন]], [[personalized-learning|ব্যক্তিগতকৃত শিখন]], [[learning-analytics|শিক্ষণ বিশ্লেষণ]], [[curriculum-design|পাঠ্যক্রম নকশা]], [[intelligent-tutoring|এআই টিউটরিং / ইন্টেলিজেন্ট টিউটরিং]]
