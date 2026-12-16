---
title: "ערכת כלים למחקר ES-LLMs"
type: resource
summary: "ערכת כלי השחזור ברישיון MIT לארכיטקטורת החונכות ES-LLMs: כללים פדגוגיים, מבחן בטיחות של 24 תרחישים, סימולטור של סטודנטים סינתטיים, מחווני הערכה ושופט מרובה-LLM."
url: https://github.com/nizamkadirteach/aied2026-es-llms
source_code: https://github.com/nizamkadirteach/aied2026-es-llms
author: "Nizam Kadir"
author_url: https://orcid.org/0000-0002-6725-1133
resource_type: [research collection, developer tool, dataset or benchmark]
access: [free]
last_verified: "2026-11-27"
foundations: [agentic-ai]
technology: [llm, intelligent-tutoring, knowledge-tracing]
assessment: [assessment]
ethics: [explainable-ai, trust-calibration]
audience: [researchers, educational technology developers, instructional designers]
level: [middle school]
connected_concepts: [intelligent-tutoring, llm, agentic-ai, knowledge-tracing, assessment, explainable-ai]
created: "2026-11-28T18:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: resources/es-llms-toolkit
source_updated: "2026-11-28T05:20:00-05:00"
translation_note: "תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
---

*תרגום אוטומטי של העמוד באנגלית, שטרם נבדק בידי דובר/ת שפת אם.*

**ערכת כלים למחקר ES-LLMs** היא מאגר השחזור הרשמי של ארכיטקטורת ה[[intelligent-tutoring|חונכות החכמה]] המתוארת ב-[[kadir-ensemble-specialized-llms-adaptive-tutoring-2026|Kadir (2026)]], שמפרידה החלטות [[pedagogy|פדגוגיות]] מניסוח התגובה. הקוד ברישיון MIT ומאורגן כערכת כלי מחקר ולא כחונך שניתן לפרוס: הוא מכיל את האורקסטרטור מבוסס-הכללים ואת הסוכנים המתמחים, מבחן [[pedagogical-safety|בטיחות פדגוגי]] של 24 תרחישים, [[simulation|סימולטור]] מונטה קרלו עם ארבעה ארכיטיפים של סטודנטים סינתטיים, שופט מרובה-LLM עם מחוון בן שבעה ממדים, ואת חומרי ההערכה האנושית ששימשו במאמר.

## מה אפשר לעשות איתה

תיקיית `benchmark` מכילה את מערך הבטיחות של 24 התרחישים, כולל מקרי ניצול לרעה של רמזים והסחת דעת מחוץ לנושא, כ-JSON. ה-`simulator` מריץ מנות גדולות של סשנים סינתטיים של סטודנטים מפרמטרי BKT. ה-`evaluator` מכיל את הנחיות השופט וסקריפט לניקוד יומני דיאלוג עם שישה מודלים מובילים, ו-`metrics` מחשב יעילות רמזים ועמידה באילוצים. תיקיית `evaluation` מכילה את המחוון האנושי, ותיקיית `examples` כוללת ציוני מומחים אנונימיים ופלט סימולציה. מחברת Colab מדגימה את הצינור, וארגז חול ציבורי מקושר מהמאגר.

## למי זה מיועד

לחוקרים שרוצים לשחזר או לערער על ההשוואות במאמר, ולמפתחים שבונים חונך [[llm|LLM]] עתיר-אילוצים ורוצים דוגמה מעובדת של אורקסטרטור דטרמיניסטי עם שלב רינדור אחד. מעצבי הוראה יכולים לקרוא את הכללים וה[[rubrics|מחוונים]] כדי לראות איך נראית מדיניות חונכות [[agentic-ai|מרובת-סוכנים]] ניתנת לביקורת, אך המאגר אינו יישום מוכן לקורס.

## הערות ואזהרות

ערכת הכלים היא אב-טיפוס מחקרי, לא אינטגרציית LMS ולא שירות חונכות מתארח. הפעלתה דורשת Python, ולשופט ה-LLM ולמרנדר מפתחות API של ספק; רישיון MIT מכסה את הקוד, לא את השימוש במודלים. ארגז החול ונתוני ההערכה הם פרסום של המחברים עצמם, ובמאגר לא היו גרסאות מתויגות ושני כוכבים בבדיקה ב-27 בנובמבר 2026, ולכן יש להתייחס אליו כאל חבילת שחזור מוקדמת ולא כמוצר מתוחזק. המבחן והמחוונים מקודדים את הכללים הפדגוגיים של המאמר הזה; שימוש בהם לשפוט חונך אחר מניח שהכללים האלה הם התקן הנכון, וזו בדיוק השאלה שהערכה נפרדת צריכה לבחון.

## מושגים מחוברים

[[intelligent-tutoring|חונך אינטליגנטי]], [[llm|מודלי שפה גדולים]], [[agentic-ai|בינה מלאכותית סוכנית]], [[knowledge-tracing|עקיבה אחר ידע]], [[assessment|הערכה]], [[explainable-ai|בינה מלאכותית מוסברת]]
