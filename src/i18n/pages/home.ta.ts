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

const ta: HomeStrings = {
  title: 'முகப்பு',
  h1: 'கல்வியில் செயற்கை நுண்ணறிவு அறிவுத் தளம்',
  introHtml: `கல்வியில் செயற்கை நுண்ணறிவு அறிவுத் தளத்திற்கு வரவேற்கிறோம். இது <a href="/aied/concepts/ai-education/">கல்வியில் செயற்கை நுண்ணறிவு</a> பற்றிய இலவச, பொதுவுடைமை வளம்; இதைக் கற்பிக்கும், பயிலும், வடிவமைக்கும் அல்லது நிர்வகிக்கும் மக்களுக்கானது. சமீபத்திய திறந்த அணுகல் கல்வி ஆய்வுகளை இது சுருக்கித் தொகுக்கிறது. தள உருவாக்குநரின் பதிப்புரை வழிகாட்டுதலுடன் ஒரு AI முகவர் இப்பக்கங்களை எழுதிப் புதுப்பிக்கிறது.`,
  navHeading: 'தளத்தில் வழிசெலுத்துதல்',
  navHtml: `இடது பக்கப்பட்டியில் உள்ள அட்டவணையை உலாவுங்கள்; அது பிரிவு வாரியாக வரிசைப்படுத்தப்பட்டுள்ளது. <a href="/aied/concepts/">கருத்து அட்டவணையைத் திறக்கவும்</a>, அல்லது ஒரு தலைப்பைத் <a href="/aied/search">தேடுங்கள்</a>. கட்டுரைப் பக்கங்கள் ஒரு ஆய்வுக்கட்டுரையை அதன் நோக்கம், முறைகள் மற்றும் கண்டுபிடிப்புகளாகச் சுருக்குகின்றன; கருத்துப் பக்கங்கள் ஒரு கருத்து பற்றி ஆய்வுகள் என்ன கூறுகின்றன என்பதைத் தொகுத்து, அதன் பின்னுள்ள ஆய்வுகளுடன் இணைக்கின்றன. ஒரு கேள்வியிலிருந்து தொடங்க வேண்டுமானால், <a href="/aied/faq">அடிக்கடி கேட்கப்படும் கேள்விகள்</a> பார்வையாளர்கள் முதலில் கேட்பவற்றை உள்ளடக்குகின்றன — பாடநெறி AI கொள்கை, அல்லது AI கண்டறிவிகளை இயக்க வேண்டுமா என்பது போன்றவை. ஒரு கருவியிலிருந்து தொடங்க வேண்டுமானால், <a href="/aied/resources">வளங்கள் பக்கம்</a> இலவசக் கருவிகள் மற்றும் தொகுப்புகளைப் பட்டியலிடுகிறது; ஒவ்வொன்றையும் யார் உருவாக்கினார், அதன் செலவு என்ன என்பவற்றையும் தெரிவிக்கிறது. மேலே உள்ள வரைபடம் இக்களத்தைப் பன்னிரண்டு பிரிவுகளாகத் தொகுக்கிறது; <a href="/aied/concepts/ai-education/">கல்வியில் செயற்கை நுண்ணறிவு</a> அதன் மைய முனையம்.`,
  chatHeading: 'அறிவுத் தளத்துடன் உரையாடுங்கள்',
  chatHtml: `முழு அறிவுத் தளமும் இயந்திரம் படிக்கக்கூடிய கோப்புகளாகவும் வெளியிடப்படுகிறது; எனவே ஒரு AI சாட்பாட் அல்லது முகவரை அதை நோக்கிக் காட்டி, பக்கங்களை மேற்கோள் காட்டும் விடைகளைப் பெறலாம். <a href="/aied/ai">prompt-கள் இங்கே உள்ளன</a>. புதிய பக்கங்கள் <a href="/aied/journal">இதழில்</a> பதிவாகின்றன; அதற்கு ஒரு <a href="/aied/rss.xml">RSS ஊட்டம்</a> உள்ளது. வாராந்திரச் செய்திமடலான <a href="/aied/news/">AIEd Research Weekly Update</a>, இந்தச் சேர்ப்புகள் ஆசிரியர்கள், உருவாக்குநர்கள், ஆய்வாளர்கள் மற்றும் நிர்வாகிகளுக்கு என்ன பொருள் என்பதைக் கூறுகிறது. ஆஃப்லைனில் படிக்க, <a href="/aied/aied.epub">EPUB</a> அல்லது <a href="/aied/aied.pdf">PDF</a> பதிவிறக்கவும்.`,
  startingHeading: 'பார்வையாளர் வகைப்படி பரிந்துரைக்கப்பட்ட தொடக்கப் புள்ளிகள்',
  startingIntro: 'உங்கள் பங்குக்குப் பொருந்தும் குழுவிலிருந்து தொடங்குங்கள்.',
  groups: [
    {
      id: 'essential-concepts',
      heading: 'அத்தியாவசியக் கருத்துகள்',
      html: `<a href="/aied/concepts/ai-literacy/">AI எழுத்தறிவு</a>, <a href="/aied/concepts/misconceptions/">AI பற்றிய தவறான கருத்துகள்</a>, <a href="/aied/concepts/agentic-ai/">முகவர் AI</a>, <a href="/aied/concepts/cognitive-offloading/">அறிவாற்றல் இறக்கல்</a>, மற்றும் <a href="/aied/concepts/interpreting-and-applying-aied-research/">இந்த ஆய்வுகளை எவ்வாறு புரிந்துகொண்டு பயன்படுத்துவது</a> — ஒரே ஆய்வு ஒரு கேள்வியை அரிதாகவே தீர்க்கும் என்பது உட்பட. <a href="/aied/concepts/">முழுப் பட்டியல்</a> ஒவ்வொரு பிரிவையும் உள்ளடக்குகிறது.`,
    },
    {
      id: 'instructors',
      heading: 'ஆசிரியர்கள்',
      html: `<a href="/aied/concepts/teacher-role/">மாறிவரும் கற்பித்தல் பங்கு</a>, <a href="/aied/concepts/learning-design/">கற்றல் வடிவமைப்பு</a>, <a href="/aied/concepts/assessment/">மதிப்பீடு</a>, <a href="/aied/concepts/feedback/">பின்னூட்டம்</a>, <a href="/aied/concepts/academic-integrity/">கல்வி நேர்மை</a>, <a href="/aied/concepts/framing-ai-use-for-students/">AI பயன்பாட்டின் எல்லைகளை வரையறுத்தல்</a> மற்றும் <a href="/aied/concepts/reducing-ai-misuse/">தவறான பயன்பாட்டைக் குறைத்தல்</a>. பாடசார் கருவிகள் மற்றும் எடுத்துக்காட்டுகளுக்கு <a href="/aied/concepts/discipline-specific-aied/">உங்கள் சொந்தத் துறையில் AI</a> பார்க்கவும்.`,
    },
    {
      id: 'developers',
      heading: 'உருவாக்குநர்கள்',
      html: `<a href="/aied/concepts/educational-technology-developers/">கல்விக்காக உருவாக்குதல்</a>, <a href="/aied/concepts/ai-technologies/">அடிப்படையில் உள்ள தொழில்நுட்பங்கள்</a>, <a href="/aied/concepts/intelligent-tutoring/">நுண்ணறிவுப் பயில்விப்பு</a>, <a href="/aied/concepts/multimodal/">பல்வழி AI</a>, <a href="/aied/concepts/student-modeling/">கற்பவர் மாதிரியாக்கம்</a>, மற்றும் <a href="/aied/concepts/llm-training-and-fine-tuning/">கற்பித்தலுக்காக மாதிரியைப் பயிற்றுவித்தல் மற்றும் தகைத்தல்</a>.`,
    },
    {
      id: 'administrators',
      heading: 'நிர்வாகிகள்',
      html: `<a href="/aied/concepts/administrator/">நிர்வாகிப் பங்கு</a>, <a href="/aied/concepts/governance/">AI ஆளுகை</a>, <a href="/aied/concepts/educational-policy-ai/">நிறுவனக் கொள்கை</a>, <a href="/aied/concepts/legal-issues-and-risks/">சட்டச் சிக்கல்கள் மற்றும் இடர்கள்</a>, மற்றும் <a href="/aied/concepts/change-management/">மாற்ற மேலாண்மை</a>.`,
    },
    {
      id: 'researchers',
      heading: 'ஆய்வாளர்கள்',
      html: `<a href="/aied/concepts/research-methods-aied/">AIEd-இல் ஆய்வு முறைகள்</a>, <a href="/aied/concepts/theories-and-frameworks/">கோட்பாடுகள் மற்றும் கட்டமைப்புகள்</a>, <a href="/aied/concepts/ai-ed-evaluation/">கல்வியில் AI தலையீட்டை மதிப்பிடுதல்</a>, <a href="/aied/concepts/educational-measurement/">கல்வி அளவியல்</a>, <a href="/aied/concepts/learning-gains/">கற்றல் ஈட்டங்களை அளத்தல்</a>, மற்றும் <a href="/aied/concepts/limitations-in-aied-research/">இந்தச் சான்றுத் தளத்தின் குறுக்குவெட்டு எல்லைகள்</a>.`,
    },
  ],
  statsHeading: 'அறிவுத் தளத்தில் என்ன உள்ளது',
  statsIntro:
    'ஒவ்வொரு பக்கமும் தேதியிடப்பட்டுள்ளது; கீழே உள்ள எண்ணிக்கைகள் இப்போது வெளியிடப்பட்டிருப்பதைக் காட்டுகின்றன; பட்டியலின் முடிவில் உள்ள "கடைசியாகப் புதுப்பிக்கப்பட்டது" தேதியே சமீபத்திய திருத்தம்.',
  conceptMap: {
    title: 'கல்வியில் செயற்கை நுண்ணறிவின் கருத்து வரைபடம்',
    desc:
      'மையத்தில் கல்வியில் செயற்கை நுண்ணறிவைக் கொண்ட, பன்னிரண்டு உயர்நிலைக் கருத்துகளுடன் இணைக்கப்பட்ட ஆரை வரைபடம்: ' +
      'மாதிரியாக்கம், கற்றல், சமநிலை, பின்னூட்டம், AI எழுத்தறிவு, மதிப்பீடு, துறைகள், கற்பித்தல் முறை, ' +
      'நெறிமுறைகள், தொழில்நுட்பங்கள், மதிப்பீட்டாய்வு, மற்றும் ஆய்வு.',
    navLabel: 'கல்வியில் செயற்கை நுண்ணறிவுக் கருத்துகள்',
    center: 'கல்வியில் செயற்கை நுண்ணறிவு',
    nodes: {
      'student-modeling': 'மாதிரியாக்கம்',
      'learning-theories': 'கற்றல்',
      'equity-in-ai-education': 'சமநிலை',
      feedback: 'பின்னூட்டம்',
      'ai-literacy': 'AI எழுத்தறிவு',
      assessment: 'மதிப்பீடு',
      'discipline-specific-aied': 'துறைகள்',
      pedagogy: 'கற்பித்தல் முறை',
      ethics: 'நெறிமுறைகள்',
      'ai-technologies': 'தொழில்நுட்பங்கள்',
      'ai-ed-evaluation': 'மதிப்பீட்டாய்வு',
      'research-methods-aied': 'ஆய்வு',
    },
  },
  takeawaysHtml:
    `விரைவான வழி: <a href="/aied/faqs/takeaways/">ஆய்வின் முக்கிய பாடங்கள்</a> — உங்கள் பங்கின்படி வேறு விதமாக என்ன செய்ய வேண்டும்.`,
  toc: [
    { text: 'தளத்தில் வழிசெலுத்துதல்', slug: 'navigating-the-site', depth: 2 },
    { text: 'அறிவுத் தளத்துடன் உரையாடுங்கள்', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: 'பார்வையாளர் வகைப்படி பரிந்துரைக்கப்பட்ட தொடக்கப் புள்ளிகள்', slug: 'starting-points', depth: 2 },
    { text: 'அத்தியாவசியக் கருத்துகள்', slug: 'essential-concepts', depth: 3 },
    { text: 'ஆசிரியர்கள்', slug: 'instructors', depth: 3 },
    { text: 'உருவாக்குநர்கள்', slug: 'developers', depth: 3 },
    { text: 'நிர்வாகிகள்', slug: 'administrators', depth: 3 },
    { text: 'ஆய்வாளர்கள்', slug: 'researchers', depth: 3 },
    { text: 'அறிவுத் தளத்தில் என்ன உள்ளது', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default ta;
