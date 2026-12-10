---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "מדריך שדה למחנכים לבניית אתר חינוכי סטטי עם עוזר קידוד מבוסס בינה מלאכותית: ארבעה קבצי הוראה ב-Markdown לעיצוב, לאבטחה, לפרטיות סטודנטים ולתיקון, עם ספרייה של כישורים מוכנים לסוכן וחבילה להורדה."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-12-09T22:45:00-05:00"

---


*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

**The Vibe-Coding Center** הוא מדריך שדה חינמי של Miguel Guhlin ל[[teacher-role|מורה]] שרוצה לבנות ב[[vibe-coding|קידוד אווירה]] אתר חינוכי סטטי קטן עם עוזר קידוד מבוסס בינה מלאכותית — כרטיס יציאה, חידון, תיק עבודות כיתתי — בלי לשלוח יחד איתו מפתח API חשוף או נתוני סטודנטים.

## מה אפשר לעשות איתו

ארבעה קבצי הוראה נושאים את ההדרכה: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md`, ומדריך רביעי חדש, Vibe-Code Rescue, לייצוב פרויקט שממשיך להישבר. הורידו אותם לשורש הפרויקט לצד `PROJECT_BRIEF.md` מלא שמתעד מה אתם בונים ולמי הוא מיועד, ואז בקשו מהעוזר לקרוא וליישם את כל הארבעה; המדריך מפורש שהימצאות אינה הפעלה, ולכן יש לנקוב בשמות הקבצים בבקשה. מדריכים קריאים מסבירים כל אחד מהם, כולל סקירה של ארבע בדיקות לפני שיתוף: לאסוף פחות נתוני סטודנטים, לבדוק מפתח API חשוף, להתאים את עיצוב הכלי למשימת הלמידה שלו, ולשחזר ולתקן תקלה לפני שמסתמכים על התיקון.

לצד המדריכים יושבת ספרייה של 25 כישורים לשימוש חוזר המכסים זרימות עבודה של למידה, כתיבה, ראיות ופיתוח אפליקציות, כל אחד מסופק כ-Markdown עם הנחיית התקנה והנחיית שימוש, ולצדם סקיצות מושג ואיורי כותרת שמרמזים על אפליקציות מוגמרות ולא מספקים אותן. אפשר גם ליצור כל כישור בתוך פרויקט ככישור סוכן. החבילה השלמה מכילה את ארבעת המדריכים המובלטים, 29 קבצי כישורים מוכנים לסוכן בספירת המדריכים עצמם, את קובצי העזר והמקור של SecureVCC, דוגמאות מצביע עבור AGENTS.md ו-CLAUDE.md, אמנות כותרת ושני המסבירים החזותיים, ואת קוד המקור של האתר עם סקריפטים לסקירת משאבים ולבנייה מחדש. מניפסט SHA-256 מגיע לצד ההורדה, והקריאה אינה דורשת חשבון.

עמוד [הדוגמאות של EduSynth Hub](https://mguhlin.github.io/funquiz/examples.html) הנלווה מציג את התוצאות ככלים סטטיים עובדים ולא כצילומי מסך: מחולל כרטיסי יציאה שכותב שאלה ברמת טקסונומיית SOLO נבחרת, תיק עבודות סטודנט שהוא קובץ HTML אחד ב-GitHub Pages, וספריית משאבים ניתנת לחיפוש לפיתוח מקצועי — כולם פועלים בצד הלקוח בלי התחברות ל-LMS.

## למי זה מיועד

מורים ו[[learning-design|מעצבי הוראה]] ב-[[k-12|K-12]] וב[[higher-ed|השכלה גבוהה]] שיכולים לתאר את הכלי שהם רוצים ומוכנים לבדוק מה העוזר הפיק. הוא מתאים גם למחלקה שרוצה רשימת בדיקה משותפת אחת לפני שמישהו מפרסם כלי לסטודנטים, ולמרצים שמלמדים [[ai-literacy|אוריינות בינה מלאכותית]] דרך בנייה ולא דרך ביקורת.

## הערות ואזהרות

המרכז הוא הדרכה, לא מוצר ציות: מדריך החינוך מפריד בין אמצעי הגנה הנדסיים לבין סקירה משפטית והרשאה של בית הספר, כך שסקירה הנדסית אינה מחליפה את אף אחד מהם. מדריך האבטחה מבקש ראיות מהמקור ובדיקות סינתטיות בטוחות, ולא להסתמך על כפתור מוסתר, על התחברות עובדת או על דוח סורק נקי כהוכחה לכך שמידע פרטי מוגן. בנייה מחדש של עמודי ה-HTML המפורסמים דורשת Python ואת התלות הנקובה ב-`requirements.txt`, שהיא תלות בנייה ולא תלות מבקר. המאגר ברישיון MIT, בעוד שאמנות של צד שלישי והפרויקטים המקושרים שומרים על התנאים שלהם, המתועדים ב-`CREDITS.md`; האתר מייחס את ליטוש העיצוב ל-unslop של Damir Sokolovsky תחת CC BY 4.0.
