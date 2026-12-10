---
title: "Teacher Hive"
created: "2026-11-10T23:05:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "פלטפורמת אחסון חינמית לשימוש של Tony Vincent, שבה מורים מפרסמים אפליקציות כיתה שנוצרו בבינה מלאכותית, משתפים אותן בקישור או בקוד QR, ומעיינים במאות אפליקציות שיצרו מורים אחרים."
url: https://teacherhive.app/
author: "Tony Vincent"
author_url: https://teacherhive.app/about
resource_type: [app gallery, collection of tools]
access: [freemium]
last_verified: "2026-11-10"
foundations: [teacher-ai-competency]
technology: [generative-ai]
audience: [instructors, instructional designers]
discipline: [teacher education]
level: [k 12]
translation_of: resources/teacher-hive
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-10"
    agent: hermes-agent
connected_concepts: [teacher-ai-competency, generative-ai, vibe-coding, ai-literacy, professional-training]

---


*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

**Teacher Hive** היא פלטפורמת אחסון ושיתוף לאפליקציות כיתה שיצרו מורים, שנבנתה בידי Tony Vincent. הנחת היסוד שלה היא שהחלק הקשה בבינה מלאכותית בכיתה אינו כבר לגרום למודל לכתוב אפליקציה קטנה, אלא למצוא מקום שבו היא תרוץ ברשת בית ספרית ותהיה קלה לפתיחה עבור סטודנטים. מורים מדביקים או מעלים קובץ HTML אחד שיצרו ChatGPT, Claude או Gemini, ו-Teacher Hive מגיש אותו בקישור ציבורי קצר עם אייקון וקוד QR. עיון, שמירת מועדפים, מעקב ופרסום חינם; שכבת Pro בתשלום מעלה את מגבלות האחסון והאפליקציות.

## מה אפשר לעשות איתה

**עיון** באפליקציות שפורסמו לפי אוסף — הפסקות מוח, ELA, מתמטיקה, מדעים, לימודי חברה, כלי מורה — ואז **פרסום** אפליקציה בהדבקת HTML, הוספת שם, תיאור, אייקון וייחוס בינה מלאכותית. כל אפליקציה מקבלת עמוד מידע עם כפתור הפעלה ותצוגת QR, ונפתחת בלי מיתוג ובלי התחברות סטודנט. שכבת **Superpowers** אופציונלית מוסיפה תגובות שמורות, קריאות לבינה מלאכותית, דואר אלקטרוני ואחסון קבצים, במדידה לפי תוכנית. לאפליקציה בודדת שאינה זקוקה לגלריה, שתי חלופות חינמיות עובדות בגרירה ושחרור: [Cloudflare Drop](https://www.cloudflare.com/drop/) מפרסם תיקייה, קובץ zip או קובץ HTML בודד לכתובת workers.dev בלי חשבון, בתנאי שהפריסה נתבעת בתוך 60 דקות, ו-[Netlify Drop](https://app.netlify.com/drop) מפרסם את אותם קלטים לקישור ציבורי בתוכנית החינמית שלו.

## למי זה מיועד

מורי K–12 שהשתמשו ב[[generative-ai|בינה מלאכותית יוצרת]] כדי לבנות כלי קטן וזקוקים למקום אמין לאחסון שלו הם הקהל העיקרי; הפלטפורמה מעוצבת ל[[vibe-coding|קידוד אווירה]] ולא למפתחים. מעצבי הוראה ומכשירי מורים יכולים להשתמש באוספים כדוגמאות וכדרך בעלת סיכון נמוך לבנות [[teacher-ai-competency|כשירות מורה בבינה מלאכותית]].

## הערות והסתייגויות

Member ו-Builder חינם (Builder: 50 אפליקציות, 50 MB); Pro עולה \$10 לחודש או \$60 לשנה עבור 500 אפליקציות. הגישה היא freemium.

פרטיות היא הטענה החזקה יותר, אבל היא מעבירה אחריות למורים. Teacher Hive אינה יוצרת חשבונות סטודנט, אינה מבקשת מסטודנטים מידע אישי ואינה מריצה סקריפטים של [[learning-analytics|אנליטיקה]] או פרסום בתוך אפליקציות שפורסמו. מפני שהאפליקציות ציבוריות לפי קישור, התנאים מטילים על המורים את האחריות לוודא שהאפליקציות שלהם אינן אוספות שמות, כתובות דואר אלקטרוני, מזהי סטודנט או מיקום. כיסוי הנגישות (WCAG 2.2 AA) חל על העמודים של Teacher Hive עצמה, לא על אפליקציות שיצרו מורים, שאינן נבדקות. לא מוצהר רישיון [[open-source|קוד פתוח]], וזמינות ותקופת שמירת נתונים אינם מובטחים.
