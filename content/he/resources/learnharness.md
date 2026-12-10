---
title: "LearnHarness"
created: "2026-11-02T15:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "יישום שולחני חינמי ובקוד פתוח (AGPL-3.0) שבו סוכני AI מודדים מה הלומד כבר מבין, מתכננים מפת תלויות אל היעד, מלמדים צעד-הסקה אחד בכל פעם ומתאימים את התרגול — עם גרף ידע מתמשך של טענות ומחרוזות הסקה שסשנים מאוחרים יותר קוראים במקום להתחיל מהתחלה."
url: https://learnharness.ai
source_code: https://github.com/amosblomqvist/learnharness
author: "Amos Blomqvist"
author_url: https://github.com/amosblomqvist
resource_type: [ai tutor, application]
access: [free]
license: "AGPL-3.0"
last_verified: "2026-11-02"
foundations: [agentic-ai]
pedagogy: [mastery-learning, scaffolding, productive-failure]
technology: [generative-ai, intelligent-tutoring, llm]
audience: [learners, instructors, educational technology developers]
confidence: high
connected_resources: [deeptutor]
connected_videos: [learnharness-agent-harness]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-02"
    agent: hermes-agent
translation_of: resources/learnharness
source_updated: "2026-11-02T07:40:00-05:00"
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
connected_concepts: [agentic-ai, intelligent-tutoring, mastery-learning, scaffolding]

---


*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

**LearnHarness** הוא יישום שולחני ללמידה [[agentic-ai|בעזרת סוכן]] שמארגן שיעור סביב [[prior-knowledge|מה שהלומד כבר מבין]] ולא סביב רשימת נושאים. הפרויקט מתאר ארבעה מהלכים: **מדידה**, בדיקת הרעיונות שהמטרה נשענת עליהם כדי לאתר היכן ההבנה נגמרת; **תכנון**, גזירת מפת תלויות אל היעד והצגתה כמפת שיעור; **הוראה**, התקדמות צעד-הסקה אחד בכל פעם בקצב של חיזוי–הסבר–בדיקה, כך שבלבולים מתוקנים לפני שמשהו נבנה עליהם; ו**תרגול**, זרם בעיות המכוון לקשיים של הלומד עצמו.

## מה שאפשר לעשות איתו

הקלט הייחודי הוא שדה החשיבה: לומדים כותבים או מכתיבים את הנימוק שלהם ואת אי-הוודאות שלהם במקום רק לענות, והפרויקט מתייחס לכך כדרך שבה הסוכן מצייר חשיבה ולא כרשומת נכון/לא-נכון. הוא יכול גם לחקור שאלות ברקע, להפיק הסברים חזותיים ולבנות הדגמות אינטראקטיביות.

מה שמצטבר הוא [[knowledge-graph|גרף ידע]] של טענות ומחרוזות הסקה, המקושרות חזרה לסשנים שמהם נולדו ונקראות בידי סוכני הוראה ותרגול מאוחרים כהקשר; אפשר לייבא הערות. הפרויקט אומר שהגרף אוצר רעיונות וקשרים, לא דירוגים של יכולת.

## למי זה מיועד

לומדים עצמאיים שעובדים על חומר קשה, ומדריכים או מפתחים שרוצים לראות איך נראה [[intelligent-tutoring|מורה AI]] יליד-סוכן כשההנחיות והמצב שלו ניתנים לבדיקה. הוא כתוב ב-TypeScript, רץ מהמקור, והבדיקות שלו מתועדות כדטרמיניסטיות, בלי קריאות למודל.

## הערות והסתייגויות

החינמיות מכסה את התוכנה, לא את ההסקה: לומדים מביאים מפתחות של ספק, מינוי, Claude Code CLI מקומי או כל נקודת קצה תואמת-OpenAI, ומשלמים לספק בלי תוספת; מד חי מעריך עלויות API ידועות בלבד. רשומות, צ'אטים ומפתחות נשארים במחשב כקבצים רגילים, אבל הפרויקט מזהיר שאחסון מקומי אינו עיבוד לא-מקוון, משום שבקשות למודל, הכתבה אופציונלית ומחקר ברשת מגיעים כולם לשירותים חיצוניים. מתקין Windows x64 אינו חתום, ולכן Windows יזהיר. לא מדווח מחקר יעילות, ולכן הטיעון נשען על נימוק מוצהר ולא על תוצאות מדודות; למאגר היו בערך 4,800 כוכבים בבדיקה ב-2 בנובמבר 2026.
