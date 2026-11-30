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
   * Optional localized labels for the FAQ index sections, keyed by the English
   * heading from src/data/faqIndex.ts. A locale without an entry falls back to the
   * English heading, which is the site's usual rule for an untranslated heading.
   */
  sectionHeadings?: Record<string, string>;
  /** Optional localized section blurbs, keyed the same way. */
  sectionBlurbs?: Record<string, string>;
}

const th: FaqStrings = {
  title: 'คำถามที่พบบ่อย',
  h1: 'คำถามที่พบบ่อย',
  introHtml:
    'ส่วนนี้ตอบคำถามที่พบบ่อยเกี่ยวกับ <strong>AI ในการศึกษา</strong> — สิ่งที่งานวิจัยกล่าวถึงผลของ AI ต่อการสอนและการเรียนรู้ และวิธีที่นักการศึกษา ผู้สอน และนักออกแบบการเรียนรู้จะนำหลักฐานนั้นไปปฏิบัติ แต่ละคำตอบสรุปข้อค้นพบจากงานวิจัยที่สรุปไว้ทั่วฐานความรู้นี้ เชื่อมคำถามเข้ากับ<a href="/aied/concepts/">แนวคิด</a>และบทความที่เกี่ยวข้องเพื่อการอ่านต่อ',
  assistantHtml:
    'มีคำถามที่ยังไม่มีคำตอบที่นี่หรือไม่ ถามผู้ช่วย AI ของคุณเองได้โดยใช้หน้า <a href="/aied/ai">ใช้ฐานความรู้นี้กับผู้ช่วย AI ของคุณเอง</a> ซึ่งแสดงวิธีชี้เอเจนต์ไปยังแค็ตตาล็อกฉบับเต็มเพื่อให้ได้คำตอบที่อ้างอิงแหล่งข้อมูลและยึดกับหลักฐาน',
  empty: 'ยังไม่มี FAQ',
};

export default th;
