/**
 * Copy for the concept index page (`/aied/concepts/`). The concepts themselves
 * come from src/data/conceptIndex.ts, and the strand headings and blurbs are
 * generated from concepts.registry.yaml, so none of that list is repeated here.
 */
export interface ConceptsStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** What this page is and what a concept page holds. May contain inline HTML. */
  introHtml: string;
  /** Other ways into the knowledge base, and the offline editions. */
  browseHtml: string;
  /** Count line above the sections. `{count}` and `{strands}` are substituted. */
  countTemplate: string;
  /**
   * The one-sentence description under each section heading, keyed by the
   * section's English heading as it appears in src/data/conceptIndex.ts.
   * Sections with no blurb are omitted.
   */
  strandBlurbs: Record<string, string>;
  /** Shown when the registry yields no concepts. */
  empty: string;
}

const th: ConceptsStrings = {
  title: 'แนวคิด',
  h1: 'แนวคิด',
  introHtml:
    'หน้าแนวคิดทั้งหมดของเว็บไซต์ ในส่วนเดียวกับแถบด้านข้างซ้าย แต่ละหน้าอธิบายว่าแนวคิดหนึ่งด้าน AI และการศึกษาหมายถึงอะไร งานวิจัยค้นพบอะไรเกี่ยวกับแนวคิดนั้น และอ้างอิงงานศึกษาใด <a href="/aied/concepts/ai-education/">AI ในการศึกษา</a> เป็นแนวคิดร่มที่เชื่อมทุกอย่างเข้าด้วยกัน',
  browseHtml:
    'หน้าแนวคิดยังมีให้อ่านแบบออฟไลน์เป็น <a href="/aied/aied.epub">EPUB</a> หรือ <a href="/aied/aied.pdf">PDF</a> หากต้องการเริ่มจากคำถาม บทความ เครื่องมือ การค้นหา หรือผู้ช่วยของคุณเอง ให้ดู <a href="/aied/faq">FAQ</a>, <a href="/aied/journal">บันทึกกิจกรรม</a>, <a href="/aied/resources">แหล่งข้อมูล</a>, <a href="/aied/search">การค้นหา</a> หรือ<a href="/aied/ai">หน้า AI</a>',
  countTemplate: '{count} หน้าแนวคิด จัดกลุ่มเป็น {strands} ส่วน',
  strandBlurbs: {
    'Foundations of AI in education':
      'ภาพรวมระดับร่มของสาขานี้เอง: AI ในการศึกษาคืออะไร พัฒนามาอย่างไร และประเด็นตัดขวาง (การรู้เท่าทันเอไอ ความร่วมมือระหว่างมนุษย์กับ AI และความเป็นผู้กระทำ) ที่หล่อหลอมทุกสายอื่น',
    'Learning and instruction':
      'AI สนับสนุนการสอนและการเรียนรู้อย่างไร ผ่านศาสตร์การสอน ทฤษฎีการเรียนรู้ และกระบวนการที่มุ่งสู่ผู้เรียนซึ่ง AI ทำงานอยู่ภายใน',
    'Technologies and techniques':
      'ชั้นเทคนิค: โมเดลและวิธีการ AI ที่ขับเคลื่อนเทคโนโลยีการศึกษา รวมถึงระบบการสร้างแบบจำลองผู้เรียนและระบบการสอนที่สร้างขึ้นบนสิ่งเหล่านั้น',
    'AI in the disciplines':
      'AI ถูกนำไปใช้อย่างไรในสาขาวิชาและระดับการศึกษาต่าง ๆ: ความครอบคลุมรายสาขาวิชาของสาขานี้',
    'Assessment and measurement':
      'AI ประเมินผู้เรียนและปรับเปลี่ยนวิธีที่เราประเมินระบบ AI กับผลกระทบของระบบเหล่านั้นอย่างไร',
    'Equity, ethics, and responsible use':
      'ความเป็นธรรม การเข้าถึง และความรับผิดชอบเป็นหัวใจของ AI ในการศึกษา',
  },
  empty: 'ยังไม่มีหน้าแนวคิด',
};

export default th;
