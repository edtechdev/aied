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

const ha: HomeStrings = {
  title: 'Gida',
  h1: 'Rijiyar Ilimi: AI a Ilimi',
  introHtml: `Barka da zuwa Rijiyar Ilimi ta AI a Ilimi, albarkatu kyauta ta yankin jamaʼa kan <a href="/aied/concepts/ai-education/">basirar wucin gadi a fannin ilimi</a>, domin waɗanda suke koyarwa, karatu, tsarawa, ko gudanar da shi. Tana taƙaitawa tare da haɗa binciken ilimi na kwanan nan da aka buɗe damar shiga. Wakilin AI ne ke rubuta da sabunta shafukan, tare da jagorar edita daga mai haɓaka shafin.`,
  navHeading: 'Yadda ake kewayawa cikin shafin',
  navHtml: `Duba jeri a sandan gefen hagu, wanda aka tsara bisa fage, buɗe <a href="/aied/concepts/">jerin raʼayoyi</a>, ko <a href="/aied/search">bincika</a> wani batu. Shafukan muƙala suna taƙaita takarda ɗaya cikin manufarta, hanyoyinta, da sakamakonta; shafukan raʼayi suna tattara abin da bincike ya ce kan raʼayi ɗaya kuma suna danganta da nazarin da ke bayansa. Idan kana son farawa daga tambaya, <a href="/aied/faq">Tambayoyi</a> suna rufe abin da maziyarta suka fi tambayawa, kamar manufar AI ta kwas ko za a yi amfani da naʼurar gano AI. Idan kana son farawa daga kayan aiki, <a href="/aied/resources">shafin albarkatu</a> yana jera kayan aiki da tarin kyauta, tare da wanda ya ƙirƙira kowanne da kuɗin da yake yi. Taswirar da ke sama ta raba fannin zuwa fage goma sha biyu, tare da <a href="/aied/concepts/ai-education/">AI a Ilimi</a> a matsayin tsakiyar kulli.`,
  chatHeading: 'Tattauna da rijiyar ilimi',
  chatHtml: `Dukkanin rijiyar ilimi ana kuma wallafa ta a matsayin fayiloli da inji ke karantawa, don haka za ka iya nuna wa chatbot ko wakilin AI ita, ka sami amsoshi da ke ambaton shafukan. <a href="/aied/ai">Ana samun prompt ɗin a nan</a>. Sabbin shafuka suna shiga <a href="/aied/journal">jarida</a>, wadda ke da <a href="/aied/rss.xml">marmarin RSS</a>. Wata wasiƙar labarai ta mako-mako, <a href="/aied/news/">AIEd Research Weekly Update</a>, tana bayanin abin da waɗannan ƙari ke nufi ga malamai, masu haɓakawa, masu bincike, da masu gudanarwa. Don karatu ba tare da intanet ba, zazzage <a href="/aied/aied.epub">EPUB</a> ko <a href="/aied/aied.pdf">PDF</a>.`,
  startingHeading: 'Wuraren farawa da aka ba da shawara bisa masu saurare',
  startingIntro: 'Fara da ƙungiyar da ta dace da matsayinka.',
  groups: [
    {
      id: 'essential-concepts',
      heading: 'Raʼayoyi masu muhimmanci',
      html: `<a href="/aied/concepts/ai-literacy/">Ilimin AI</a>, <a href="/aied/concepts/misconceptions/">kuskuren fahimta kan AI</a>, <a href="/aied/concepts/agentic-ai/">AI mai aiki da kanta</a>, <a href="/aied/concepts/cognitive-offloading/">sauke nauyin tunani</a>, da <a href="/aied/concepts/interpreting-and-applying-aied-research/">yadda ake fassara da amfani da wannan bincike</a>, gami da dalilin da ya sa da wuya nazari ɗaya ya warware tambaya. <a href="/aied/concepts/">Cikakken jeri</a> ya rufe kowane fage.`,
    },
    {
      id: 'instructors',
      heading: 'Malamai',
      html: `<a href="/aied/concepts/teacher-role/">Canjin matsayin koyarwa</a>, <a href="/aied/concepts/learning-design/">tsara koyo</a>, <a href="/aied/concepts/assessment/">aunawa</a>, <a href="/aied/concepts/feedback/">martani</a>, <a href="/aied/concepts/academic-integrity/">amincin ilimi</a>, <a href="/aied/concepts/framing-ai-use-for-students/">yadda ake gabatar da amfanin AI</a> da <a href="/aied/concepts/reducing-ai-misuse/">rage amfani da AI ba daidai ba</a>. Don kayan aiki da misalai na fanni, duba <a href="/aied/concepts/discipline-specific-aied/">AI a fanninka</a>.`,
    },
    {
      id: 'developers',
      heading: 'Masu haɓakawa',
      html: `<a href="/aied/concepts/educational-technology-developers/">Gina don ilimi</a>, <a href="/aied/concepts/ai-technologies/">fasahohin da ke ƙasa</a>, <a href="/aied/concepts/intelligent-tutoring/">koyarwa mai hankali</a>, <a href="/aied/concepts/multimodal/">AI mai nauʼi-nauʼi</a>, <a href="/aied/concepts/student-modeling/">tsara siffar ɗalibi</a>, da <a href="/aied/concepts/llm-training-and-fine-tuning/">horar da daidaita samfurin don koyarwa</a>.`,
    },
    {
      id: 'administrators',
      heading: 'Masu gudanarwa',
      html: `<a href="/aied/concepts/administrator/">Matsayin mai gudanarwa</a>, <a href="/aied/concepts/governance/">mulkin AI</a>, <a href="/aied/concepts/educational-policy-ai/">manufar cibiya</a>, <a href="/aied/concepts/legal-issues-and-risks/">alʼamuran shariʼa da haɗari</a>, da <a href="/aied/concepts/change-management/">gudanar da canji</a>.`,
    },
    {
      id: 'researchers',
      heading: 'Masu bincike',
      html: `<a href="/aied/concepts/research-methods-aied/">Hanyoyin bincike a AIEd</a>, <a href="/aied/concepts/theories-and-frameworks/">kaʼidoji da tsare-tsare</a>, <a href="/aied/concepts/ai-ed-evaluation/">kimanta aikin AI a ilimi</a>, <a href="/aied/concepts/educational-measurement/">aunawa a ilimi</a>, <a href="/aied/concepts/learning-gains/">auna ribar koyo</a>, da <a href="/aied/concepts/limitations-in-aied-research/">iyakokin wannan tushen shaida</a>.`,
    },
  ],
  statsHeading: 'Abin da ke cikin rijiyar ilimi',
  statsIntro:
    'Kowane shafi yana da kwanan wata, kuma adadin da ke ƙasa yana nuna abin da aka wallafa a yanzu; kwanan "an sabunta ƙarshe" a ƙarshen jeri ita ce gyaran da ya fi sabo.',
  conceptMap: {
    title: 'Taswirar raʼayoyi na AI a Ilimi',
    desc:
      'Taswira mai fitowa daga tsakiya wadda AI a Ilimi ke tsakiyarta, tana haɗe da manyan raʼayoyi goma sha biyu: ' +
      'Tsara samfuri, Koyo, Adalci, Martani, Ilimin AI, Aunawa, Fannoni, Koyarwa, ' +
      'Ɗaʼaɗa, Fasaha, Kimantawa, da Bincike.',
    navLabel: 'Raʼayoyin AI a Ilimi',
    center: 'AI a Ilimi',
    nodes: {
      'student-modeling': 'Tsara samfuri',
      'learning-theories': 'Koyo',
      'equity-in-ai-education': 'Adalci',
      feedback: 'Martani',
      'ai-literacy': 'Ilimin AI',
      assessment: 'Aunawa',
      'discipline-specific-aied': 'Fannoni',
      pedagogy: 'Koyarwa',
      ethics: 'Ɗaʼaɗa',
      'ai-technologies': 'Fasaha',
      'ai-ed-evaluation': 'Kimantawa',
      'research-methods-aied': 'Bincike',
    },
  },
  takeawaysHtml:
    `Hanya mafi sauri: <a href="/aied/faqs/takeaways/">manyan darussa daga bincike</a> — abin da za a yi dabam, gwargwadon rawar da kake.`,
  toc: [
    { text: 'Yadda ake kewayawa cikin shafin', slug: 'navigating-the-site', depth: 2 },
    { text: 'Tattauna da rijiyar ilimi', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: 'Wuraren farawa da aka ba da shawara bisa masu saurare', slug: 'starting-points', depth: 2 },
    { text: 'Raʼayoyi masu muhimmanci', slug: 'essential-concepts', depth: 3 },
    { text: 'Malamai', slug: 'instructors', depth: 3 },
    { text: 'Masu haɓakawa', slug: 'developers', depth: 3 },
    { text: 'Masu gudanarwa', slug: 'administrators', depth: 3 },
    { text: 'Masu bincike', slug: 'researchers', depth: 3 },
    { text: 'Abin da ke cikin rijiyar ilimi', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default ha;
