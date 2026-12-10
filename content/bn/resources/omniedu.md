---
title: "OmniEdu"
created: "2026-11-29T11:40:29-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "4B, 9B ও 27B আকারে উন্মুক্ত K-12 ভিত্তি মডেল, যা নির্দেশনা-মিশ্রণ, ডেটা পাইপলাইন, ফাইন-টিউনিং কনফিগারেশন এবং একটি মূল্যায়ন টুলকিটসহ প্রকাশিত।"
url: https://github.com/haolpku/Omni-Edu
source_code: https://github.com/haolpku/Omni-Edu
author: "Hao Liang, Qihan Lin, Meiyi Qiang, Linzhuang Sun, Hengyi Feng, Mingrui Chen, Sizhe Qiu and Wentao Zhang"
resource_type: [developer tool, dataset or benchmark]
access: [free]
license: "Apache-2.0 for the code; model weights and third-party datasets keep their own licenses"
last_verified: "2026-11-29"
technology: [llm-training-and-fine-tuning, open-source, intelligent-tutoring, multimodal]
foundations: [curriculum-design]
pedagogy: [scaffolding]
methods: [benchmark, ai-ed-evaluation]
level: [k 12]
audience: [instructors, researchers, software developers]
confidence: high
connected_concepts: [llm-training-and-fine-tuning, open-source, curriculum-design, intelligent-tutoring, scaffolding, multimodal, benchmark]
connected_articles: [omniedu-open-educational-foundation-models-2026]
connected_videos: [omniedu-explained]
contributors: [editor]
translation_of: resources/omniedu
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।"
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*ইংরেজি পাতার এই স্বয়ংক্রিয় অনুবাদ, এখনও মাতৃভাষিক বক্তার দ্বারা পর্যালোচনা করা হয়নি।*

**OmniEdu** হলো [[omniedu-open-educational-foundation-models-2026|the OmniEdu paper]]-এর প্রকাশিত দিক: Qwen-ভিত্তির উপর 4B, 9B ও 27B-এর তিনটি K-12 মডেল, যা 69,999-উদাহরণের নির্দেশনা-মিশ্রণ, সেই মিশ্রণ তৈরি করা ছয়-ধাপের পাইপলাইন, ফাইন-টিউনিং কনফিগারেশন এবং একটি মূল্যায়ন টুলকিটের সঙ্গে একত্রে প্রকাশিত। প্রবন্ধে বলা হয়েছে মডেলগুলো কী স্কোর করে; সংগ্রহশালাই একটি ল্যাব বা একটি স্কুল জেলাকে সেগুলো হোস্ট করতে ও পুনরায় প্রশিক্ষণ দিতে দেয়।

## এটি দিয়ে যা করতে পারেন

তিনটি আকারের যেকোনোটি নিজেই চালান। safetensors হিসেবে BF16 ওয়েটের মোট আকার 8.46, 17.53 ও 50.96 GiB, আর FP8 বিল্ডগুলো ডাউনলোড 37–44% কমায় (5.14, 11.09 ও 28.30 GiB); নভেম্বর 2026-এর একটি Pro রিলিজ স্থানীয় ইনফারেন্সের জন্য GGUF বিল্ড যোগ করেছে। সংগ্রহশালায় 32,768-টোকেন কনটেক্সটে, থিংকিং বন্ধ রেখে OpenAI-সামঞ্জস্যপূর্ণ এন্ডপয়েন্টের জন্য একটি vLLM রেসিপি দেওয়া আছে, কারণ প্রশিক্ষণে নন-থিংকিং টেমপ্লেট ব্যবহৃত হয়েছিল। একটি `omniedu` Python প্যাকেজ চ্যাট, ইমেজ ইনপুট, কাজ-নির্দিষ্ট শিক্ষণ নির্দেশনা, JSONL ব্যাচ রান এবং বারোটি শিক্ষামূলক ও সাধারণ বেঞ্চমার্ক জুড়ে বিস্তৃত একটি মূল্যায়ন স্যুট একত্র করে, সঙ্গে মুক্ত-উত্তরের স্কোরিং। নির্দেশনা-মিশ্রণ Hugging Face থেকে `core_v6_full_system_prompted` হিসেবে লোড হয়, আর `data_preparation/` ও `training/`-এ রয়েছে সেই পাইপলাইন এবং পূর্ণ-প্যারামিটার [[llm-training-and-fine-tuning|এলএলএম প্রশিক্ষণ ও ফাইন-টিউনিং]] রান-এর পেছনের LLaMA-Factory কনফিগারেশন।

## এটি কাদের জন্য

যেসব প্রশিক্ষক ও গবেষক একটি API কলের বদলে নিজেরা পরীক্ষা করতে পারেন এমন পুনরুৎপাদনযোগ্য K-12 ভিত্তিরেখা চান; যেসব ডেভেলপার নিজেরা হোস্ট করা ওয়েটের উপর [[intelligent-tutoring|এআই টিউটরিং / ইন্টেলিজেন্ট টিউটরিং]] বা [[scaffolding|স্ক্যাফোল্ডিং]] স্তর তৈরি করেন; এবং যেসব দল তত্ত্বাবধান-নকশা নিয়ে গবেষণা করেন, কারণ মিশ্রণের প্রতিটি উদাহরণ বিষয় বা উৎস অনুযায়ী নয়, বরং সক্ষমতা অনুযায়ী লেবেল করা।

## টীকা ও সতর্কতা

কোডটি Apache-2.0; ওয়েট এবং প্রতিটি তৃতীয় পক্ষের ডেটাসেট ও বেঞ্চমার্ক নিজস্ব লাইসেন্স বজায় রাখে, তাই বাণিজ্যিক ব্যবহারের জন্য আলাদা পর্যালোচনা দরকার। ছোট FP8 ডাউনলোড কম সার্ভিং মেমোরির নিশ্চয়তা দেয় না — Transformers লোডের সময় ব্লক-ভিত্তিক FP8 ওয়েট ডিকম্প্রেস করতে পারে, সে কারণেই সংগ্রহশালা ওই ফরম্যাটের জন্য vLLM-এর দিকে ইঙ্গিত করে, আর ভিশন টাওয়ার কোয়ান্টাইজড থাকে না। লেখকেরা বলেন, [[benchmark|বেঞ্চমার্ক]] স্কোর শ্রেণিকক্ষে [[learning-gains|শিখন-লাভ]] প্রতিষ্ঠা করে না, এবং পরিণতিসম্পন্ন ব্যবহারের আগে আউটপুট শিক্ষকের পর্যালোচনা দরকার। তাঁদের নিজেদের ফলাফল অসম: স্ক্যাফোল্ড জয়ের হারে এখনো একটি মালিকানাধীন মডেল এগিয়ে, আর জ্ঞান-অবস্থার নির্ণয় 54%-এর কাছেই শীর্ষে পৌঁছায়।
