/**
 * Copy for the resources index page (`/aied/resources`). The list itself is built
 * from the `resources` collection, which stays in English until those pages are
 * translated; the labels here are what a reader sees above it.
 */
import type { ResourcesStrings } from './resources.en';

const he: ResourcesStrings = {
  title: 'משאבים',
  h1: 'כלים ומשאבים חינמיים',
  introHtml: [
    'אוסף נבחר של כלים, אוספים, מכשירים ותבניות חינמיות לבינה מלאכותית בחינוך: דברים שאפשר להשתמש בהם כבר היום, ולא מחקר שנדרש לקרוא קודם. רובם נוצרו בידי אנשי חינוך, מעצבי למידה, ספרנים וחוקרים, ורבים מהם נבנו בעזרת בינה מלאכותית על ידי אנשים שאינם מפתחים מקצועיים.',
    'לא הכול כאן אינטראקטיבי. לצד כלים לדפדפן וחונכים מבוססי בינה מלאכותית תמצאו ספריות של הנחיות מוכנות, אוספים של פעילויות כיתתיות, מסמכי תדרוך ומדיניות, מכשירי הערכה ותבניות קבצים פתוחות. כל רשומה מקשרת לעמוד על הכלי: מי יצר אותו, מאיזה סוג הוא, אם קוד המקור פתוח, מה העלות של השימוש בו ומתי הקישור שלו נבדק לאחרונה.',
    'כל רשומה מקשרת לאתר חיצוני שמאגר הידע הזה אינו שולט בו, והקישורים נבדקים מעת לעת; כל עמוד מציג את התאריך שבו הקישור שלו אושר לאחרונה. אם כלי עבר מקום, נסגר, או חסר וראוי להיות כאן, <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">פתחו דיווח (issue)</a> במאגר הקוד.',
  ],
  empty: 'אין עדיין משאבים.',
  groupLabels: {
    application: 'אפליקציות',
    'ai tutor': 'חונכים מבוססי בינה מלאכותית',
    'custom app builder': 'בונים אפליקציות וחומרי למידה ב-AI (עם RAG)',
    'agent skill': 'כישורי סוכן (Agent Skills)',
    'developer tool': 'כלים למפתחים ולשרתים',
    'prompt or gem library': 'ספריות הנחיות',
    'collection of tools': 'אוספי כלים',
    'app gallery': 'גלריות אפליקציות כיתתיות',
    'collection of activities': 'אוספי פעילויות',
    'assessment instrument': 'כלים להערכה ומשוב',
    'open format or specification': 'תבניות ומפרטים פתוחים',
    'research collection': 'מחקר וראיות',
    'ebook or guide': 'ספרים אלקטרוניים ומדריכים',
    'case study collection': 'אוספי מקרי בוחן',
    'dataset or benchmark': 'מערכי נתונים ומדדי השוואה',
  },
  listUi: {
    search: 'חיפוש משאבים',
    all: 'הכל',
    cost: 'עלות',
    free: 'חינם',
    freeAccount: 'חינם עם חשבון',
    freemium: 'Freemium',
    openness: 'פתיחות',
    open: 'קוד פתוח או רישיון פתוח',
    notOpen: 'לא פתוח',
    openSource: 'קוד פתוח',
    openLicensed: 'רישיון פתוח',

    sort: 'מיון לפי',
    sortName: 'שם (A–Z)',
    sortUpdated: 'עודכנו לאחרונה',
    showing: 'מציג {shown} מתוך {total}',
    noResults: 'לא נמצאו משאבים.',
    clear: 'ניקוי המסננים',
  },
};

export default he;