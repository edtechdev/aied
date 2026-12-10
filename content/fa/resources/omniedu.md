---

title: "OmniEdu"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "مدل‌های بنیادین باز K–12 در اندازه‌های 4B، 9B و 27B که همراه با آمیزهٔ دستورها، خط لولهٔ داده، پیکربندی ریزتنظیم و یک جعبه‌ابزار ارزیابی منتشر شده‌اند."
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
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "resources/omniedu"
source_updated: "2026-11-29T02:30:00-05:00"
translation_note: "این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است."

---


*این ترجمه به‌صورت ماشینی از صفحهٔ انگلیسی تهیه شده و هنوز توسط گویشور بومی بازبینی نشده است.*

**OmniEdu** سمت منتشرشدهٔ [[omniedu-open-educational-foundation-models-2026|مقالهٔ OmniEdu]] است: سه مدل K–12 در اندازه‌های 4B، 9B و 27B بر پایه‌های Qwen، که همراه با آمیزهٔ دستورهای 69,999 نمونه‌ای، خط لولهٔ شش‌مرحله‌ای که آن را تولید کرد، پیکربندی ریزتنظیم و یک جعبه‌ابزار ارزیابی منتشر شده‌اند. مقاله گزارش می‌کند که مدل‌ها چه نمره‌ای می‌گیرند؛ مخزن همان چیزی است که به یک آزمایشگاه یا ناحیهٔ آموزشی امکان می‌دهد آن‌ها را میزبانی و دوباره آموزش دهد.

## با آن چه می‌توان کرد

هر یک از سه مقیاس را خودتان اجرا کنید. وزن‌های BF16 در قالب safetensors در مجموع 8.46، 17.53 و 50.96 GiB هستند، و ساخت‌های FP8 دانلود را 37–44% کم می‌کنند (5.14، 11.09 و 28.30 GiB)، و یک انتشار Pro در نوامبر 2026 ساخت‌های GGUF برای استنتاج محلی می‌افزاید. مخزن یک دستور vLLM برای endpoint سازگار با OpenAI با زمینهٔ 32,768 توکن و تفکر غیرفعال عرضه می‌کند، چون آموزش با الگویی بدون تفکر انجام شده است. بستهٔ پایتون `omniedu` گفت‌وگو، ورودی تصویر، دستورهای آموزشی مخصوص هر وظیفه، اجراهای دسته‌ای JSONL و یک مجموعهٔ ارزیابی در دوازده معیار آموزشی و عمومی را در بر می‌گیرد، با نمره‌دهی برای پاسخ‌های باز. آمیزهٔ دستورها از Hugging Face با نام `core_v6_full_system_prompted` بار می‌شود، و `data_preparation/` و `training/` خط لوله و پیکربندی LLaMA-Factory پشت اجرای [[llm-training-and-fine-tuning|ریزتنظیم]] تمام‌پارامتری را در خود دارند.

## برای چه کسانی است

استادان و پژوهشگرانی که یک خط پایهٔ K–12 بازتولیدپذیر می‌خواهند که بتوانند بازرسی کنند نه یک فراخوان API؛ توسعه‌دهندگانی که لایه‌ای برای [[intelligent-tutoring|آموزش هوشمند]] یا [[scaffolding|داربست‌بندی]] روی وزن‌هایی می‌سازند که خودشان میزبانی می‌کنند؛ و گروه‌هایی که طراحی سرپرستی را مطالعه می‌کنند، چون هر نمونه در آمیزه بر اساس توانایی برچسب خورده است نه بر اساس درس یا منبع.

## نکته‌ها و هشدارها

کد Apache-2.0 است؛ وزن‌ها و هر مجموعه‌داده و معیار شخص ثالث مجوز خود را نگه می‌دارند، پس استقرار تجاری بازبینی خود را می‌خواهد. دانلود کوچک‌تر FP8 حافظهٔ سرویس‌دهی کمتر را تضمین نمی‌کند — Transformers ممکن است وزن‌های FP8 بلوکی را هنگام بارگذاری از حالت فشرده درآورد، و به همین دلیل مخزن برای آن قالب به vLLM اشاره می‌کند، و برج بینایی کوانتیزه‌نشده می‌ماند. نویسندگان اعلام می‌کنند که نمره‌های [[benchmark|معیار]] [[learning-gains|سود یادگیری]] کلاسی را اثبات نمی‌کنند و خروجی‌ها پیش از استفادهٔ سرنوشت‌ساز به بازبینی مربی نیاز دارند. نتایج خودشان ناهموار است: یک مدل اختصاصی هنوز در نرخ برد داربست پیشتاز است، و تشخیص وضعیت دانش نزدیک به 54% سقف می‌زند.