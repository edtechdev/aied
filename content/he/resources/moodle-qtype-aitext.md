---
title: "סוג שאלת טקסט AI ב-Moodle"
created: "2026-11-12T20:48:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "סוג שאלה בקוד פתוח ל-Moodle (GPL v3) שנותן ציון לתשובות טקסט חופשי באמצעות מודל שפה לפי הנחיה לכל שאלה ותכנית ניקוד אופציונלית, בעזרת OpenAI, Azure או מודל Ollama מתארח עצמית, ומציג את משוב הבינה המלאכותית לבודק אנושי."
url: https://github.com/marcusgreen/moodle-qtype_aitext
source_code: https://github.com/marcusgreen/moodle-qtype_aitext
author: "Marcus Green"
resource_type: [developer tool]
access: [free]
license: "GPL v3 or later"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
assessment: [automated-essay-scoring, ai-feedback-quality, formative-assessment]
foundations: [academic-integrity]
audience: [instructors, educational technology developers, administrators]
level: [higher ed, k 12]
translation_of: resources/moodle-qtype-aitext
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-12"
    agent: hermes-agent
connected_concepts: [automated-essay-scoring, ai-feedback-quality, formative-assessment, assessment-validity, open-source, academic-integrity]
---

*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

רוב שילובי החידונים עם בינה מלאכותית שולחים כל תשובה לקריאת ציינון קבועה. סוג השאלה הזה ב-Moodle עושה ההפך: המרצה כותב את [[rubrics|המחוון]]. כל שאלה נושאת **הנחיה** שאומרת למודל כיצד להעריך את התשובה ותכנית **ניקוד** אופציונלית שמתארת כיצד מוקצים ניקוד, כך שפריט "כתבו משפט בעבר" יכול לקבוע עשר נקודות בלי שגיאות, אפס לדקדוק שבור, וניקוד אחד פחות לכל שגיאת כתיב. המודל מחזיר ציון ו[[feedback|משוב]], ומרצה יכול לראות את המשוב לצד התשובה כשהוא בודק ביד.

## מה אפשר לעשות איתו

הוסיפו שאלת AIText לכל חידון ב-Moodle, כתבו את ההנחיה ותכנית הניקוד, ובדקו הנחיות עם **בודק הנחיות** ב-AJAX בטופס העריכה במקום לעבור ניסיונות בתצוגה מקדימה. הציינון עובר דרך שתי התנהגויות שאלה נלוות (מיידית ודחויה) שחייבות להיות מותקנות לצד סוג השאלה, מה שמבודד את ציוני הבינה המלאכותית מהתנהגויות הליבה של Moodle; ניסיונות קיימים שהשתמשו בהתנהגות ה-legacy `interactivecountback` עוברים בהרמה. אם המודל אינו זמין, הציינון מדרדר במקום להיכשל בשגיאה, כך שניסיון אינו הולך לאיבוד. משום שהשאלה היא סוג חידון מקורי, התוצאות נוחתות בספר הציונים כמו כל פריט אחר — וזה מה שצוות קורס צריך לפני שהוא יכול להתייחס ל[[automated-assessment|ציינון אוטומטי]] כפיילוט ולא כדמו.

העיצוב גם מציב את המחוון במקום שבו מוכרעת [[ai-feedback-quality|איכות המשוב]]: בהנחיה, שכתובה על ידי המרצה, ולא בברירת מחדל של ספק. זה השימוש הכנה בכלי — קריטריונים שאפשר לבדוק ולשנות — אם כי זה גם אומר שתקרת האיכות היא המחוון, והנחיה מעורפלת מפיקה ציינון מעורפל. מוסדות מגיעים אליו בבדיקות תכופות ובסיכון נמוך שעליהן נשענת [[formative-assessment|הערכה מעצבת]], שבהן אדם היה קורא אחרת ארבעים תשובות קצרות בלילה.

## למי זה מיועד

מנהלי ומפתחי Moodle שכבר מפעילים את האתר, מרצים שרוצים ציינון בינה מלאכותית בלי פלטפורמה נפרדת או רישיון מסחרי, וחוקרים שזקוקים לצינור ציינון נשלט למחקר. נדרש Moodle 4.5 ואילך וגישה ל-API של מודל — OpenAI או Azure דרך תת-המערכת של AI ב-Moodle, או מופע Ollama מתארח עצמית דרך Local AI Manager, ששומר את טקסט הסטודנטים על תשתית מקומית. את התוסף מתחזק Marcus Green, הוא נמצא בשוק התוספים של Moodle, והיו לו 33 כוכבים ו-36 הסתעפויות כשהעמוד הזה אומת.

## הערות ואזהרות

[[open-source|קוד פתוח]] תחת GPL v3 או מאוחר יותר, אבל חינם אינו אומר חינם להפעלה: מישהו משלם על ה-API של המודל, ואיכות הציינון תלויה בבחירת המודל וב[[prompt-engineering|עיצוב ההנחיה]]. תשובות טקסט חופשי עוזבות את שרת Moodle כשמשתמשים בספק מרוחק, כך שהסכם הנתונים של המוסד קובע מה מותר לשלוח; מסלול Ollama המתארח עצמית קיים לאתרים שאינם יכולים לשלוח עבודות סטודנטים החוצה. המאגר מציין שלא פורסם מחקר דיוק או הסכמה, ולכן אין לאמץ את התוסף מתוך הנחה שציינון [[llm|LLM]] שווה ערך לציינון אנושי — יש לבסס [[assessment-validity|תקפות]] מקומית מול ציונים אנושיים לפני שציון נושא משקל. התנהגויות נלוות הן תלות קשיחה: התקנת סוג השאלה לבדה משאירה שאלות בלי ציינון.
