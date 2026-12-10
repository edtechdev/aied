---
title: "OmniEdu"
created: "2026-11-29T11:25:55-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "מודלי בסיס פתוחים ל-K–12 בנפחים 4B, 9B ו-27B, המשוחררים יחד עם תערובת ההוראות, צינור הנתונים, תצורת הכוונון העדין וערכת כלים להערכה."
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
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent

---


*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

**OmniEdu** הוא הצד המשוחרר של [[omniedu-open-educational-foundation-models-2026|המאמר של OmniEdu]]: שלושה מודלים ל-K–12 בנפחים 4B, 9B ו-27B על עמוד השדרה של Qwen, המתפרסמים יחד עם תערובת ההוראות בת 69,999 הדוגמאות, הצינור בן ששת השלבים שהפיק אותה, תצורת הכוונון העדין וערכת כלים להערכה. המאמר מדווח מה המודלים משיגים; המאגר הוא מה שמאפשר למעבדה או למחוז להריץ אותם באחסון עצמי ולאמן אותם מחדש.

## מה אפשר לעשות איתו

הריצו כל אחד משלושת הגדלים בעצמכם. משקולות BF16 מסתכמות ב-8.46, 17.53 ו-50.96 GiB בפורמט safetensors, וגרסאות ה-FP8 מקטינות את ההורדה ב-37–44% (5.14, 11.09 ו-28.30 GiB), כשגרסת Pro מנובמבר 2026 מוסיפה גרסאות GGUF להסקה מקומית. המאגר כולל מתכון vLLM לנקודת קצה תואמת OpenAI בהקשר של 32,768 טוקנים עם חשיבה כבויה, מאחר שהאימון השתמש בתבנית ללא חשיבה. חבילת Python בשם `omniedu` עוטפת צ'אט, קלט תמונות, הוראות הוראה ייעודיות למשימה, הרצות אצווה ב-JSONL וחבילת הערכה על פני שנים-עשר בנצ'מרקים חינוכיים וכלליים, עם ניקוד לתשובות פתוחות. תערובת ההוראות נטענת מ-Hugging Face כ-`core_v6_full_system_prompted`, ו-`data_preparation/` ו-`training/` מחזיקים את הצינור ואת תצורת LLaMA-Factory שמאחורי ריצת ה[[llm-training-and-fine-tuning|כיוונון עדין]] בפרמטרים מלאים.

## למי זה מיועד

למרצים וחוקרים שרוצים בסיס K–12 שאפשר לשחזר ולבחון, ולא קריאת API; למפתחים שבונים שכבת [[intelligent-tutoring|חונך אינטליגנטי]] או [[scaffolding|פיגום]] על משקולות שהם מארחים בעצמם; ולקבוצות שחוקרות תכנון פיקוח, מאחר שכל דוגמה בתערובת מסומנת לפי יכולת ולא לפי מקצוע או מקור.

## הערות ואזהרות

הקוד ברישיון Apache-2.0; המשקולות וכל מערך נתונים ובנצ'מרק של צד שלישי שומרים על הרישיונות שלהם, ולכן פריסה מסחרית מחייבת בדיקה נפרדת. הורדת FP8 קטנה יותר אינה מבטיחה זיכרון הגשה נמוך יותר — Transformers עשוי לפרוס את משקולות ה-FP8 הבלוקיות בעת הטעינה, ולכן המאגר מפנה ל-vLLM עבור הפורמט הזה, ומגדל הראייה נשאר ללא כימוי. המחברים מציינים שציוני [[benchmark|בנצ'מרק]] אינם מוכיחים [[learning-gains|רווחי למידה]] בכיתה, ושהפלטים מחייבים סקירה של מחנך לפני שימוש בעל השלכות. התוצאות שהם עצמם מדווחים אינן אחידות: מודל קנייני עדיין מוביל בשיעור הניצחונות בפיגום, ואבחון מצב הידע מגיע לשיא של כ-54%.
