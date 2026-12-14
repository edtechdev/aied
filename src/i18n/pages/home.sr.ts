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

const sr: HomeStrings = {
  title: 'Почетна',
  h1: 'База знања о вештачкој интелигенцији у образовању',
  introHtml: `Добро дошли у Базу знања о вештачкој интелигенцији у образовању, бесплатан ресурс у јавном добру о <a href="/aied/concepts/ai-education/">вештачкој интелигенцији у образовању</a> за људе који је предају, изучавају, осмишљавају или њоме управљају. Она сажима и синтетише новија истраживања у образовању с отвореним приступом. Странице пише и ажурира AI агент, уз уредничко вођење програмера сајта.`,
  navHeading: 'Кретање кроз сајт',
  navHtml: `Прегледајте индекс у левој бочној траци, који је уређен по правцима, отворите <a href="/aied/concepts/">индекс појмова</a> или <a href="/aied/search">претражите</a> тему. Странице чланака сажимају један рад на његову сврху, методе и налазе; странице појмова прикупљају шта истраживања кажу о једној идеји и воде до студија које стоје иза ње. Ако желите да почнете од питања, <a href="/aied/faq">FAQ</a> покрива оно што посетиоци прво питају, попут правила предмета о AI или тога треба ли користити AI детекторе. Ако желите да почнете од алатке, <a href="/aied/resources">страница ресурса</a> наводи бесплатне алатке и збирке, с податком ко је сваку направио и колико кошта. Мапа изнад групише ову област у дванаест праваца, а <a href="/aied/concepts/ai-education/">вештачка интелигенција у образовању</a> је њен средишњи чвор.`,
  chatHeading: 'Разговор с базом знања',
  chatHtml: `Цела база знања објављује се и као датотеке читљиве за машине, па можете усмерити AI chatbot или агента на њу и добити одговоре који цитирају странице. <a href="/aied/ai">Prompt-ови су овде</a>. Нове странице иду у <a href="/aied/journal">дневник</a>, који има <a href="/aied/rss.xml">RSS извор</a>. Недељни билтен, <a href="/aied/news/">AIEd Research Weekly Update</a>, говори шта ти додаци значе за наставнике, програмере, истраживаче и администраторе. За читање без интернета преузмите <a href="/aied/aied.epub">EPUB</a> или <a href="/aied/aied.pdf">PDF</a>.`,
  startingHeading: 'Препоручене полазне тачке по публици',
  startingIntro: 'Почните од групе која одговара вашој улози.',
  groups: [
    {
      id: 'essential-concepts',
      heading: 'Кључни појмови',
      html: `<a href="/aied/concepts/ai-literacy/">AI писменост</a>, <a href="/aied/concepts/misconceptions/">заблуде о AI</a>, <a href="/aied/concepts/agentic-ai/">агентни AI</a>, <a href="/aied/concepts/cognitive-offloading/">когнитивно растерећење</a> и <a href="/aied/concepts/interpreting-and-applying-aied-research/">како тумачити и примењивати ова истраживања</a>, укључујући зашто једна студија ретко решава питање. <a href="/aied/concepts/">Пун списак</a> покрива сваки правац.`,
    },
    {
      id: 'instructors',
      heading: 'Наставници',
      html: `<a href="/aied/concepts/teacher-role/">променљива улога наставника</a>, <a href="/aied/concepts/learning-design/">дизајн учења</a>, <a href="/aied/concepts/assessment/">процена</a>, <a href="/aied/concepts/feedback/">повратна информација</a>, <a href="/aied/concepts/academic-integrity/">академска честитост</a>, <a href="/aied/concepts/framing-ai-use-for-students/">уоквиравање употребе AI</a> и <a href="/aied/concepts/reducing-ai-misuse/">смањење злоупотребе</a>. За алатке и примере везане за поједине предмете погледајте <a href="/aied/concepts/discipline-specific-aied/">AI у вашој дисциплини</a>.`,
    },
    {
      id: 'developers',
      heading: 'Програмери',
      html: `<a href="/aied/concepts/educational-technology-developers/">градња за образовање</a>, <a href="/aied/concepts/ai-technologies/">технологије у основи</a>, <a href="/aied/concepts/intelligent-tutoring/">интелигентно туторство</a>, <a href="/aied/concepts/multimodal/">мултимодални AI</a>, <a href="/aied/concepts/student-modeling/">моделовање ученика</a> и <a href="/aied/concepts/llm-training-and-fine-tuning/">обучавање и прилагођавање модела за наставу</a>.`,
    },
    {
      id: 'administrators',
      heading: 'Администратори',
      html: `<a href="/aied/concepts/administrator/">улога администратора</a>, <a href="/aied/concepts/governance/">управљање AI</a>, <a href="/aied/concepts/educational-policy-ai/">политика установе</a>, <a href="/aied/concepts/legal-issues-and-risks/">правна питања и ризици</a> и <a href="/aied/concepts/change-management/">управљање променама</a>.`,
    },
    {
      id: 'researchers',
      heading: 'Истраживачи',
      html: `<a href="/aied/concepts/research-methods-aied/">истраживачке методе у AIED</a>, <a href="/aied/concepts/theories-and-frameworks/">теорије и оквири</a>, <a href="/aied/concepts/ai-ed-evaluation/">евалуација интервенције AI у образовању</a>, <a href="/aied/concepts/educational-measurement/">мерење у образовању</a>, <a href="/aied/concepts/learning-gains/">мерење добитака у учењу</a> и <a href="/aied/concepts/limitations-in-aied-research/">трансверзалне границе ове доказне основе</a>.`,
    },
  ],
  statsHeading: 'Шта је у бази знања',
  statsIntro:
    'Свака страница је датирана, а бројеви испод одражавају оно што је објављено управо сада; датум „последњег ажурирања“ на крају списка је најновија измена.',
  conceptMap: {
    title: 'Мапа појмова вештачке интелигенције у образовању',
    desc:
      'Радијална мапа са вештачком интелигенцијом у образовању у средишту, повезаном с дванаест појмова највишег нивоа: ' +
      'моделовање, учење, правичност, повратна информација, AI писменост, процена, дисциплине, педагогија, ' +
      'етика, технологије, евалуација и истраживање.',
    navLabel: 'Појмови вештачке интелигенције у образовању',
    center: 'Вештачка интелигенција у образовању',
    nodes: {
      'student-modeling': 'Моделовање',
      'learning-theories': 'Учење',
      'equity-in-ai-education': 'Правичност',
      feedback: 'Повратна информација',
      'ai-literacy': 'AI писменост',
      assessment: 'Процена',
      'discipline-specific-aied': 'Дисциплине',
      pedagogy: 'Педагогија',
      ethics: 'Етика',
      'ai-technologies': 'Технологије',
      'ai-ed-evaluation': 'Евалуација',
      'research-methods-aied': 'Истраживање',
    },
  },
  takeawaysHtml:
    `Најбржи пут: <a href="/aied/faqs/takeaways/">главни налази из истраживања</a> — шта чинити другачије, према улози.`,
  toc: [
    { text: 'Кретање кроз сајт', slug: 'navigating-the-site', depth: 2 },
    { text: 'Разговор с базом знања', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: 'Препоручене полазне тачке по публици', slug: 'starting-points', depth: 2 },
    { text: 'Кључни појмови', slug: 'essential-concepts', depth: 3 },
    { text: 'Наставници', slug: 'instructors', depth: 3 },
    { text: 'Програмери', slug: 'developers', depth: 3 },
    { text: 'Администратори', slug: 'administrators', depth: 3 },
    { text: 'Истраживачи', slug: 'researchers', depth: 3 },
    { text: 'Шта је у бази знања', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default sr;
