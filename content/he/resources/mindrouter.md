---
title: "MindRouter"
created: "2026-11-12T20:46:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "שער הסקה ברישיון Apache-2.0 מאוניברסיטת איידהו שמציב אשכול קמפוסי של צומתי GPU מסוג vLLM ו-Ollama מאחורי API אחד תואם OpenAI, ומוסיף תזמון חלוקה הוגנת, מכסות טוקנים פר משתמש, SSO, תיעוד ביקורת וניטור חי של GPU וצריכת אנרגיה."
url: https://github.com/ui-insight/MindRouter
source_code: https://github.com/ui-insight/MindRouter
author: "University of Idaho (ui-insight)"
resource_type: [developer tool, agent skill]
access: [free]
license: "Apache-2.0"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed]
connected_resources: [amplify-genai]
translation_of: resources/mindrouter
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
    date: "2026-11-12"
    agent: hermes-agent
connected_concepts: [llm, open-source, edtech-platform]
---

*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

רוב השיחות על בינה מלאכותית בקמפוס מתחילות באיזה מודל לקנות ונעצרות לפני השאלה הקשה יותר: היכן הוא רץ, מי מודד אותו ומי יכול לראות את היומנים. MindRouter הוא תשובה לשאלה השנייה. זהו שער מתארח עצמית שיושב לפני אשכול הטרוגני של שרתי [[llm|LLM]] — צומתי vLLM ו-Ollama על GPUs שבבעלות המוסד — וחושף API אחד שמדבר בדיאלקטים של OpenAI, Anthropic ו-Ollama, ומתרגם ביניהם כך שקוד לקוח קיים ממשיך לעבוד.

## מה אפשר לעשות איתו

כוונו כלי אל השער במקום אל נקודת קצה של ספק. מאחוריו MindRouter מטפל בחלקים שפריסה משותפת צריכה: תזמון חלוקה הוגנת עם deficit round robin משוקלל, מכסות טוקנים ובקשות פר משתמש, גישה מבוססת תפקידים עם SSO אופציונלי דרך Azure AD/Entra, Google, כל ספק OIDC או SAML 2.0, ותיעוד ביקורת מלא של הנחיות, תשובות ותוצרים. סוכן צד-GPU מדווח ניצולת, זיכרון, טמפרטורה והספק לכל צומת, כך ש[[administrator|מנהל]] יכול לראות עלות אנרגיה לבקשה ולרוקן שרת אחורי בעדינות כשמגיע תחזוקה. הוא מכסה יותר מצ'אט — embeddings, ראייה, יצירת תמונות ווידאו, [[speech-and-voice-technologies|טקסט לדיבור]] ודיבור לטקסט, OCR של מסמכים — ומגיע עם שרתי MCP וכישורי סוכן לעוזרי קידוד.

הסיבה שמכללה תתעניין היא זו שהפרויקט נוקב בה: [[institutional-ai-infrastructure|ריבונות בינה מלאכותית מוסדית]]. הנחיות ומסמכים נשארים על תשתית שהמוסד מפעיל ולא עוברים דרך ענן של צד שלישי, וזה קל יותר להגנה בפני סנאט סגל או [[privacy|משרד פרטיות]] מאשר הסכם עיבוד נתונים עם ספק. האם הטיעון מחזיק תלוי אם למוסד יש את ה-GPUs, החשמל והצוות — השער הופך אירוח מקומי לניהולי, לא לזול.

## למי זה מיועד

קבוצות מחשוב מחקר ו-IT מרכזי עם קיבולת GPU קיימת, מרכזי הוראה ולמידה שרוצים מקום אחד למדוד שימוש של סגל וסטודנטים, ומנהלים ששוקלים פלטפורמות ארגוניות מתארחות מול הרצת הסקה בעצמם. זו פריסת Docker Compose עם תצורת SSO מתועדת ומיתוג מותאם, והיא מתוחזקת באוניברסיטת איידהו, שם המחבר הציג אותה ב-PEARC '26; לפרויקט 22 כוכבים ו-3 הסתעפויות נכון לנובמבר 2026.

## הערות ואזהרות

חופשי ו[[open-source|קוד פתוח]] תחת Apache-2.0, אבל העלות זזה ולא נעלמת: חומרה, חשמל וזמן צוות להפעלת אשכול. התוכנה צעירה בסטנדרטים של תשתיות — שלושה תורמים, מוסד מקור אחד, ומהדורות שמספרן במאות תגים — כך שמכללה צריכה להריץ אותה בפיילוט לצד שירות קיים ולא כמסלול היחיד למודל. לא פורסמה במאגר הערכה של התנהגות התזמון והמכסות תחת עומס קמפוס אמיתי; מאמר PEARC הוא המקום לחפש בו את התיאור של המחברים עצמם.
