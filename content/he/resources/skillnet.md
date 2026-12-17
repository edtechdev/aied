---
title: "SkillNet"
created: "2026-12-04T10:43:15-05:00"
updated: "2026-12-04T10:43:15-05:00"
translation_of: resources/skillnet
source_updated: "2026-12-16T14:34:11-05:00"
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
type: resource
summary: "בונה קורסים מתארח בעצמו ובקוד פתוח שהופך נושא או מסמכים שהועלו לשיעורים, תרגילים, חונך מעוגן במקורות וממשקים שנוצרים תוך כדי עם OpenUI."
url: https://skillnet.es/
source_code: https://github.com/ANFAIA/SkillNet
author: "ANFAIA"
author_url: https://skillnet.es/
resource_type: [custom app builder, application, ai tutor, developer tool]
access: [free]
license: "Apache-2.0"
last_verified: "2026-12-04"
technology: [adaptive-learning, generative-ai, personalized-learning, open-source]
level: [higher ed, adult learning]
audience: [instructors, learners, educational technology developers]
confidence: high
connected_concepts: [adaptive-learning, generative-ai, personalized-learning, open-source]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-05"
    agent: hermes-agent
---

*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

**SkillNet** היא מערכת קורסים מסתגלת ב[[open-source|קוד פתוח]] מפרויקט ANFAIA, שיצאה ברישיון Apache 2.0 ופועלת בתשתית שלכם עם Docker. אתם נותנים לה נושא או מעלים חומרי PDF, DOCX, Markdown או TXT; היא בונה קורס עם שיעורים ותרגילים, מאיירת אותו בחונך ששולף את המקורות שנרשמו ומחזיר את מקורם, ורושמת הרשמות, ניסיונות ושליטה. האתר מסמן את המהדורה כבפיתוח.

## מה אפשר לעשות איתה

החלק המייחד הוא הממשק. SkillNet מרכיבה כל חוויית למידה עם [OpenUI](https://github.com/thesysdev/openui), מסגרת לממשק גנרטיבי ששפת OpenUI Lang שלה היא תבנית קומפקטית וממוקדת זרימה לסימון ממשק שהמודל פולט; ספריית רכיבים נהפכת להוראות prompt, ומנוע רינדור מצייר את התוצאה עם הגעת הטוקנים. SkillNet נועלת את החבילות האמיתיות, `@openuidev/react-lang@0.2.9` ו-`@openuidev/lang-core@0.2.10`, בגרסאות מדויקות, מייצרת את ה-prompt מקטלוג רכיבי הממשק שלה בשלב build, ומרנדרת את הניב המוחזר על רכיבים שהיא רושמת בעצמה. מסמך ההתאמה שלה משאיר את השכבה הריאקטיבית כבויה: בלי ספק כלים, בלי פעולות, בלי עדכוני מצב שחוזרים למודל, כך שהממשקים משתנים לכל לומד אבל אינם משוחחים זה עם זה. רכיבי הלמידה מגיעים מתת-קבוצה נעולה של Didact, ספריית רכיבי React שנבנתה להוראה. כשמוגדרים ספקים היא גם מייצרת פודקאסטים, אינפוגרפיקות, מצגות ווידאו עם קריינות, ו-REST API יחד עם מתאמי A2A ו-MCP אופציונליים מאפשרים לכלים אחרים להניע אותה.

## למי זה מיועד

צוותי [[adaptive-learning|למידה מסתגלת]] שרוצים לבדוק ולאחסן את כל המחסנית במקום לקרוא ל-API; מרצים ומעצבי קורסים שמעדיפים להעלות חומרים משלהם מלהתחיל ממודל ריק; ומפתחים שמתעניינים ב[[generative-ai|ממשק גנרטיבי]] כדפוס עבודה, מפני שזהו מוצר למידה שיצא לאור ומרנדר ממשקים שהמודל ייצר ולא טקסט שהמודל ייצר. הוא מתאים גם לקליטת עובדים בארגון, שהאתר מונה לצד כיתות ולימוד אישי.

## הערות והסתייגויות

אירוח עצמי הוא מודל הגישה: התוכנה חינמית, אבל הסקת המודל היא על חשבונכם, דרך ספק תואם OpenAI או מודל מקומי. OpenUI נמצאת ב-API של 0.2.x שמשלביה עצמם מצפים שיישבר, ולכן SkillNet נועלת גרסאות מדויקות ומחזיקה בדיקת סחף. כיבוי השכבה הריאקטיבית הוא מגבלה ממשית על [[personalized-learning|התאמה אישית]]: המערכת יכולה לשנות איזה ממשק הלומד רואה, לא לתת לו לפעול דרכו ולהזרים את זה חזרה. הניסוח של האתר עצמו הוא שיצירה טובה של חוויות אינטראקטיביות עודנה יקרה ואיטית, ושהדוגמאות המוקדמות ביותר הן הדגמות ולא יכולת כללית.

## מושגים מחוברים

- [[generative-ai|בינה מלאכותית יוצרת]]
- [[adaptive-learning|למידה מסתגלת]]
- [[personalized-learning|למידה מותאמת אישית]]
- [[open-source|קוד פתוח]]
