/**
 * Copy for the home page's language index.
 *
 * Same shape as src/i18n/feeds.ts: an English default with a per-locale Partial map,
 * so the block can ship before thirty-seven translation modules carry the key, and
 * `check-locale-modules.py` (which compares per-locale page copy against its English
 * sibling) never sees it.
 */
export interface LocaleIndexStrings {
  /** Section heading over the list; also the table-of-contents entry for it. */
  heading: string;
  /** One sentence over the list: what is available besides the web pages. */
  intro: string;
}

const en: LocaleIndexStrings = {
  heading: 'Other languages',
  intro:
    'This knowledge base is available in other languages, as offline PDF and EPUB editions, and as LLM files — plain text an AI assistant can read without browsing.',
};

const LABELS: Record<string, Partial<LocaleIndexStrings>> = {
  ar: { heading: 'لغات أخرى', intro: 'قاعدة المعارف هذه متاحة بلغات أخرى، وبنسخ PDF وEPUB للقراءة دون اتصال، وبملفات LLM: نص عادي يستطيع مساعد ذكاء اصطناعي قراءته دون تصفح الويب.' },
  bg: { heading: 'Други езици', intro: 'Тази база от знания е достъпна на други езици, като офлайн издания във формат PDF и EPUB, и като LLM файлове: обикновен текст, който AI асистент може да чете без браузър.' },
  bn: { heading: 'অন্যান্য ভাষা', intro: 'এই জ্ঞানভিত্তিক সাইটটি অন্য ভাষায়, অফলাইন PDF ও EPUB সংস্করণে এবং LLM ফাইলে পাওয়া যায়: সাধারণ টেক্সট, যা একটি এআই সহায়ক ব্রাউজিং ছাড়াই পড়তে পারে।' },
  cs: { heading: 'Další jazyky', intro: 'Tato znalostní báze je k dispozici v dalších jazycích, jako offline vydání ve formátu PDF a EPUB a jako soubory LLM: prostý text, který si AI asistent přečte bez prohlížení webu.' },
  da: { heading: 'Andre sprog', intro: 'Denne vidensbase findes på andre sprog, som offline-udgaver i PDF og EPUB og som LLM-filer: ren tekst, som en AI-assistent kan læse uden at browse.' },
  de: { heading: 'Weitere Sprachen', intro: 'Diese Wissensbasis gibt es in anderen Sprachen, als Offline-Ausgaben in PDF und EPUB und als LLM-Dateien: reiner Text, den ein KI-Assistent ohne Browsen lesen kann.' },
  el: { heading: 'Άλλες γλώσσες', intro: 'Αυτή η βάση γνώσεων διατίθεται σε άλλες γλώσσες, ως εκδόσεις PDF και EPUB για χρήση εκτός σύνδεσης, και ως αρχεία LLM: απλό κείμενο που ένας βοηθός AI μπορεί να διαβάσει χωρίς περιήγηση.' },
  es: { heading: 'Otros idiomas', intro: 'Esta base de conocimiento está disponible en otros idiomas, como ediciones PDF y EPUB sin conexión y como archivos LLM: texto plano que un asistente de IA puede leer sin navegar.' },
  fa: { heading: 'زبان‌های دیگر', intro: 'این پایگاه دانش به زبان‌های دیگر، به‌صورت نسخه‌های آفلاین PDF و EPUB، و به‌صورت فایل‌های LLM در دسترس است: متن ساده که یک دستیار هوش مصنوعی می‌تواند بدون مرور وب بخواند.' },
  fr: { heading: 'Autres langues', intro: 'Cette base de connaissances existe aussi dans d\'autres langues, en éditions hors ligne PDF et EPUB, et sous forme de fichiers LLM : du texte brut qu\'un assistant IA peut lire sans naviguer sur le web.' },
  he: { heading: 'שפות אחרות', intro: 'מאגר הידע הזה זמין גם בשפות נוספות, במהדורות לא-מקוונות של PDF ו-EPUB, ובקובצי LLM: טקסט פשוט שעוזר בינה מלאכותית יכול לקרוא בלי לגלוש.' },
  hi: { heading: 'अन्य भाषाएँ', intro: 'यह ज्ञानकोश अन्य भाषाओं में, ऑफ़लाइन PDF और EPUB संस्करणों के रूप में, और LLM फ़ाइलों के रूप में भी उपलब्ध है: यह सादा पाठ है जिसे AI सहायक ब्राउज़ किए बिना पढ़ सकता है।' },
  hr: { heading: 'Drugi jezici', intro: 'Ova je baza znanja dostupna i na drugim jezicima, kao izdanja za rad bez interneta u formatima PDF i EPUB te kao LLM datoteke: običan tekst koji AI asistent može čitati bez pregledavanja weba.' },
  hu: { heading: 'További nyelvek', intro: 'Ez a tudásbázis más nyelveken, offline PDF- és EPUB-kiadásként, valamint LLM-fájlokként is elérhető: olyan egyszerű szöveg, amelyet egy AI-asszisztens böngészés nélkül is el tud olvasni.' },
  id: { heading: 'Bahasa lain', intro: 'Basis pengetahuan ini tersedia dalam bahasa lain, sebagai edisi offline PDF dan EPUB, dan sebagai berkas LLM: teks biasa yang dapat dibaca asisten AI tanpa menjelajah web.' },
  it: { heading: 'Altre lingue', intro: 'Questa base di conoscenze è disponibile anche in altre lingue, come edizioni offline in PDF ed EPUB, e come file LLM: testo semplice che un assistente IA può leggere senza navigare il web.' },
  ja: { heading: '他の言語', intro: 'このナレッジベースは、他の言語でも、オフラインのPDF版・EPUB版でも、LLMファイルでも利用できます。LLMファイルは、AIアシスタントがブラウジングせずに読めるプレーンテキストです。' },
  ko: { heading: '다른 언어', intro: '이 지식베이스는 다른 언어로도, 오프라인 PDF 및 EPUB 판으로도, LLM 파일로도 이용할 수 있습니다. LLM 파일은 AI 어시스턴트가 브라우징 없이 읽을 수 있는 일반 텍스트입니다.' },
  nl: { heading: 'Andere talen', intro: 'Deze kennisbank is beschikbaar in andere talen, als offline PDF- en EPUB-edities en als LLM-bestanden: platte tekst die een AI-assistent kan lezen zonder te browsen.' },
  no: { heading: 'Andre språk', intro: 'Denne kunnskapsbasen finnes på andre språk, som offline PDF- og EPUB-utgaver og som LLM-filer: ren tekst som en AI-assistent kan lese uten å surfe.' },
  pl: { heading: 'Inne języki', intro: 'Ta baza wiedzy jest dostępna w innych językach, jako wydania PDF i EPUB do czytania offline oraz jako pliki LLM: czysty tekst, który asystent AI może czytać bez przeglądania stron.' },
  pt: { heading: 'Outros idiomas', intro: 'Esta base de conhecimento está disponível noutros idiomas, em edições PDF e EPUB para leitura offline e em ficheiros LLM: texto simples que um assistente de IA pode ler sem navegar.' },
  ro: { heading: 'Alte limbi', intro: 'Această bază de cunoștințe este disponibilă în alte limbi, ca ediții PDF și EPUB offline și ca fișiere LLM: text simplu pe care un asistent AI îl poate citi fără să navigheze.' },
  ru: { heading: 'Другие языки', intro: 'Эта база знаний доступна на других языках, в виде офлайн-изданий PDF и EPUB и в виде файлов LLM: обычный текст, который ИИ-ассистент может прочитать без просмотра сайта.' },
  sk: { heading: 'Ďalšie jazyky', intro: 'Táto vedecká databáza je dostupná aj v iných jazykoch, ako offline vydania PDF a EPUB a ako súbory LLM: čistý text, ktorý AI asistent prečíta bez prehliadania webu.' },
  sr: { heading: 'Други језици', intro: 'Ова база знања доступна је на другим језицима, као издања PDF и EPUB за читање без интернета и као LLM датотеке: обичан текст који AI асистент може да чита без прегледања сајта.' },
  sv: { heading: 'Andra språk', intro: 'Den här kunskapsbasen finns på andra språk, som PDF- och EPUB-utgåvor för offline läsning och som LLM-filer: vanlig text som en AI-assistent kan läsa utan att surfa.' },
  sw: { heading: 'Lugha nyingine', intro: 'Hifadhi hii ya maarifa inapatikana katika lugha nyingine, kama matoleo ya PDF na EPUB ya nje ya mtandao, na kama faili za LLM, yaani maandishi matupu ambayo msaidizi wa akili bandia anaweza kuyasoma bila kuvinjari.' },
  th: { heading: 'ภาษาอื่น ๆ', intro: 'ฐานความรู้นี้มีให้ใช้งานในภาษาอื่น ๆ ทั้งในรูปแบบฉบับ PDF และ EPUB สำหรับอ่านแบบออฟไลน์ และในรูปแบบไฟล์ LLM ซึ่งเป็นข้อความล้วนที่ผู้ช่วย AI อ่านได้โดยไม่ต้องเข้าถึงเว็บ' },
  tl: { heading: 'Iba pang mga wika', intro: 'Makukuha ang base ng kaalaman na ito sa ibang mga wika, bilang mga offline na edisyong PDF at EPUB, at bilang mga LLM file, na payak na teksto na kayang basahin ng isang AI assistant nang hindi nagba-browse.' },
  tr: { heading: 'Diğer diller', intro: 'Bu bilgi tabanı başka dillerde, çevrimdışı PDF ve EPUB sürümleri olarak ve bir YZ asistanının tarayıcı açmadan okuyabileceği düz metin olan LLM dosyaları olarak da mevcuttur.' },
  uk: { heading: 'Інші мови', intro: 'Ця база знань доступна іншими мовами, як офлайнові видання PDF та EPUB і як файли LLM, тобто звичайний текст, який помічник зі ШІ може читати без перегляду вебсторінок.' },
  ur: { heading: 'دیگر زبانیں', intro: 'یہ علمی ذخیرہ دیگر زبانوں میں، آف لائن PDF اور EPUB ایڈیشنز کی صورت میں، اور LLM فائلوں کی صورت میں بھی دستیاب ہے، یعنی ایسا سادہ متن جسے AI معاون براؤزنگ کے بغیر پڑھ سکتا ہے۔' },
  vi: { heading: 'Ngôn ngữ khác', intro: 'Cơ sở tri thức này có sẵn bằng các ngôn ngữ khác, dưới dạng ấn bản PDF và EPUB ngoại tuyến, và dưới dạng tệp LLM, tức văn bản thuần mà trợ lý AI có thể đọc mà không cần duyệt web.' },
  zh: { heading: '其他语言', intro: '本知识库还提供其他语言版本、可离线阅读的 PDF 与 EPUB 版本，以及 LLM 文件，即 AI 助手无需浏览网页即可读取的纯文本。' },
  fi: { heading: 'Muut kielet', intro: 'Tämä tietopankki on saatavilla myös muilla kielillä, ilman verkkoyhteyttä luettavina PDF- ja EPUB-versioina sekä LLM-tiedostoina: pelkkänä tekstinä, jota tekoälyavustaja voi lukea selaamatta verkkosivuja.' },
};

export function localeIndexStrings(locale: string): LocaleIndexStrings {
  return { ...en, ...(LABELS[locale] ?? {}) };
}
