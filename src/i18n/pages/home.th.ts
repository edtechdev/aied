/**
 * Home page copy, per locale. Each locale module exports the same keys, so the
 * page component (`src/components/pages/HomePage.astro`) renders any language with
 * no branching. HTML is allowed; internal links are authored exactly as in English
 * and are moved into the active locale by `localizeHtml` only for the routes that
 * actually have a translation.
 */
export interface HomeStrings {
  title: string;
  h1: string;
  introHtml: string;
  navHeading: string;
  navHtml: string;
  chatHeading: string;
  chatHtml: string;
  startingHeading: string;
  startingIntro: string;
  groups: Array<{ id: string; heading: string; html: string }>;
  statsHeading: string;
  statsIntro: string;
  /** One line under the starting-points heading, linking the takeaways FAQ. */
  takeawaysHtml: string;
  toc: Array<{ text: string; slug: string; depth: number }>;
  /** Home page concept map: node labels are looked up by concept slug. */
  conceptMap: {
    title: string;
    desc: string;
    navLabel: string;
    center: string;
    nodes: Record<string, string>;
  };
}

const th: HomeStrings = {
  title: 'หน้าหลัก',
  h1: 'ฐานความรู้เรื่อง AI ในการศึกษา',
  introHtml: `ยินดีต้อนรับสู่ฐานความรู้เรื่อง AI ในการศึกษา แหล่งข้อมูลเสรีที่เป็นสาธารณสมบัติ ว่าด้วย <a href="/aied/concepts/ai-education/">AI ในการศึกษา</a> สำหรับผู้ที่สอน ศึกษา ออกแบบ หรือบริหารงานด้านนี้ ฐานความรู้นี้สรุปและสังเคราะห์งานวิจัยด้านการศึกษาที่เข้าถึงได้แบบเปิดล่าสุด โดยเอเจนต์ AI เป็นผู้เขียนและปรับปรุงหน้าต่าง ๆ ภายใต้คำแนะนำเชิงบรรณาธิการจากผู้พัฒนาเว็บไซต์`,
  navHeading: 'การนำทางในเว็บไซต์',
  navHtml: `เลือกดูดัชนีในแถบด้านข้างซ้ายซึ่งจัดกลุ่มตามสายการศึกษา เปิด<a href="/aied/concepts/">ดัชนีแนวคิด</a> หรือ<a href="/aied/search">ค้นหา</a>หัวข้อที่สนใจ หน้าบทความย่อเนื้อหางานวิจัยหนึ่งชิ้นให้เหลือวัตถุประสงค์ วิธีการ และข้อค้นพบ ส่วนหน้าแนวคิดรวบรวมสิ่งที่งานวิจัยกล่าวถึงแนวคิดหนึ่งและลิงก์ไปยังงานศึกษาที่รองรับ หากต้องการเริ่มจากคำถาม <a href="/aied/faq">FAQ</a> ตอบคำถามที่ผู้เยี่ยมชมถามบ่อยที่สุด เช่น นโยบายการใช้ AI ในรายวิชา หรือควรใช้เครื่องมือตรวจจับ AI หรือไม่ หากต้องการเริ่มจากเครื่องมือ <a href="/aied/resources">หน้าแหล่งข้อมูล</a>รวบรวมเครื่องมือและคอลเลกชันที่ใช้ได้ฟรี พร้อมผู้จัดทำและค่าใช้จ่าย แผนที่ด้านบนจัดกลุ่มสาขานี้เป็นสิบสองสาย โดยมี <a href="/aied/concepts/ai-education/">AI ในการศึกษา</a> เป็นโหนดกลาง`,
  chatHeading: 'สนทนากับฐานความรู้',
  chatHtml: `ฐานความรู้ทั้งหมดเผยแพร่เป็นไฟล์ที่เครื่องอ่านได้ด้วย คุณจึงชี้แชตบอตหรือเอเจนต์ AI มาที่ฐานความรู้นี้และได้คำตอบที่อ้างอิงถึงหน้าเหล่านั้น <a href="/aied/ai">prompt อยู่ที่นี่</a> หน้าใหม่ ๆ จะถูกบันทึกไว้ใน<a href="/aied/journal">บันทึกกิจกรรม</a> ซึ่งมี<a href="/aied/rss.xml">ฟีด RSS</a> จดหมายข่าวรายสัปดาห์ <a href="/aied/news/">AIEd Research Weekly Update</a> อธิบายว่าการเพิ่มเติมเหล่านั้นมีความหมายอย่างไรต่อผู้สอน นักพัฒนา นักวิจัย และผู้บริหาร หากต้องการอ่านแบบออฟไลน์ ให้ดาวน์โหลด <a href="/aied/aied.epub">EPUB</a> หรือ <a href="/aied/aied.pdf">PDF</a>`,
  startingHeading: 'จุดเริ่มต้นที่แนะนำตามกลุ่มผู้อ่าน',
  startingIntro: 'เริ่มจากกลุ่มที่ตรงกับบทบาทของคุณ',
  groups: [
    {
      id: 'essential-concepts',
      heading: 'แนวคิดสำคัญ',
      html: `<a href="/aied/concepts/ai-literacy/">การรู้เท่าทันเอไอ</a>, <a href="/aied/concepts/misconceptions/">ความเข้าใจผิดเกี่ยวกับ AI</a>, <a href="/aied/concepts/agentic-ai/">AI แบบเอเจนต์</a>, <a href="/aied/concepts/cognitive-offloading/">การถ่ายโอนภาระทางปัญญา</a> และ<a href="/aied/concepts/interpreting-and-applying-aied-research/">วิธีตีความและนำงานวิจัยนี้ไปใช้</a> รวมถึงเหตุผลที่งานศึกษาเพียงชิ้นเดียวมักไม่เพียงพอที่จะยุติคำถามหนึ่ง <a href="/aied/concepts/">รายการทั้งหมด</a>ครอบคลุมทุกสาย`,
    },
    {
      id: 'instructors',
      heading: 'ผู้สอน',
      html: `<a href="/aied/concepts/teacher-role/">บทบาทการสอนที่เปลี่ยนไป</a>, <a href="/aied/concepts/learning-design/">การออกแบบการเรียนรู้</a>, <a href="/aied/concepts/assessment/">การประเมิน</a>, <a href="/aied/concepts/feedback/">ผลป้อนกลับ</a>, <a href="/aied/concepts/academic-integrity/">ความซื่อสัตย์ทางวิชาการ</a>, <a href="/aied/concepts/framing-ai-use-for-students/">การวางกรอบการใช้ AI</a> และ<a href="/aied/concepts/reducing-ai-misuse/">การลดการใช้ในทางที่ผิด</a> สำหรับเครื่องมือและตัวอย่างเฉพาะสาขาวิชา ดู<a href="/aied/concepts/discipline-specific-aied/">AI ในสาขาวิชาของคุณ</a>`,
    },
    {
      id: 'developers',
      heading: 'นักพัฒนา',
      html: `<a href="/aied/concepts/educational-technology-developers/">การพัฒนาเทคโนโลยีเพื่อการศึกษา</a>, <a href="/aied/concepts/ai-technologies/">เทคโนโลยีเบื้องหลัง</a>, <a href="/aied/concepts/intelligent-tutoring/">ระบบการสอนอัจฉริยะ</a>, <a href="/aied/concepts/multimodal/">AI แบบหลายรูปแบบ</a>, <a href="/aied/concepts/student-modeling/">การสร้างแบบจำลองผู้เรียน</a> และ<a href="/aied/concepts/llm-training-and-fine-tuning/">การฝึกและปรับโมเดลเพื่อการสอน</a>`,
    },
    {
      id: 'administrators',
      heading: 'ผู้บริหาร',
      html: `<a href="/aied/concepts/administrator/">บทบาทของผู้บริหาร</a>, <a href="/aied/concepts/governance/">ธรรมาภิบาล AI</a>, <a href="/aied/concepts/educational-policy-ai/">นโยบายของสถาบัน</a>, <a href="/aied/concepts/legal-issues-and-risks/">ประเด็นทางกฎหมายและความเสี่ยง</a> และ<a href="/aied/concepts/change-management/">การบริหารการเปลี่ยนแปลง</a>`,
    },
    {
      id: 'researchers',
      heading: 'นักวิจัย',
      html: `<a href="/aied/concepts/research-methods-aied/">ระเบียบวิธีวิจัยด้าน AIED</a>, <a href="/aied/concepts/theories-and-frameworks/">ทฤษฎีและกรอบแนวคิด</a>, <a href="/aied/concepts/ai-ed-evaluation/">การประเมินนวัตกรรม AI ในการศึกษา</a>, <a href="/aied/concepts/educational-measurement/">การวัดผลทางการศึกษา</a>, <a href="/aied/concepts/learning-gains/">การวัดผลการเรียนรู้ที่เพิ่มขึ้น</a> และ<a href="/aied/concepts/limitations-in-aied-research/">ข้อจำกัดร่วมของฐานหลักฐานชุดนี้</a>`,
    },
  ],
  statsHeading: 'สิ่งที่อยู่ในฐานความรู้',
  statsIntro:
    'ทุกหน้าระบุวันที่กำกับ และตัวเลขด้านล่างสะท้อนสิ่งที่เผยแพร่อยู่ในขณะนี้ ส่วนวันที่ \"ปรับปรุงล่าสุด\" ท้ายรายการคือการแก้ไขครั้งล่าสุด',
  conceptMap: {
    title: 'แผนที่แนวคิดของ AI ในการศึกษา',
    desc:
      'แผนที่แบบรัศมีที่มี AI ในการศึกษาเป็นศูนย์กลาง เชื่อมโยงกับแนวคิดระดับบนสุดสิบสองแนวคิด: ' +
      'การสร้างแบบจำลอง การเรียนรู้ ความเสมอภาค ผลป้อนกลับ การรู้เท่าทันเอไอ การประเมิน สาขาวิชา ศาสตร์การสอน ' +
      'จริยธรรม เทคโนโลยี การประเมินผล และการวิจัย',
    navLabel: 'แนวคิดเกี่ยวกับ AI ในการศึกษา',
    center: 'AI ในการศึกษา',
    nodes: {
      'student-modeling': 'การสร้างแบบจำลอง',
      'learning-theories': 'การเรียนรู้',
      'equity-in-ai-education': 'ความเสมอภาค',
      feedback: 'ผลป้อนกลับ',
      'ai-literacy': 'การรู้เท่าทันเอไอ',
      assessment: 'การประเมิน',
      'discipline-specific-aied': 'สาขาวิชา',
      pedagogy: 'ศาสตร์การสอน',
      ethics: 'จริยธรรม',
      'ai-technologies': 'เทคโนโลยี',
      'ai-ed-evaluation': 'การประเมินผล',
      'research-methods-aied': 'การวิจัย',
    },
  },
  takeawaysHtml:
    `ทางลัด: <a href="/aied/faqs/takeaways/">ข้อค้นพบสำคัญจากงานวิจัย</a> — สิ่งที่ควรทำต่างออกไปตามบทบาทของคุณ`,
  toc: [
    { text: 'การนำทางในเว็บไซต์', slug: 'navigating-the-site', depth: 2 },
    { text: 'สนทนากับฐานความรู้', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: 'จุดเริ่มต้นที่แนะนำตามกลุ่มผู้อ่าน', slug: 'starting-points', depth: 2 },
    { text: 'แนวคิดสำคัญ', slug: 'essential-concepts', depth: 3 },
    { text: 'ผู้สอน', slug: 'instructors', depth: 3 },
    { text: 'นักพัฒนา', slug: 'developers', depth: 3 },
    { text: 'ผู้บริหาร', slug: 'administrators', depth: 3 },
    { text: 'นักวิจัย', slug: 'researchers', depth: 3 },
    { text: 'สิ่งที่อยู่ในฐานความรู้', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default th;
