/**
 * Copy for the newsletter archive (`/aied/news`) and the chrome of one issue.
 *
 * The issues themselves are English-only: they live in content/en/newsletters, carry
 * no translations, and their markdown is the whole body. What a translated reader
 * gets here is the surrounding copy, so a Spanish visitor can see what the
 * newsletter is, when issues appeared, and how to get back to the list.
 */
export interface NewsStrings {
  /** <title> and the page heading. The newsletter's name, printed verbatim. */
  title: string;
  /** Meta description. */
  description: string;
  /** What the newsletter is and who it is for. May contain inline HTML. */
  introHtml: string;
  /** The two feeds, and how they differ. May contain inline HTML. */
  feedsHtml: string;
  /** How to get the newsletter by email, through a feed-to-email service. */
  emailHtml: string;
  /** How to follow the newsletter on LinkedIn. May contain inline HTML. */
  linkedinHtml: string;
  /** Shown when no issue is published. */
  empty: string;
  /** Back-link on an issue page. */
  allIssues: string;
  /** Accessible name of the previous/next issue navigation. */
  otherIssuesAria: string;
  /** Previous/next issue links. `{issue}` is the issue number. */
  issueLabel: string;
}

const th: NewsStrings = {
  title: 'AIEd Research Weekly Update',
  description:
    'จดหมายข่าวรายสัปดาห์ของฐานความรู้เรื่อง AI ในการศึกษา: งานวิจัยใหม่มีความหมายอย่างไรต่อผู้สอน นักพัฒนา นักวิจัย และผู้บริหาร',
  introHtml:
    'สรุปรายสัปดาห์จาก<a href="/aied/">ฐานความรู้เรื่อง AI ในการศึกษา</a> ว่างานวิจัยใหม่ที่เผยแพร่ในสัปดาห์นั้นมีความหมายอย่างไรต่อผู้สอน นักพัฒนา นักวิจัย และผู้บริหาร ทุกฉบับลิงก์บทความเบื้องหลังทุกข้อกล่าวอ้าง และส่วนงานภายในท้ายฉบับติดตามสิ่งที่เปลี่ยนแปลงบนเว็บไซต์เอง',
  feedsHtml:
    'มีฟีด RSS สองฟีดที่นำส่งเนื้อหานี้ <a href="/aied/news/rss.xml">ฟีดจดหมายข่าว</a>มีเฉพาะฉบับต่าง ๆ สัปดาห์ละหนึ่งรายการ ส่วน<a href="/aied/rss.xml">ฟีดฐานความรู้</a>มีบทสรุปบทความใหม่ทุกชิ้นเมื่อถูกเพิ่ม ซึ่งเป็นเนื้อหาเดียวกันกับที่ฉบับต่าง ๆ ดึงมาใช้ แต่มีอัตราสูงกว่ามาก',
  emailHtml:
    'หากต้องการรับแต่ละฉบับทางอีเมล ให้วางฟีดจดหมายข่าวลงใน <a href="https://blogtrottr.com/">Blogtrottr</a> บริการบุคคลที่สามที่ใช้ฟรี ซึ่งส่งฟีดไปยังกล่องจดหมายของคุณตามกำหนดเวลาที่คุณเลือก ข้อความจากบริการนี้มีโฆษณา',
  linkedinHtml:
    'คุณยังติดตามได้ทาง <a href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7519570283561852928">LinkedIn</a> ซึ่งแต่ละฉบับเผยแพร่เป็นจดหมายข่าว LinkedIn ในฟีดของคุณ',
  empty: 'ยังไม่มีฉบับใดเผยแพร่',
  allIssues: 'ฉบับทั้งหมด',
  otherIssuesAria: 'ฉบับอื่น ๆ',
  issueLabel: 'ฉบับที่ {issue}',
};

export default th;
