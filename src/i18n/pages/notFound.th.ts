/**
 * Copy for the 404 page (`/aied/404.html`). The page is otherwise the search
 * page, so the only strings it adds are the heading and the two ways out.
 */
export interface NotFoundStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** First paragraph. May contain inline HTML and links. */
  messageHtml: string;
  /** Second paragraph, pointing at the search form below. */
  searchHtml: string;
}

const th: NotFoundStrings = {
  title: 'ไม่พบหน้า',
  h1: 'ไม่พบหน้า',
  messageHtml:
    'เราไม่พบหน้าที่คุณขอ ลิงก์ที่นำคุณมาที่นี่อาจล้าสมัย หรือหน้าดังกล่าวอาจถูกเปลี่ยนชื่อ คุณเริ่มใหม่ได้จาก<a href="/aied/">หน้าหลัก</a>',
  searchHtml:
    'หรือค้นหาทั่วฐานความรู้ด้านล่าง ทุกบทความ แนวคิด FAQ และแหล่งข้อมูลได้รับการจัดทำดัชนีไว้ และตัวกรองช่วยจำกัดการค้นหาตามสาขาวิชา ระดับ กลุ่มเป้าหมาย หรือระเบียบวิธีวิจัย',
};

export default th;
