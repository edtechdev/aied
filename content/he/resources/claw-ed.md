---
title: "Claw-ED"
created: "2026-10-12T21:40:00-04:00"
type: resource
summary: "עוזר הוראה מבוסס-מקומי-ראשית שהופך את תכנית הלימודים שלך לטיוטות שיעור ניתנות-עריכה, חומרים לסטודנטים ושקופיות באמצעות מודל שאתה בוחר."
url: https://sirhanmacx.github.io/Claw-ED
source_code: https://github.com/SirhanMacx/Claw-ED
author: "SirhanMacx (MacxLabs)"
author_url: https://macxlabs.app/
resource_type: [custom app builder, developer tool, application, collection of tools]
access: [free]
license: "MIT (original code; third-party components keep their own terms)"
last_verified: "2026-09-23"
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source]
audience: [instructors]
level: [k 12]
confidence: high
connected_resources: [education-agent-skills]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-23"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-12"
    agent: hermes-agent
translation_of: resources/claw-ed
source_updated: "2026-09-23T21:05:00-04:00"
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
connected_concepts: [learning-design, online-teaching-and-learning, open-source, teacher-ai-competency]

---


*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

**Claw-ED** הוא עוזר הוראה מבוסס-מקומי-ראשית שמנסח שיעורים מחומרי תכנית הלימודים שלכם. מורה מייבאת את המקורות שלו, מבקשת שיעור, ומקבלת טיוטות ניתנות-עריכה לצד חומרים פניית-סטודנטים ושקופיות, המיוצרים עם המודל שהמורה בוחר ולא עם ספק אחד קבוע.

## מה שאפשר לעשות איתו

זרימת העבודה רצה מייבוא דרך טיוטה, סקירה וייצוא, והטיוטות מטופלות כנקודות התחלה שמורה עורך ולא כחומרי-יד מוגמרים. משימות שיעור נשנות במקביל וניתנות-שחזור, כך שייצור ארוך שנכשל יכול להתחדש במקום להיות מופעל מחדש, וארטיפקטים מיוצרים ניתנים-הורדה. הוא גם חושף את הכלים שלו ל[[agentic-ai|סוכן]] באמצעות שרת MCP ויכול להתחבר ל-Google Drive, כך שבית-ספר יכול לחבר אותו לאחסון ולתזמון קיימים.

הפרויקט הוא אגנוסטי-מודל בכוונה. הוא מתעד מודלי Ollama מקומיים, נתיבי OpenRouter בתקציב נמוך ואפשרויות מאוחסנות זה לצד זה, ומדריך המודלים שלו הוא מעודכן-תאריך, מה שמבהיר שההמלצות הן נקודות התחלה מבוססות-קטלוג ולא שיפוטי איכות מדורגים-מורה.

## הערות ואזהרות

התוכנה חופשית ו[[open-source|קוד פתוח]] ברישיון MIT עבור הקוד המקורי שלה, אם כי רכיבי צד-שלישי שומרים את התנאים שלהם, והרצתה אומרת לשלם על הסקת-המודל שלכם אם אתם משתמשים במודל מאוחסן. הפרויקט מכנה את עצמו בטא שנסקר-על ידי מורים ואומר בפשטות ב-README שלו שעבירת ה-CI שלו אינה קובעת איכות הוראה בין מודלים חיים, וזו הדרך הנכונה לקרוא חבילת בדיקות ירוקה בתחום הזה: היא מאמתת את התוכנה, לא את ה[[pedagogy|פדגוגיות ואסטרטגיות הוראה]]. הוא מתוחזק על ידי MacxLabs ומקבל שיעורי דוגמה שנסקרו-על ידי מורים כתרומות.
