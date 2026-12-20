---
title: "LearnCard"
created: "2026-12-13T14:40:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "ארנק, SDK ורשת בקוד פתוח ל-W3C Verifiable Credentials, עם CLI ומיומנות סוכן להנפקת תגים ומחבר MCP שמאפשר ל-Claude או ל-ChatGPT לקרוא את האישורים של לומד ולשמור סיכומי מפגש בחזרה כרשומות ניתנות לאימות."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

**LearnCard** הוא הניסיון בקוד פתוח של קרן Learning Economy ל[[learner-identity|רשומת לומד]] שתומכת ב[[lifelong-learning|למידה לכל החיים]], רשומה שהלומד מחזיק ולא המוסד: אפליקציית ארנק ב-web, ב-iOS וב-Android, ובנוסף SDK ורשת להנפקת W3C Verifiable Credentials, בדרך כלל Open Badges 3.0, כך שתג שנדרש במערכת אחת יכול להיבדק באחרת בלי לפנות למנפיק.

## מה אפשר לעשות איתו

**להנפיק אישור לכל מי שיש לו כתובת דוא"ל.** הזרימה היא מנפיק → אישור → מחזיק → מאמת. `send()` מוסר לפרופיל, ל-DID, או לדוא"ל או לטלפון דרך Universal Inbox שמעניק לנמען קישור תביעה; עם התביעה, האישור נשמר מוצפן תחת DID שהמחזיק שולט בו. המנפיק יכול לסמן את סטטוס האישור אבל אינו יכול להגיע לעותק הנתונים של המחזיק.

**לתת לעוזר AI את הרשומה האמיתית של הלומד.** מחבר ה-MCP ב-`https://mcp.learncard.ai/` מאפשר ל-Claude (Pro ומעלה) או ל-ChatGPT (Plus ומעלה) לקרוא את האישורים של לומד בהסכמה, כך שהוראה פרטנית יכולה להיבנות על מה שהאדם עשה בפועל — ולשמור סיכום מפגש בחזרה כאישור בר-אימות. הלומד מאשר גישה בעת החיבור ויכול לנתק.

**לבנות איתו מסוכן.** `npx @learncard/cli skill install` כותב מיומנות LearnCard לפרויקט Claude Code, Cursor או Codex, והתיעוד מפרסם `llms.txt`, `llms-full.txt` וכל עמוד כ-`.md`. ה-CLI מחזיר שורת JSON אחת לכל פקודה, מסרב לכתיבות בלי `--write`, וההנחיה לסוכן חד-משמעית: להישאר על `--network staging`, לא לשאול שאלות, ולא להדפיס את ה-seed.

**להשתמש בחלקי ה[[open-source|קוד הפתוח]] בלי המאוחסנים.** רכיבי הארנק, ה-SDK והרשת נמצאים במאגר MIT אחד; הפלטפורמה האחות, LearnCloud, היא שירות LER מתארח.

## למי זה מיועד

לרשמים, למעצבי תוכניות ולצוותי [[edtech-platform|פלטפורמות]] שרוצים מיקרו-אישורים ניידים; למפתחים שבונים מורים וירטואליים או לוחות בקרה על רשומות לומד; ללומדים שרוצים ארנק אחד לאורך בתי ספר, מועדונים ומעסיקים.

## הערות ואזהרות

התכונות הפונות ל-AI נשענות על דרגות צ'אט בתשלום, והמחבר קורא ארנק רק אם הלומד מעניק לכך רשות. הנפקה בפרודקשן היא פעולה בעולם האמיתי: תיעוד הסוכן אומר שאין אפשרות לבטל שליחה, וה-seed בקובץ `.env` של תיקייה הוא כל סמכותו של המנפיק, ולכן כלל ה-staging-first של ה-CLI אינו טקס. לתגים דיגיטליים היסטוריה ארוכה של אימוץ נמוך, ופורמט תקני פותר אימות — לא את השאלה אם מישהו מאמת.

אותה קרן מפעילה את LearnCloud, ScoutPass (הארנק של World Scouting, שלדבריה הנפיק יותר מ-70,000 תגים בשבוע הראשון), SuperSkills! עם קרן LEGO, Metaversity, את Skills Bridge, ואת Internet of Education.

## מושגים מחוברים

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
