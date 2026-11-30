/**
 * Search page copy, per locale. The filter-bar labels are translated; the facet
 * values that come from the content (disciplines, levels, concept slugs) are
 * content, not chrome, so they stay as authored on the (English) page they
 * describe — the convention for untranslated content.
 */
export interface SearchStrings {
  title: string;
  h1: string;
  intro: string;
  corpusIntro: string;
  placeholder: string;
  filterLabels: {
    page_type: string;
    discipline: string;
    level: string;
    audience: string;
    research_method: string;
    page_kind: string;
  };
}

const th: SearchStrings = {
  title: 'ค้นหา',
  h1: 'ค้นหา',
  intro: 'ค้นหาทั่วบทความและแนวคิด ใช้ตัวกรองเพื่อจำกัดผลลัพธ์',
  corpusIntro:
    'ทุกอย่างในฐานความรู้ค้นหาได้ รวมถึง FAQ และหน้าเครื่องมือและแหล่งข้อมูลที่ใช้ได้ฟรี ขณะนี้มี:',
  placeholder: 'ค้นหาบทความ แนวคิด และ FAQ...',
  filterLabels: {
    page_type: 'ประเภท',
    discipline: 'สาขาวิชา',
    level: 'ระดับ',
    audience: 'กลุ่มเป้าหมาย',
    research_method: 'รูปแบบการศึกษา',
    page_kind: 'ประเภทหน้า',
  },
};

export default th;
