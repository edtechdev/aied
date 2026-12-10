---
title: "Knowledge Spaces"
type: resource
summary: "חבילה חינמית ברישיון MIT של עשרה כישורי סוכן של Claude Code שהופכת חומרי קורס לגרף ידע של Knowledge Space Theory, להערכות אדפטיביות ולתוכניות הוראה מותאמות אישית."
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
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

**Knowledge Spaces** היא חבילה של עשרה כישורי סוכן של Claude Code ממכון Vanderbilt למדעי הנתונים, שמיישמת צינור מלא של Knowledge Space Theory על חומרי הקורס עצמם. תנו לה סילבוס, ספר לימוד או מסמך תקנים, והכישורים מחלצים פריטי ידע אטומיים, מציעים יחסי קדם, בונים את מצבי הידע האפשריים, ואז משתמשים במבנה הזה להערכה אדפטיבית ולתכנון הוראה. הפלט הוא [[knowledge-graph|גרף ידע]] בפורמט JSON.

## מה אפשר לעשות איתה

ארבעה שלבים מארגנים את הכישורים. ניתוח תחום מחלץ פריטים ומפרק מטרות למידה; בניית המבנה בונה את יחס הקדם ומונה מצבים אפשריים, שוליים ומסלולי למידה; היישום מכסה הערכה אדפטיבית עם BLIM או PoLIM, יצירת חומרים מותאמים אישית ותכנון הרצאות בזמן אמת; התחזוקה מעדכנת את המבנה כשה[[curriculum-design|תוכנית]] משתנה. כישור אימות בודק תכונות מתמטיות וחינוכיות לפני שהמבנה משמש. הפרויקט מבסס את הצינור על Knowledge Space Theory, KST מבוססת-כישורים, ניתוח מושגים פורמלי ועיצוב ממוקד-ראיות, עם ביבליוגרפיה של יותר מ-60 מקורות.

## למי זה מיועד

למורים שרוצים לראות את מבנה הקדם שמאחורי קורס, ל[[learning-design|מעצבי הוראה]] שבונים מסלולים [[adaptive-learning|אדפטיביים]], ולמפתחים שזקוקים למודל עקרוני ולא לתיוג אד-הוק. חוקרים יכולים להשתמש בצינור כדי לייצר מבנים למחקר, אך צריכים להתייחס לגרפים המתקבלים כהשערות ולא כמודלי תחום מאומתים.

## הערות ואזהרות

המאגר ברישיון MIT וחופשי לשכפול, אך אינו כלי עצמאי: הוא דורש את ה-CLI של Claude Code ואת Python 3.9 ואילך, והשימוש בכישורים צורך שימוש במודלי Anthropic, כך שהתוכנה חינמית אך ההסקה אינה. Claude משמש כמומחה התחום בהצעת קדמים, וכישור האימות בודק תכונות מתמטיות וחינוכיות פנימיות, ולא אם היחסים נכונים לתוכנית לימודים מסוימת; מורה עדיין צריך לבדוק את הגרף. הפרויקט צעיר — שלושה קומיטים, אין גרסאות, ו-35 כוכבים ו-5 פורקים בבדיקה ב-27 בנובמבר 2026 — והערות התרומה שלו עצמו מונות אימות אמפירי מול נתוני סטודנטים אמיתיים ואינטגרציית LMS כעבודה שנותרה.

## מושגים מחוברים

[[adaptive-learning|למידה מסתגלת]], [[knowledge-graph|גרף ידע]], [[assessment|הערכה]], [[personalized-learning|למידה מותאמת אישית]], [[learning-analytics|אנליטיקת למידה]], [[curriculum-design|עיצוב תוכנית לימודים]], [[intelligent-tutoring|חונך אינטליגנטי]]
