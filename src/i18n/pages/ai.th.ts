/**
 * "Use this knowledge base with your own AI assistant" page copy, per locale.
 * The copyable prompt is part of the content (it is the page's main deliverable),
 * so it is translated too; the URLs and file names inside it never change.
 */
export interface AiStrings {
  title: string;
  description: string;
  h1: string;
  introHtml: string;
  intro2Html: string;
  promptHeading: string;
  promptIntro: string;
  copyButton: string;
  copyHint: string;
  copyOk: string;
  copyFail: string;
  promptAriaLabel: string;
  promptText: string;
  howHeading: string;
  howSteps: string[];
  howNoteHtml: string;
  techSummary: string;
  techItems: string[];
  assistantsHeading: string;
  assistantsIntro: string;
  assistants: string[];
  corpusHeading: string;
  corpusHtml1: string;
  corpusHtml2: string;
  answeredHeading: string;
  answeredIntro: string;
  answeredLinks: Array<{ href: string; label: string }>;
  answeredOutroHtml: string;
  offlineHeading: string;
  offlineHtml: string;
  toc: Array<{ text: string; slug: string; depth: number }>;
}

const PROMPT = `คุณเป็นผู้ช่วยวิจัยด้าน AI ในการศึกษา จงใช้ฐานความรู้เรื่อง AI ในการศึกษา (https://edtechdev.github.io/aied/) เป็นแหล่งข้อมูลหลัก

1. เลือกเส้นทางก่อนอ่าน ดัชนี FAQ ที่ https://edtechdev.github.io/aied/faq/ จับคู่คำถามกับหน้าที่ตอบคำถามนั้น รวมถึงคำถามประเภท "งานวิจัยชี้ให้เห็นอะไร" แค็ตตาล็อกฉบับเต็มที่ https://edtechdev.github.io/aied/llms.txt มีขนาด {llmsSize} ไฟล์แนวคิดและ FAQ ที่ https://edtechdev.github.io/aied/llms-concepts.txt มีขนาด {llmsConceptsSize} และข้อความฉบับสมบูรณ์ที่ https://edtechdev.github.io/aied/llms-full.txt มีขนาด {llmsFullSize} ดังนั้นจงค้นหาหรือดึงข้อมูลเฉพาะส่วนแทนการโหลดทั้งหมด และอย่าให้การดึงไฟล์ทั้งหมดที่ล้มเหลวมาหยุดคุณ

2. อ้างอิงทุกข้อกล่าวอ้างจากหน้าใดหน้าหนึ่ง และอ้างเป็นชื่อหน้าตามด้วย URL ของหน้านั้น หากหน้าให้การอ้างอิงและ DOI ของบทความต้นฉบับไว้ ให้เพิ่มเข้าไปด้วย บางหน้าให้เพียงรหัส arXiv หรือ URL ของสำนักพิมพ์ ดังนั้นจงให้ตามที่หน้าให้มา และห้ามสร้าง DOI, URL, ชื่อผู้เขียน, ตัวเลข หรือข้อค้นพบขึ้นเอง

3. สังเคราะห์ข้ามหน้าต่าง ๆ แทนที่จะพึ่งหน้าเดียว หน้าแนวคิดให้ภาพรวมและลิงก์ไปยังบทความเบื้องหลัง จึงควรตามลิงก์เหล่านั้น อ่านหน้าสามถึงห้าหน้าที่เกี่ยวข้องที่สุด หยุดเมื่อเริ่มพบงานศึกษาเดิมซ้ำ และระบุว่าคุณไม่ได้อ่านสิ่งใดบ้าง หากฐานความรู้ครอบคลุมหัวข้อนั้นเพียงในสาขาที่ใกล้เคียง จงบอกเช่นนั้นและตอบโดยการเทียบเคียง

4. จับคู่ความแข็งแรงของหลักฐาน การทดลองแบบควบคุมหรือแบบสุ่มที่วัดผลการปฏิบัติงานโดยไม่มีเครื่องช่วยเป็นหลักฐานที่แข็งแรงที่สุด รองลงมาคือการวิเคราะห์อภิมานที่ปรับแก้ความลำเอียงจากการตีพิมพ์ จากนั้นคือบทปริทัศน์ งานนำร่อง การวิเคราะห์นโยบาย และความคิดเห็น งานศึกษาเล็ก ๆ เพียงชิ้นเดียวไม่ใช่ฉันทามติ แท็ก กลุ่มเป้าหมาย ระดับ และระดับความเชื่อมั่นอยู่ในไฟล์ Markdown ต้นฉบับของแต่ละหน้าที่ https://raw.githubusercontent.com/edtechdev/aied/main/&lt;section&gt;/&lt;slug&gt;.md ไม่ได้อยู่ในหน้าที่เรนเดอร์แล้ว ดังนั้นหากคุณตรวจสอบไม่ได้ จงตัดสินจากวิธีที่บทความอธิบายงานศึกษาและบอกว่าคุณทำเช่นนั้น

5. ตอบในระดับที่คำถามต้องการ และปิดท้ายด้วยการแนะนำหน้าที่และ FAQ ที่เกี่ยวข้องที่สุด

โปรดใช้คำว่า "generative AI" แทน "LLM" ฐานความรู้ได้รับการปรับปรุงอย่างสม่ำเสมอ และหน้าบันทึกกิจกรรมที่ https://edtechdev.github.io/aied/journal/ แสดงรายการเพิ่มเติมล่าสุด

ตัวอย่าง: "งานวิจัยกล่าวถึงผลป้อนกลับของ AI ต่อการเขียนของผู้เรียนอย่างไร" จงตรวจดัชนี FAQ อ่านหน้าเกี่ยวกับการเขียนและผลป้อนกลับที่เกี่ยวข้องที่สุดพร้อมงานศึกษาที่อ้างถึง แล้วตอบพร้อมการอ้างอิงและลิงก์`;

const th: AiStrings = {
  title: 'ใช้ฐานความรู้นี้กับผู้ช่วย AI ของคุณเอง',
  description: 'prompt สำหรับคัดลอกและวาง เพื่อใช้ฐานความรู้เรื่อง AI ในการศึกษากับแชตบอตหรือเอเจนต์ของคุณเอง',
  h1: 'ใช้ฐานความรู้นี้กับผู้ช่วย AI ของคุณเอง',
  introHtml: `ชี้แชตบอตหรือเอเจนต์ AI ใดก็ได้มาที่ฐานความรู้นี้ แล้วมันจะตอบจากหน้าเหล่านี้แทนที่จะตอบจากความจำของตัวเอง คัดลอก prompt ด้านล่าง วางเป็นข้อความแรกในผู้ช่วยของคุณ แล้วจึงถามคำถาม คำตอบที่ดีจะระบุหน้าที่ใช้และลิงก์ไปยังหน้าเหล่านั้น คุณจึงตรวจสอบแหล่งที่มาได้ด้วยตนเอง`,
  intro2Html: `ไม่ต้องติดตั้งอะไร หากต้องการข้าม prompt ไปเลย <a href="#ready-made-assistants">ผู้ช่วยสำเร็จรูป</a>เหล่านี้รู้เนื้อหานี้อยู่แล้ว`,
  promptHeading: 'prompt ที่จะคัดลอก',
  promptIntro: 'วางข้อความนี้เป็นอันดับแรก ก่อนคำถามของคุณ ใช้ได้กับแชตบอตหรือเอเจนต์ที่อ่านหน้าเว็บได้หรือรับเอกสารที่วางลงไปได้ prompt ยาวกว่าที่กล่องแสดง ปุ่มจะคัดลอกข้อความทั้งหมด',
  copyButton: '📋 คัดลอก prompt ไปยังคลิปบอร์ด',
  copyHint: 'จากนั้นวางลงในผู้ช่วยของคุณแล้วถามคำถาม',
  copyOk: '✅ คัดลอกแล้ว!',
  copyFail: '❌ คัดลอกไม่สำเร็จ',
  promptAriaLabel: 'prompt สำหรับคัดลอก',
  promptText: PROMPT,
  howHeading: 'วิธีใช้งาน',
  howSteps: [
    '<strong>คัดลอก prompt</strong>ด้วยปุ่มด้านบน',
    '<strong>วางลงในผู้ช่วยของคุณ</strong>เป็นข้อความแรก โดยปกติผู้ช่วยจะตอบว่ามันเข้าใจแล้ว',
    '<strong>ถามคำถามของคุณ</strong>ด้วยภาษาธรรมชาติ เช่น \"งานวิจัยกล่าวถึงผลป้อนกลับของ AI ในชั้นเรียนขนาดใหญ่อย่างไร\" หรือ \"เราควรใช้เครื่องมือตรวจจับ AI หรือไม่\"',
    '<strong>ตรวจสอบลิงก์</strong>คำตอบที่ดีจะระบุหน้าที่ใช้ หากได้ข้อกล่าวอ้างที่มั่นใจแต่ไม่มีชื่อหน้า ให้ถามกลับว่า \"ข้อความนั้นมาจากหน้าไหน\" และขอให้ลองใหม่',
  ],
  howNoteHtml: `วิธีนี้ได้ผลดีที่สุดในผู้ช่วยที่ท่องเว็บได้ เพราะ prompt ชี้ให้ผู้ช่วยไปอ่านหน้าเหล่านั้น หากผู้ช่วยของคุณเปิดลิงก์ไม่ได้ ให้แนบข้อความของฐานความรู้ไปด้วย: <a href="/aied/llms-full.txt">ดาวน์โหลดไฟล์ข้อความฉบับเต็ม</a>หนึ่งครั้ง อัปโหลดหรือวางลงในบทสนทนา แล้วใช้ prompt ควบคู่กัน ไฟล์นี้เป็นไฟล์ข้อความไฟล์เดียวขนาด {llmsFullSize} ผลิตภัณฑ์แชตหลายตัวปฏิเสธไฟล์ขนาดนั้น จึงมี <a href="/aied/llms-concepts.txt">llms-concepts.txt</a> ซึ่งเป็นหน้าแนวคิดและ FAQ ทุกหน้าแบบเต็มความยาวที่ {llmsConceptsSize} ควรเลือกไฟล์นี้ก่อน เพราะแนวคิดคือการสังเคราะห์สิ่งที่งานวิจัยแสดงไว้ FAQ คือคำถามที่การสังเคราะห์เหล่านั้นตอบ และแต่ละหน้าแนวคิดลิงก์ไปยังบทความที่รองรับ`,
  techSummary: 'บันทึกทางเทคนิคสำหรับเครื่องมือที่ต้องการ URL แทน prompt',
  techItems: [
    '<a href="/aied/llms.txt">llms.txt</a>: แค็ตตาล็อกของทุกหน้า บรรทัดละหนึ่งหน้า สำหรับเครื่องมือที่จัดทำดัชนีเว็บไซต์ก่อนอ่าน',
    '<a href="/aied/llms-full.txt">llms-full.txt</a>: ข้อความฉบับสมบูรณ์ของฐานความรู้ในไฟล์เดียว {llmsFullSize}',
    '<a href="/aied/llms-concepts.txt">llms-concepts.txt</a>: ข้อความเต็มของหน้าแนวคิดและ FAQ {llmsConceptsSize} สำหรับเครื่องมือและแชตที่ปฏิเสธไฟล์ขนาดใหญ่กว่า',
    '<a href="/aied/sitemap-index.xml">Sitemap</a>: ที่อยู่ของทุกหน้า',
    '<a href="/aied/rss.xml">ฟีด RSS</a>: หน้าใหม่และหน้าที่ปรับปรุงแล้ว',
  ],
  assistantsHeading: 'ผู้ช่วยสำเร็จรูป',
  assistantsIntro: 'หากไม่อยากตั้งค่าอะไรเอง ให้ใช้ผู้ช่วยสำเร็จรูปตัวใดตัวหนึ่งต่อไปนี้:',
  assistants: [
    '<strong>AI in Education Advisor</strong> เป็น <a href="https://gemini.google.com/gem/1oRhk2pouJb-RpTE36aAMaIRfJrBdMR95?usp=sharing" target="_blank" rel="noopener">Gemini Gem</a> ที่ตอบจากฐานความรู้นี้ <a href="https://docs.google.com/document/d/1_6JIp40v9k42ifmANsmLHtKE5Xxgvl1uGHVUYe0gnc0/edit?usp=drivesdk" target="_blank" rel="noopener">คำสั่งกำหนดเอง</a>ของมันเปิดเผยต่อสาธารณะ และสร้างจากสำเนาคงที่ของฐานความรู้ จึงอาจล้าหลังหน้าใหม่ล่าสุด',
    '<strong>สมุดโน้ต NotebookLM</strong>: <a href="https://notebooklm.google.com/notebook/7de87d06-8998-4f0a-81f5-c2523fc635d0?utm_source=nlmm_share" target="_blank" rel="noopener">สมุดโน้ต Google NotebookLM</a> ที่สร้างจากเนื้อหาเดียวกัน พร้อมรายงาน สื่อภาพ พอดแคสต์ สไลด์ที่สร้างขึ้นอัตโนมัติ และ<a href="https://youtu.be/mUJOSigOOkQ?is=veEKHgQsreaqLC4d" target="_blank" rel="noopener">วิดีโอ</a>',
  ],
  corpusHeading: 'สิ่งที่อยู่ในฐานความรู้',
  corpusHtml1: `บทสรุปงานวิจัยกว่าพันชิ้นครอบคลุมการสอนและการสอนโดย AI การประเมินและผลป้อนกลับ ความซื่อสัตย์ทางวิชาการ การรู้เท่าทันเอไอ การพัฒนาครูและคณาจารย์ ความเสมอภาคและการเข้าถึง ความเป็นส่วนตัว นโยบายและธรรมาภิบาล รวมถึงหัวข้อด้านวิทยาศาสตร์การเรียนรู้ เช่น การถ่ายโอนภาระทางปัญญาและแรงจูงใจของผู้เรียน บทสรุปทุกชิ้นปิดท้ายด้วยการอ้างอิงฉบับเต็มและลิงก์ไปยังบทความต้นฉบับ ผู้ช่วยของคุณจึงส่งต่อข้อมูลอ้างอิงนั้นได้`,
  corpusHtml2: `หน้าสามประเภทตอบคำถามที่ต่างกัน: <a href="/aied/concepts/">หน้าแนวคิด</a>สรุปสิ่งที่งานวิจัยกล่าวถึงแนวคิดหนึ่งและลิงก์ไปยังงานศึกษาที่รองรับ หน้าบทความครอบคลุมงานวิจัยทีละชิ้น และ FAQ ตอบคำถามเชิงปฏิบัติจากผู้สอนและผู้บริหาร ขอหน้าแนวคิดเมื่อต้องการภาพรวม และขอบทความเบื้องหลังเมื่อต้องการหลักฐาน`,
  answeredHeading: 'คำถามที่ได้รับคำตอบแล้ว',
  answeredIntro: 'คำถามหลายข้อที่ผู้คนมักถาม AI เป็นข้อแรกได้รับการตอบไว้ที่นี่แล้วโดยมนุษย์ พร้อมงานวิจัยประกอบ:',
  answeredLinks: [
    { href: '/aied/faqs/course-ai-policy/', label: 'ฉันจะเขียนนโยบาย AI ประจำรายวิชาและสื่อสารให้นักศึกษาทราบได้อย่างไร' },
    { href: '/aied/faqs/reduce-ai-cheating/', label: 'ฉันจะลดการทุจริตด้วย AI ในรายวิชาของฉันได้อย่างไร' },
    { href: '/aied/faqs/should-we-use-ai-detectors/', label: 'เราควรใช้เครื่องมือตรวจจับ AI หรือไม่' },
    { href: '/aied/faqs/redesign-assessment-ai-era/', label: 'ควรออกแบบการประเมินใหม่สำหรับยุค AI อย่างไร' },
    { href: '/aied/faqs/reducing-over-reliance/', label: 'ฉันจะป้องกันไม่ให้นักศึกษาพึ่งพา AI มากเกินไปได้อย่างไร' },
    { href: '/aied/faqs/institutional-ai-policy/', label: 'เราจะเขียนและดำเนินการนโยบาย AI ระดับสถาบันอย่างไร' },
  ],
  answeredOutroHtml: `ควรดู<a href="/aied/faq/">รายการ FAQ ทั้งหมด</a>ก่อนถาม และ prompt สั่งให้ผู้ช่วยของคุณตรวจสอบรายการนั้นก่อน`,
  offlineHeading: 'อ่านฐานความรู้แบบออฟไลน์',
  offlineHtml: `คุณยังดาวน์โหลดฐานความรู้เป็น <a href="/aied/aied.epub">EPUB</a> หรือ <a href="/aied/aied.pdf">PDF</a> สำหรับเครื่องอ่านหนังสือ โทรศัพท์ แท็บเล็ต หรือคอมพิวเตอร์ได้ ฉบับออฟไลน์เหล่านี้มีหน้าแนวคิดและ FAQ แต่ไม่มีบทสรุปบทความ`,
  toc: [
    { text: 'prompt ที่จะคัดลอก', slug: 'the-prompt', depth: 2 },
    { text: 'วิธีใช้งาน', slug: 'how-to-use-it', depth: 2 },
    { text: 'ผู้ช่วยสำเร็จรูป', slug: 'ready-made-assistants', depth: 2 },
    { text: 'สิ่งที่อยู่ในฐานความรู้', slug: 'what-is-in-the-knowledge-base', depth: 2 },
    { text: 'คำถามที่ได้รับคำตอบแล้ว', slug: 'already-answered', depth: 2 },
    { text: 'อ่านฐานความรู้แบบออฟไลน์', slug: 'read-offline', depth: 2 },
  ],
};

export default th;
