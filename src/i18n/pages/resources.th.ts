/**
 * Copy for the resources index page (`/aied/resources`). The list itself is built
 * from the `resources` collection, which stays in English until those pages are
 * translated; the labels here are what a reader sees above it.
 */
export interface ResourcesStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraphs, in order. May contain inline HTML. */
  introHtml: string[];
  /** Shown when the collection is empty. */
  empty: string;
  /** Group heading per `resource_type` slug. */
  groupLabels: Record<string, string>;
  /** Labels for the searchable, sortable resource list. */
  listUi: {
    search: string;
    all: string;
    cost: string;
    free: string;
    freeAccount: string;
    freemium: string;
    openness: string;
    open: string;
    notOpen: string;
    openSource: string;
    openLicensed: string;
    sort: string;
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const th: ResourcesStrings = {
  title: 'แหล่งข้อมูล',
  h1: 'เครื่องมือและแหล่งข้อมูลที่ใช้ได้ฟรี',
  introHtml: [
    'ชุดเครื่องมือ คอลเลกชัน เครื่องมือวัด และรูปแบบไฟล์ที่คัดสรรแล้วสำหรับ AI ในการศึกษา ซึ่งใช้ได้ฟรี: สิ่งที่ใช้ได้ตั้งแต่วันนี้ ไม่ใช่งานวิจัยที่ต้องอ่านก่อน ส่วนใหญ่จัดทำโดยนักการศึกษา นักออกแบบการเรียนรู้ บรรณารักษ์ และนักวิจัย และหลายชิ้นสร้างขึ้นด้วยความช่วยเหลือของ AI โดยผู้ที่ไม่ใช่นักพัฒนาอาชีพ',
    'ไม่ใช่ทุกอย่างที่นี่จะโต้ตอบได้ นอกจากเครื่องมือบนเบราว์เซอร์และติวเตอร์ AI แล้ว ยังมีคลัง prompt สำเร็จรูป คอลเลกชันกิจกรรมในชั้นเรียน เอกสารสรุปและเอกสารนโยบาย เครื่องมือวัดผลการเรียนรู้ และรูปแบบไฟล์เปิด แต่ละรายการลิงก์ไปยังหน้าเกี่ยวกับเครื่องมือนั้น: ใครเป็นผู้จัดทำ เป็นสิ่งประเภทใด ซอร์สโค้ดเปิดเผยหรือไม่ มีค่าใช้จ่ายเท่าใด และตรวจสอบลิงก์ครั้งล่าสุดเมื่อใด',
    'ทุกรายการลิงก์ไปยังเว็บไซต์ภายนอกที่ฐานความรู้นี้ไม่ได้ควบคุม และมีการตรวจสอบลิงก์เป็นระยะ แต่ละหน้าแสดงวันที่ที่ยืนยันลิงก์ครั้งล่าสุด หากเครื่องมือถูกย้าย ปิดให้บริการ หรือหายไปและควรอยู่ที่นี่ โปรด <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">เปิด issue</a> ในรีโพซิทอรี',
  ],
  empty: 'ยังไม่มีแหล่งข้อมูล',
  groupLabels: {
    application: 'แอปพลิเคชัน',
    'ai tutor': 'ติวเตอร์ AI',
    'custom app builder': 'เครื่องมือสร้างแอปและสื่อการเรียนรู้ด้วย AI (รองรับ RAG)',
    'agent skill': 'ทักษะของเอเจนต์',
    'developer tool': 'เครื่องมือสำหรับนักพัฒนาและเซิร์ฟเวอร์',
    'prompt or gem library': 'คลัง prompt',
    'collection of tools': 'คอลเลกชันเครื่องมือ',
    'app gallery': 'แกลเลอรีแอปสำหรับห้องเรียน',
    'collection of activities': 'คอลเลกชันกิจกรรม',
    'assessment instrument': 'เครื่องมือประเมินและข้อเสนอแนะ',
    'open format or specification': 'รูปแบบและข้อกำหนดแบบเปิด',
    'research collection': 'การวิจัยและหลักฐาน',
    'ebook or guide': 'อีบุ๊กและคู่มือ',
    'case study collection': 'คอลเลกชันกรณีศึกษา',
    'dataset or benchmark': 'ชุดข้อมูลและเกณฑ์มาตรฐาน',
  },
  listUi: {
    search: 'ค้นหาแหล่งข้อมูล',
    all: 'ทั้งหมด',
    cost: 'ค่าใช้จ่าย',
    free: 'ฟรี',
    freeAccount: 'ฟรีเมื่อมีบัญชี',
    freemium: 'Freemium',
    openness: 'ความเปิดเผย',
    open: 'โอเพนซอร์สหรือสัญญาอนุญาตแบบเปิด',
    notOpen: 'ไม่เปิด',
    openSource: 'โอเพนซอร์ส',
    openLicensed: 'สัญญาอนุญาตแบบเปิด',

    sort: 'เรียงตาม',
    sortName: 'ชื่อ (A–Z)',
    sortUpdated: 'อัปเดตล่าสุด',
    showing: 'แสดง {shown} จาก {total}',
    noResults: 'ไม่พบแหล่งข้อมูล',
    clear: 'ล้างตัวกรอง',
  },
};

export default th;
