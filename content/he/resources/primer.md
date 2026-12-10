---
title: "Primer"
created: "2026-11-13T18:05:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "מערכת מחברת בקוד פתוח מ-Wharton Generative AI Labs שהופכת ריאיון מובנה עם מחנך/ת לסימולציית למידה מסתגלת וניתנת להרצה, עם סוכני מנטור, תרגול ומשוב משלה."
url: https://gail.wharton.upenn.edu/primer/
source_code: https://github.com/wharton-generative-ai-labs/primer
author: "Wharton Generative AI Labs, University of Pennsylvania"
author_url: https://gail.wharton.upenn.edu/
resource_type: [custom app builder, developer tool]
access: [free]
license: "MIT"
last_verified: "2026-11-13"
foundations: [learning-design, agentic-ai]
pedagogy: [scaffolding]
technology: [generative-ai, simulation]
audience: [instructors, instructional designers, faculty developers, researchers, software developers]
level: [higher ed]
translation_of: resources/primer
source_updated: "2026-11-13T17:40:00-05:00"
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-13"
    agent: hermes-agent
connected_concepts: [simulation, open-source, agentic-ai, learning-design, scaffolding, teacher-role]

---


*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

Primer היא [[open-source|מערכת בקוד פתוח]] לבניית [[simulation|סימולציה]] חינוכית באמצעות תיאור השיעור ל-AI במקום תכנות שלו. שיקול הדעת של המחנך/ת קובע מה הסימולציה מלמדת: ריאיון מוציא את מה שהמדריך/ה יודע/ת על השיעור ועל הסטודנטים, מסמך עיצוב הופך את הידע הזה לניתן לבדיקה, ושום דבר לא נבנה עד שהמחנך/ת מאשר/ת אותו.

## מה אפשר לעשות איתו

הריאיון מתנהל שאלה אחת בכל פעם: השיעור, הרמה וה[[prior-knowledge|ידע המוקדם]] של הסטודנטים, [[misconceptions|תפיסות שגויות]] נפוצות, הגישה של המדריך/ה, ואיך יוערך ההצלחה. מחנכים יכולים לדבר או להקליד, ולהעלות סילבוסים, מערכי שיעור או [[rubrics|מחוונים]]. מה שחוזר הוא מסמך עיצוב שמכסה מטרות, זרימת תרחיש, דמויות, סיכונים והיגיון הסתגלות, שאותו המחנך/ת משנה ומאשר/ת כמו מערך שיעור. חמישה סוכנים בונים אותו לאחר מכן: Intake, Design, Casting Director, Image Generation ו-Experience Builder, שמרכיב את התוצאה לסטודנט/ית אחד/ת או לכיתה שלמה.

בזמן ריצה שלושה סוכנים פוגשים את הסטודנט/ית. מנטור מפעיל ידע מוקדם ומעלה תפיסות שגויות אל פני השטח. סוכן תרגול מגלם צד במשחק תפקידים או תלמיד/ה ב-teachback, שבו הסטודנט/ית מסביר/ה מושג ומתקן/ת את ההסבר כשמאתגרים אותו/ה. סוכן משוב עובד מהתמלול, דן ברגעים ספציפיים ובאופן שבו הלמידה נמשכת מעבר לתרחיש. לכל סוכן יש דמות בעולם הסימולציה ושכבה הוראתית שעוקבת אחר מטרות ואוספת ראיות, והמחנך/ת מקבל/ת דוחות פרטניים ומצטברים.

## למי זה מיועד

מדריכים, מעצבי הוראה ומפתחי סגל יכולים לתאר שיעור בפירוט בלי לרצות לכתוב עבורו קוד. חוקרים החוקרים כתיבה עם המחנך/ת בתוך התהליך או [[agentic-ai|זרימות עבודה מרובות סוכנים]] מקבלים מערכת עובדת לבדיקה, ומפתחים יכולים להרחיב אותה, כי הפרומפטים, התבניות, רשימות הבדיקה, דפוסי התזמור וקוד ה-TypeScript כולם בקוד פתוח.

## הערות ואזהרות

המחברים מכנים את Primer אב-טיפוס ניסיוני ולא מוצר כיתה שנבדק. הוא לא הוערך כהתערבות למידה בכיתות, ואיש לא בדק אותו מבחינת FERPA, COPPA, חוקי פרטיות סטודנטים של המדינה או מדיניות מחוז, כך שמוסד שמשתמש בו עם סטודנטים אחראי לבדיקה הזו. התוכנה ברישיון MIT וחינמית, אבל הפעלת סימולציה דורשת גישה למודל, שעולה כסף. מכיוון שהיא אגנוסטית למודל ורצה על מודלים מקומיים או בעלי משקלים פתוחים, ניתן לפרוס אותה במקומות שבהם כללי הפרטיות מחמירים יותר. מאמר לבן על הארכיטקטורה והפרומפטים מקושר מעמוד הפרויקט. למאגר היו 98 כוכבים ו-16 פורקים כשנבדק בנובמבר 2026.
