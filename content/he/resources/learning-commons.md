---
title: "Learning Commons"
created: "2026-11-04T19:42:56-05:00"
updated: "2026-12-17T18:06:00-05:00"
type: resource
summary: "תשתית AI פתוחה למוצרים חינוכיים: גרף ידע של תקנים ותוכניות לימוד, כלי הערכה לשפיטת פלט מודלי שפה, מיומנויות סוכנים נייטרליות למודל לזרימות עבודה של מורים, ו-Curriculum Sync לטעינת תוכניות לימוד אל מערכת ניהול למידה."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
translation_of: resources/learning-commons
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---

*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

**Learning Commons** מפרסמת שלושה כלים פתוחים להרכבת תכונות AI על גבי תוכן תוכניות לימוד אמיתי — **[[knowledge-graph|גרף ידע]]** של תקנים אקדמיים, תוכניות לימוד ומחקר במדעי הלמידה, ספרייה של **Evaluators** לשפיטת טקסט מיוצר, ו**[[agentic-ai|מיומנויות סוכנים]]** נייטרליות למודל לזרימות עבודה נפוצות של מורים — ומפעילה פלטפורמה שמוסיפה Curriculum Sync לטעינת תוכניות לימוד אל [[edtech-platform|מערכת ניהול למידה]].

## מה אפשר לעשות איתו

**יישרו תוכן מיוצר לתקן.** גרף הידע ממדל תקנים, [[curriculum-design|תוכניות לימוד]] ומחקר כישויות וקשרים תחת סכימה משותפת אחת. מוצר יכול לאתר את התקן שאליו פריט אמור לכוון, לעבור על קשרי קדם או לבסס את תוכן המורה על תוכנית הלימוד שהוא אמור ללמד, בלי לבנות ולתחזק צינור נתונים משלו.

**דרגו פלט מיוצר לפני שהסטודנטים רואים אותו.** ה-**Evaluators** מודדים תכונות של [[llm|פלט מודלי שפה]] — מורכבות טקסט, [[feedback|משוב]], יישור לתקנים ומיומנויות עמידות — ומגיעים כ-SDK-ים ל-Python ול-TypeScript ב-npm וב-PyPI. בפועל הם משמשים כבדיקת רגרסיה כשפרומפט או מודל משתנה, כהשוואה בין מודלים מועמדים, או כמסנן על פריטים והסברים מיוצרים.

**ארזו זרימת עבודה של מורה עם Agent Skills.** Learning Commons מפרסמת [Agent Skills](https://github.com/learning-commons-org/agent-skills), מיומנויות פתוחות ונייטרליות למודל שעוזרות לעוזרי בינה מלאכותית לייצר חומרי הוראה מיושרים לתקנים ל-K-12 על ידי צירוף הוראות, מקורות ו[[guardrails]] עבור זרימת עבודה מסוימת של מורה. הסט הנוכחי מכסה חמישה תפקידים: יצירת בדיקת הבנה קצרה במתמטיקה, ביקורת ותיקון של תוכנית שיעור קיימת מול התקנים שהיא מצטטת, דיפרנציאציה של שיעור לרמות מיומנות מתחת/בהתאם/מעל, יצירת תוכנית שיעור מיושרת לתקנים, והכנת מורה לצפות קשיים של סטודנטים בשיעור קיים. המיומנויות משתמשות בפורמט Agent Skills הפתוח — אפשר להתקין עם `npx skills add learning-commons-org/agent-skills` ולהשתמש בהן ב-Claude Code, ב-Cursor או ב-Codex — ויכולות להישען על גרף הידע באמצעות שרת MCP אופציונלי. המאגר כולל רובריקות הערכה בתיקייה `evals/`, וה[תיעוד](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) מסביר את המיומנויות ואת מקרי השימוש; המיומנויות והרובריקות הראשוניות פותחו יחד עם Anthropic.

**העבירו תוכנית לימוד אל מערכת ניהול למידה.** Curriculum Sync הוא שלב הפלטפורמה שהופך מפת תקנים למשהו שקורס יכול באמת להשתמש בו ב-LMS.

## למי זה מיועד

מפתחים שבונים תכונות AI לתוך מוצרי תוכנית לימוד ו[[assessment|הערכה]], וצוותי תוכניות לימוד או תקנים שמספקים את הנתונים שהמוצרים האלה מתיישרים אליהם. [[teacher-role|מרצים]] יכולים להשתמש במיומנויות הסוכנים בעצמם, אך המסגור של המאגר עצמו הוא תשתית לאנשים שמשלחים כלים.

## הערות ואזהרות

היות הקוד פתוח ב[[open-source|מקור]] אינה הופכת את הנתונים לפתוחים. קוד ה-Knowledge Graph וה-Evaluators הוא MIT ומיומנויות הסוכנים הן Apache-2.0, ואילו כל מערך נתונים נושא תווית גישה משלו — פתוח, פתוח + מסונן, או מסונן — ותוכן מסונן אינו מכוסה ברישיונות הפתוחים שהמאגר מצטט, ולכן יש לבדוק את קטלוג מערכי הנתונים לפני שמניחים זכויות שימוש חוזר. תוכן הפרומפטים של ה-Evaluators הוא CC BY 4.0, אך קורפוסי CLEAR ו-PERSUADE 2.0 המתויגים שבהם הוא משתמש הם CC BY-NC-SA 4.0. הפלטפורמה ומערכי הנתונים שמאחוריה דורשים חשבון.
