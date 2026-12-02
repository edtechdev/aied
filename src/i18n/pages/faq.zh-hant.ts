/**
 * Copy for the FAQ index page (`/aied/faq`). The questions themselves come from
 * the `faqs` collection.
 */
export interface FaqStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraph. May contain inline HTML and links. */
  introHtml: string;
  /** Second intro paragraph, pointing at the bring-your-own-assistant page. */
  assistantHtml: string;
  /** Shown when the collection is empty. */
  empty: string;
  /**
   * Optional localized labels for the FAQ index sections, keyed by the English heading
   * from src/data/faqIndex.ts. Omitting one falls back to the English heading.
   */
  sectionHeadings?: Record<string, string>;
  /** Optional localized section blurbs, keyed the same way. */
  sectionBlurbs?: Record<string, string>;
}

const zhHant: FaqStrings = {
  title: '常見問題',
  h1: '常見問題',
  introHtml:
    '本節回答關於<strong>教育中的人工智慧</strong>的常見問題——研究如何看待 AI 對教學與學習的影響，以及教育工作者、授課教師與教學設計者如何把這些證據付諸實踐。每個答案都凝練了本知識庫所彙整研究的發現，並把問題與相關的<a href="/aied/concepts/">概念</a>與文章連結起來，供你深入閱讀。',
  assistantHtml:
    '這裡沒有回答你的問題？可以透過<a href="/aied/ai">配合你自己的 AI 助理使用本知識庫</a>頁面，向你自己的 AI 助理提問；該頁面說明如何讓代理讀取完整目錄，從而給出有所依據、並附有引用的回答。',
  empty: '尚無常見問題。',
  sectionHeadings: {
    "Start here": "從這裡開始",
    "Course and institutional policy": "課程與院校政策",
    "Designing courses and activities": "設計課程與活動",
    "Assessment, feedback and integrity": "評量、回饋與學術倫理",
    "How students learn and use AI": "學生如何學習與使用 AI",
    "Particular learners, access and wellbeing": "不同學習者、近用與福祉",
    "Careers and AI literacy": "職涯與 AI 素養",
    "Building and evaluating educational AI": "建置與評鑑教育 AI",
    "Research practice": "研究實務",
  },
  sectionBlurbs: {
    "Start here": "不論你擔任什麼角色，這兩個寬泛的問題都值得在具體問題之前先讀。",
    "Course and institutional policy": "面向撰寫學生將要閱讀的規則的授課教師，也面向在方案層級制定這些規則的管理者與教師發展工作者。",
    "Designing courses and activities": "面向任何決定 AI 該進入任務、學期或線上課程哪一環節的人，也面向想把 AI 本該還給他們的時間拿回來的授課教師。",
    "Assessment, feedback and integrity": "這是最大的一組，因為這裡的證據最清楚，後果也直接落在學生的成績紀錄上。",
    "How students learn and use AI": "回答學生實際得到了什麼、可能失去什麼，以及如何讓學習留在他們身上。",
    "Particular learners, access and wellbeing": "面向依教室裡實際坐著誰來調整設計的教師與支援人員，也面向思考誰不在其中的管理者。",
    "Careers and AI literacy": "面向課程設計者與方案主持人，回答學生問的這一切究竟是為了什麼。",
    "Building and evaluating educational AI": "面向把輔導系統、模擬或平臺投入真實課程的開發者、教學設計者與研究者。",
    "Research practice": "面向在本領域報告、審查或規劃研究的研究者。",
  },
};

export default zhHant;
