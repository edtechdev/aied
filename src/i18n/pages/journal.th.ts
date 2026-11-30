/**
 * Copy for the journal page (`/aied/journal`): a reverse-chronological index of
 * everything added to the knowledge base. The entries come from the content
 * collections; the counts, labels and RSS line are here.
 */
export interface JournalStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /**
   * Intro sentence. `{articles}`, `{concepts}`, `{faqs}` and `{resources}` are
   * replaced with the current counts and `{rss}` with the feed link, so a
   * translation can put them in its own word order.
   */
  introTemplate: string;
  /** Text of the link to the RSS feed. */
  rssLabel: string;
  /** Word after a count of 1, e.g. "1 page". */
  pageSingular: string;
  /** Word after any other count, e.g. "12 pages". */
  pagePlural: string;
}

const th: JournalStrings = {
  title: 'บันทึกกิจกรรม',
  h1: 'บันทึกกิจกรรม',
  introTemplate:
    'ดัชนีเรียงย้อนหลังของทุกสิ่งในฐานความรู้ ได้แก่ บทความ {articles} รายการ แนวคิด {concepts} รายการ FAQ {faqs} รายการ และแหล่งข้อมูล {resources} รายการ การเพิ่มเติมเดียวกันนี้สรุปเป็นรายสัปดาห์ใน <a href="/aied/news/">AIEd Research Weekly Update</a> {rss}',
  rssLabel: 'สมัครรับฟีด RSS สำหรับการเพิ่มเติมล่าสุด',
  pageSingular: 'หน้า',
  pagePlural: 'หน้า',
};

export default th;
