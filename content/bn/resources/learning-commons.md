---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: resource
summary: "শিক্ষা-পণ্যের জন্য খোলা এআই অবকাঠামো: মান ও পাঠ্যক্রমের একটি নলেজ গ্রাফ, এলএলএম আউটপুট স্কোর করার ইভালুয়েটর, শিক্ষকের কর্মপ্রবাহের জন্য মডেল-নিরপেক্ষ এজেন্ট স্কিল, এবং লার্নিং ম্যানেজমেন্ট সিস্টেমে পাঠ্যক্রম লোড করার Curriculum Sync।"
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।*

**Learning Commons** প্রকৃত পাঠ্যক্রম-বিষয়বস্তুর উপরে এআই-বৈশিষ্ট্য বসানোর জন্য তিনটি খোলা সরঞ্জাম প্রকাশ করে — একাডেমিক মান, পাঠ্যক্রম ও লার্নিং-সায়েন্স গবেষণার একটি **[[knowledge-graph|নলেজ গ্রাফ]]**, উৎপন্ন টেক্সট বিচারের জন্য **Evaluators**-এর একটি লাইব্রেরি, এবং শিক্ষকের সাধারণ কর্মপ্রবাহের জন্য মডেল-নিরপেক্ষ **[[agentic-ai|এজেন্ট স্কিল]]** — এবং একটি প্ল্যাটফর্ম চালায় যা [[edtech-platform|লার্নিং ম্যানেজমেন্ট সিস্টেমে]] পাঠ্যক্রম লোড করার জন্য Curriculum Sync যোগ করে।

## এটি দিয়ে যা করতে পারেন

**উৎপন্ন কনটেন্টকে একটি মানের সঙ্গে সারিবদ্ধ করুন।** নলেজ গ্রাফ একাডেমিক মান, [[curriculum-design|পাঠ্যক্রম]] ও গবেষণাকে একটি অভিন্ন স্কিমার অধীনে সত্তা ও সম্পর্ক হিসেবে মডেল করে। কোনো পণ্য একটি উপাদানের লক্ষ্য-মান খুঁজে নিতে পারে, পূর্বশর্তের সম্পর্ক অনুসরণ করতে পারে, বা একটি টিউটরের কনটেন্ট এমন পাঠ্যক্রমে ভিত্তি করতে পারে যা তার পড়ানো উচিত, নিজের ডেটা পাইপলাইন বানিয়ে তা রক্ষণাবেক্ষণ না করেই।

**শিক্ষার্থীরা দেখার আগেই উৎপন্ন আউটপুট মূল্যায়ন করুন।** **Evaluators** [[llm|LLM আউটপুটের]] বৈশিষ্ট্য মাপে — টেক্সটের জটিলতা, [[feedback|ফিডব্যাক]], মানের সঙ্গে সারিবদ্ধতা এবং টেকসই দক্ষতা — এবং npm ও PyPI-তে Python ও TypeScript SDK হিসেবে আসে। বাস্তবে এগুলো প্রম্পট বা মডেল বদলালে রিগ্রেশন-চেক হিসেবে, প্রার্থী মডেলগুলোর মধ্যে তুলনা হিসেবে, বা উৎপন্ন উপাদান ও ব্যাখ্যার ফিল্টার হিসেবে কাজ করে।

**Agent Skills দিয়ে একটি শিক্ষক-কর্মপ্রবাহ প্যাকেজ করুন।** Learning Commons [Agent Skills](https://github.com/learning-commons-org/agent-skills) প্রকাশ করে, খোলা ও মডেল-নিরপেক্ষ স্কিল যা একটি নির্দিষ্ট শিক্ষক-কর্মপ্রবাহের জন্য নির্দেশনা, রেফারেন্স ও [[guardrails|গার্ডরেল]] বেঁধে এআই সহায়কদের মান-সারিবদ্ধ K-12 শিক্ষণ-উপাদান তৈরিতে সাহায্য করে। বর্তমান সেটটি পাঁচটি কাজ কভার করে: বোঝাপড়ার জন্য একটি ছোট গণিত-যাচাই তৈরি করা, বিদ্যমান একটি পাঠ-পরিকল্পনা তার উল্লেখ করা মানের বিপরীতে নিরীক্ষা ও ঠিক করা, একটি পাঠকে নিচ/মাঝারি/উপরের দক্ষতা-স্তরে ভিন্ন করা, মান-সারিবদ্ধ একটি পাঠ-পরিকল্পনা তৈরি করা, এবং একজন শিক্ষককে বিদ্যমান একটি পাঠে শিক্ষার্থীদের অসুবিধা আগেই অনুমান করতে প্রস্তুত করা। স্কিলগুলো খোলা Agent Skills ফরম্যাট ব্যবহার করে — `npx skills add learning-commons-org/agent-skills` দিয়ে ইনস্টলযোগ্য এবং Claude Code, Cursor বা Codex-এ ব্যবহারযোগ্য — আর একটি ঐচ্ছিক MCP সার্ভারের মাধ্যমে নলেজ গ্রাফ থেকে সহায়তা নিতে পারে। রিপোজিটরিতে `evals/`-এ মূল্যায়ন-রুব্রিকস রয়েছে, এবং [ডকুমেন্টেশন](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) স্কিল ও ব্যবহারের ক্ষেত্রগুলো ব্যাখ্যা করে; প্রাথমিক স্কিল ও রুব্রিকগুলো Anthropic-এর সঙ্গে যৌথভাবে তৈরি।

**একটি পাঠ্যক্রম লার্নিং ম্যানেজমেন্ট সিস্টেমে নিন।** Curriculum Sync হলো সেই প্ল্যাটফর্ম-ধাপ যা একটি মান-মানচিত্রকে এমন কিছুতে বদলায় যা একটি কোর্স তার LMS-এ সত্যিই ব্যবহার করতে পারে।

## এটি কাদের জন্য

যাঁরা পাঠ্যক্রম ও [[assessment|মূল্যায়ন]] পণ্যে এআই-বৈশিষ্ট্য গড়েন, এবং সেই পাঠ্যক্রম বা মান-দল যাঁরা এমন ডেটা সরবরাহ করেন যার সঙ্গে ওই পণ্যগুলো সারিবদ্ধ হয়। [[teacher-role|প্রশিক্ষকরা]] এজেন্ট স্কিল নিজেরাই ব্যবহার করতে পারেন, তবে রিপোজিটরির নিজস্ব ভাষ্যে এটি এমন মানুষের জন্য অবকাঠামো যাঁরা সরঞ্জাম প্রকাশ করেন।

## টীকা ও সতর্কতা

[[open-source|সোর্সে]] খোলা থাকা ডেটাকে খোলা করে না। Knowledge Graph ও Evaluators-এর কোড MIT, আর Agent Skills Apache-2.0, অথচ প্রতিটি ডেটাসেট নিজস্ব অ্যাক্সেস-লেবেল বহন করে — Open, Open + Gated, বা Gated — এবং Gated কনটেন্ট রিপোজিটরি যে খোলা লাইসেন্সগুলোর উল্লেখ করে তার আওতায় পড়ে না, তাই পুনঃব্যবহারের অধিকার ধরে নেওয়ার আগে ডেটাসেট ক্যাটালগ দেখে নিন। Evaluators-এর প্রম্পট-কনটেন্ট CC BY 4.0, কিন্তু এটি যে অ্যানোটেটেড CLEAR ও PERSUADE 2.0 কর্পাস ব্যবহার করে সেগুলো CC BY-NC-SA 4.0। প্ল্যাটফর্ম ও তার পিছনের ডেটাসেটগুলোর জন্য অ্যাকাউন্ট দরকার।
