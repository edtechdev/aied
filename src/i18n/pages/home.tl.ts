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

const tl: HomeStrings = {
  title: 'Simula',
  h1: 'Base ng Kaalaman sa AI sa Edukasyon',
  introHtml: `Maligayang pagdating sa Base ng Kaalaman sa AI sa Edukasyon, isang libre at pampublikong dominyong mapagkukunan tungkol sa <a href="/aied/concepts/ai-education/">artificial intelligence sa edukasyon</a> para sa mga taong nagtuturo, nag-aaral, nagdidisenyo, o namamahala nito. Binubuod at pinagsasama-sama nito ang mga kamakailang open-access na pananaliksik sa edukasyon. Isang AI agent ang nagsusulat at nag-a-update ng mga pahina, sa patnubay na editoryal ng developer ng site.`,
  navHeading: 'Paggalugad sa site',
  navHtml: `Galugarin ang index sa kaliwang sidebar, na inayos ayon sa strand, buksan ang <a href="/aied/concepts/">index ng mga konsepto</a>, o <a href="/aied/search">maghanap</a> ng isang paksa. Binubuod ng mga pahina ng artikulo ang isang papel sa layunin, pamamaraan, at resulta nito; tinipon ng mga pahina ng konsepto ang sinasabi ng pananaliksik tungkol sa isang ideya at iniuugnay ang mga pag-aaral na pinagbabatayan nito. Para magsimula sa isang tanong, tinatalakay ng <a href="/aied/faq">FAQ</a> ang unang itinatanong ng mga bisita, tulad ng patakaran sa AI sa kurso o kung dapat bang gumamit ng AI detector. Para magsimula sa isang tool, inililista ng <a href="/aied/resources">pahina ng mga mapagkukunan</a> ang mga libreng tool at koleksyon, kasama ang gumawa ng bawat isa at ang halaga nito. Pinagsasama-sama ng mapa sa itaas ang larangan sa labindalawang strand, na ang <a href="/aied/concepts/ai-education/">AI sa Edukasyon</a> ang sentral na node.`,
  chatHeading: 'Makipag-chat sa base ng kaalaman',
  chatHtml: `Nailathala rin ang buong base ng kaalaman bilang mga file na nababasa ng makina, kaya maaari mong ituro dito ang isang AI chatbot o agent at makakuha ng mga sagot na sumasangguni sa mga pahina. <a href="/aied/ai">Narito ang mga prompt</a>. Ang mga bagong pahina ay napupunta sa <a href="/aied/journal">talaan</a>, na may <a href="/aied/rss.xml">RSS feed</a>. Isang lingguhang newsletter, ang <a href="/aied/news/">AIEd Research Weekly Update</a>, ang nagpapaliwanag kung ano ang ibig sabihin ng mga dagdag na iyon para sa mga guro, developer, mananaliksik, at administrador. Para magbasa offline, i-download ang <a href="/aied/aied.epub">EPUB</a> o ang <a href="/aied/aied.pdf">PDF</a>.`,
  startingHeading: 'Mga inirerekomendang simulang punto ayon sa mambabasa',
  startingIntro: 'Magsimula sa grupong tugma sa iyong papel.',
  groups: [
    {
      id: 'essential-concepts',
      heading: 'Mga mahalagang konsepto',
      html: `<a href="/aied/concepts/ai-literacy/">AI literacy</a>, <a href="/aied/concepts/misconceptions/">mga maling kuru-kuro tungkol sa AI</a>, <a href="/aied/concepts/agentic-ai/">agentic AI</a>, <a href="/aied/concepts/cognitive-offloading/">cognitive offloading</a>, at <a href="/aied/concepts/interpreting-and-applying-aied-research/">paano bigyang-kahulugan at gamitin ang pananaliksik na ito</a>, kasama ang dahilan kung bakit bihirang sagutin ng isang pag-aaral lamang ang isang tanong. Saklaw ng <a href="/aied/concepts/">buong listahan</a> ang bawat strand.`,
    },
    {
      id: 'instructors',
      heading: 'Mga guro',
      html: `<a href="/aied/concepts/teacher-role/">Ang nagbabagong papel ng guro</a>, <a href="/aied/concepts/learning-design/">disenyo ng pagkatuto</a>, <a href="/aied/concepts/assessment/">pagtatasa</a>, <a href="/aied/concepts/feedback/">feedback</a>, <a href="/aied/concepts/academic-integrity/">integridad akademiko</a>, <a href="/aied/concepts/framing-ai-use-for-students/">pagbibigay-kahulugan sa paggamit ng AI</a> at <a href="/aied/concepts/reducing-ai-misuse/">pagbabawas ng maling paggamit</a>. Para sa mga tool at halimbawang tukoy sa asignatura, tingnan ang <a href="/aied/concepts/discipline-specific-aied/">AI sa sarili mong disiplina</a>.`,
    },
    {
      id: 'developers',
      heading: 'Mga developer',
      html: `<a href="/aied/concepts/educational-technology-developers/">Pagbuo para sa edukasyon</a>, <a href="/aied/concepts/ai-technologies/">ang mga teknolohiyang nasa ilalim</a>, <a href="/aied/concepts/intelligent-tutoring/">intelligent tutoring</a>, <a href="/aied/concepts/multimodal/">multimodal AI</a>, <a href="/aied/concepts/student-modeling/">learner modeling</a>, at <a href="/aied/concepts/llm-training-and-fine-tuning/">pagsasanay at pag-angkop ng modelo para sa pagtuturo</a>.`,
    },
    {
      id: 'administrators',
      heading: 'Mga administrador',
      html: `<a href="/aied/concepts/administrator/">Ang papel ng administrador</a>, <a href="/aied/concepts/governance/">governance ng AI</a>, <a href="/aied/concepts/educational-policy-ai/">patakaran ng institusyon</a>, <a href="/aied/concepts/legal-issues-and-risks/">mga isyung legal at panganib</a>, at <a href="/aied/concepts/change-management/">pamamahala ng pagbabago</a>.`,
    },
    {
      id: 'researchers',
      heading: 'Mga mananaliksik',
      html: `<a href="/aied/concepts/research-methods-aied/">Mga pamamaraan ng pananaliksik sa AIED</a>, <a href="/aied/concepts/theories-and-frameworks/">mga teorya at balangkas</a>, <a href="/aied/concepts/ai-ed-evaluation/">pagsusuri ng isang interbensyong AI sa edukasyon</a>, <a href="/aied/concepts/educational-measurement/">pagsukat sa edukasyon</a>, <a href="/aied/concepts/learning-gains/">pagsukat ng pag-unlad sa pagkatuto</a>, at ang <a href="/aied/concepts/limitations-in-aied-research/">mga pangkalahatang limitasyon ng ebidensyang ito</a>.`,
    },
  ],
  statsHeading: 'Ano ang laman ng base ng kaalaman',
  statsIntro:
    'May petsa ang bawat pahina, at ang mga bilang sa ibaba ay sumasalamin sa kasalukuyang nailathala; ang petsang "huling na-update" sa dulo ng listahan ang pinakabagong pagbabago.',
  conceptMap: {
    title: 'Mapa ng mga konsepto ng AI sa Edukasyon',
    desc:
      'Isang radial na mapa na may AI sa Edukasyon sa gitna, na konektado sa labindalawang pangunahing konsepto: ' +
      'Pagmomodelo, Pagkatuto, Katarungan, Feedback, AI Literacy, Pagtatasa, mga Disiplina, Pedagohiya, ' +
      'Etika, mga Teknolohiya, Pagsusuri, at Pananaliksik.',
    navLabel: 'Mga konsepto ng AI sa Edukasyon',
    center: 'AI sa Edukasyon',
    nodes: {
      'student-modeling': 'Pagmomodelo',
      'learning-theories': 'Pagkatuto',
      'equity-in-ai-education': 'Katarungan',
      feedback: 'Feedback',
      'ai-literacy': 'AI Literacy',
      assessment: 'Pagtatasa',
      'discipline-specific-aied': 'Mga Disiplina',
      pedagogy: 'Pedagohiya',
      ethics: 'Etika',
      'ai-technologies': 'Mga Teknolohiya',
      'ai-ed-evaluation': 'Pagsusuri',
      'research-methods-aied': 'Pananaliksik',
    },
  },
  takeawaysHtml:
    `Ang pinakamabilis na daan: <a href="/aied/faqs/takeaways/">ang mga pangunahing aral mula sa pananaliksik</a> — ano ang dapat gawin nang iba, ayon sa papel.`,
  toc: [
    { text: 'Paggalugad sa site', slug: 'navigating-the-site', depth: 2 },
    { text: 'Makipag-chat sa base ng kaalaman', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: 'Mga inirerekomendang simulang punto ayon sa mambabasa', slug: 'starting-points', depth: 2 },
    { text: 'Mga mahalagang konsepto', slug: 'essential-concepts', depth: 3 },
    { text: 'Mga guro', slug: 'instructors', depth: 3 },
    { text: 'Mga developer', slug: 'developers', depth: 3 },
    { text: 'Mga administrador', slug: 'administrators', depth: 3 },
    { text: 'Mga mananaliksik', slug: 'researchers', depth: 3 },
    { text: 'Ano ang laman ng base ng kaalaman', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default tl;
