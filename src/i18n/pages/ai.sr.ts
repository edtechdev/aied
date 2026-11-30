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

const PROMPT = `Ви сте истраживачки асистент за вештачку интелигенцију у образовању. Користите Базу знања о вештачкој интелигенцији у образовању (https://edtechdev.github.io/aied/) као свој примарни извор.

1. Прво усмерите, па читајте. Индекс FAQ на https://edtechdev.github.io/aied/faq/ повезује питања са страницама које на њих одговарају, укључујући питања „шта истраживања показују“. Цео каталог на https://edtechdev.github.io/aied/llms.txt има {llmsSize}, датотека појмова и FAQ на https://edtechdev.github.io/aied/llms-concepts.txt има {llmsConceptsSize}, а цео текст на https://edtechdev.github.io/aied/llms-full.txt има {llmsFullSize}, па их претражујте или преузимајте делове уместо да их учитавате целе, и не дозволите да вас неуспешно преузимање целе датотеке заустави.

2. Сваку тврдњу утемељите на страници и цитирајте је насловом странице и њеном URL адресом. Када страница даје цитат и DOI изворног рада, додајте их; неке странице цитирају само arXiv ID или URL издавача, па дајте оно што страница даје и никада не измишљајте DOI, URL, аутора, број или налаз.

3. Синтетишите преко више страница уместо да се ослањате на једну. Странице појмова дају преглед и воде до чланака који стоје иза њих, па пратите те везе. Прочитајте три до пет најрелевантнијих страница, престаните када почну да понављају исте студије и реците шта нисте прочитали. Ако база знања покрива тему само у суседном пољу, реците то и одговорите аналогијом.

4. Ускладите одговор са снагом доказа. Контролисани или рандомизовани експерименти који мере самостални учинак су најјачи, затим метаанализе прилагођене пристрасности објављивања, затим прегледи, затим пилот пројекти, анализе политика и мишљења; једна мала студија није консензус. Ознаке, публика, ниво и оцене поузданости налазе се у Markdown извору сваке странице на https://raw.githubusercontent.com/edtechdev/aied/main/&lt;section&gt;/&lt;slug&gt;.md, а не на приказаној страници, па ако не можете да их проверите, процените на основу тога како чланак описује студију и реците да сте то урадили.

5. Одговорите на нивоу који питање тражи и завршите препоруком најрелевантнијих страница и FAQ.

Дајте предност термину „генеративни AI“ над „LLM“. База знања се редовно ажурира, а страница дневника на https://edtechdev.github.io/aied/journal/ наводи најновије додатке.

Пример: „Шта истраживања кажу о AI повратној информацији за писање студената?“ Проверите индекс FAQ, прочитајте најрелевантније странице о писању и повратној информацији, као и студије које цитирају, а затим одговорите са цитатима и везама.`;

const sr: AiStrings = {
  title: 'Користите ову базу знања са сопственим AI асистентом',
  description: 'Prompt за копирање и лепљење, за коришћење базе знања о вештачкој интелигенцији у образовању са сопственим chatbot-ом или агентом.',
  h1: 'Користите ову базу знања са сопственим AI асистентом',
  introHtml: `Усмерите било који AI chatbot или агента на ову базу знања и он ће одговарати на основу ових страница, а не из сопственог памћења. Копирајте prompt испод, налепите га у свог асистента као прву поруку, а затим поставите питање. Добар одговор именује странице на којима се заснива и повезује их, па изворе можете сами проверити.`,
  intro2Html: `Ништа не треба инсталирати. Ако бисте радије прескочили prompt, <a href="#ready-made-assistants">готови асистенти</a> већ познају овај материјал.`,
  promptHeading: 'Prompt који треба копирати',
  promptIntro: 'Налепите га прво, пре питања. Ради са сваким chatbot-ом или агентом који може да чита веб-страницу или прими налепљени документ. Prompt је дужи од онога што се види у пољу; дугме копира цео текст.',
  copyButton: '📋 Копирај prompt у оставу',
  copyHint: 'Затим га налепите у асистента и поставите питање.',
  copyOk: '✅ Копирано!',
  copyFail: '❌ Копирање није успело',
  promptAriaLabel: 'Prompt за копирање',
  promptText: PROMPT,
  howHeading: 'Како га користити',
  howSteps: [
    '<strong>Копирајте prompt</strong> дугметом изнад.',
    '<strong>Налепите га у свог асистента</strong> као прву поруку. Обично ће одговорити да је разумео.',
    '<strong>Поставите питање</strong> обичним језиком, на пример „шта истраживања кажу о AI повратној информацији у великим групама?“ или „треба ли да користимо AI детекторе?“',
    '<strong>Проверите везе.</strong> Добар одговор именује странице које је користио. Ако добијете самоуверене тврдње без имена страница, одговорите „са које странице је то?“ и затражите да покуша поново.',
  ],
  howNoteHtml: `Ово најбоље функционише у асистентима који могу да прегледају веб, јер их prompt упућује на странице које треба да прочитају. Ако ваш не може да отвори везе, приложите и текст базе знања: <a href="/aied/llms-full.txt">преузмите датотеку целог текста</a> једном, отпремите је или налепите у разговор и користите prompt уз њу. То је једна текстуална датотека од {llmsFullSize}. Многи chat производи одбијају датотеку те величине, па постоји и <a href="/aied/llms-concepts.txt">llms-concepts.txt</a>, свака страница појма и FAQ у целини, на {llmsConceptsSize}. Прво посегните за њом: појмови су синтезе онога што истраживања показују, FAQ су питања на која те синтезе одговарају, а свака страница појма повезује радове који стоје иза ње.`,
  techSummary: 'Техничке напомене за алатке којима треба URL, а не prompt',
  techItems: [
    '<a href="/aied/llms.txt">llms.txt</a>: каталог свих страница, један ред по страници, за алатке које индексирају сајт пре читања',
    '<a href="/aied/llms-full.txt">llms-full.txt</a>: цео текст базе знања у једној датотеци, {llmsFullSize}',
    '<a href="/aied/llms-concepts.txt">llms-concepts.txt</a>: цео текст страница појмова и FAQ, {llmsConceptsSize}, за алатке и разговоре који одбијају већу датотеку',
    '<a href="/aied/sitemap-index.xml">Мапа сајта</a>: свака адреса странице',
    '<a href="/aied/rss.xml">RSS извор</a>: нове и ажуриране странице',
  ],
  assistantsHeading: 'Готови асистенти',
  assistantsIntro: 'Ако не желите ништа да подешавате, користите једног од ових готових асистената:',
  assistants: [
    '<strong>AI in Education Advisor</strong>, <a href="https://gemini.google.com/gem/1oRhk2pouJb-RpTE36aAMaIRfJrBdMR95?usp=sharing" target="_blank" rel="noopener">Gemini Gem</a> који одговара на основу ове базе знања. Његова <a href="https://docs.google.com/document/d/1_6JIp40v9k42ifmANsmLHtKE5Xxgvl1uGHVUYe0gnc0/edit?usp=drivesdk" target="_blank" rel="noopener">прилагођена упутства</a> су јавна, а направљен је од статичне копије базе знања, па може заостајати за најновијим страницама.',
    '<strong>NotebookLM notebook</strong>: <a href="https://notebooklm.google.com/notebook/7de87d06-8998-4f0a-81f5-c2523fc635d0?utm_source=nlmm_share" target="_blank" rel="noopener">Google NotebookLM notebook</a> направљен на истом материјалу, са аутоматски генерисаним извештајима, инфографикама, подкастом, слајдовима и <a href="https://youtu.be/mUJOSigOOkQ?is=veEKHgQsreaqLC4d" target="_blank" rel="noopener">видеом</a>.',
  ],
  corpusHeading: 'Шта је у бази знања',
  corpusHtml1: `Више од хиљаду сажетака истраживања покрива туторство и AI туторе, процену и повратну информацију, академску честитост, AI писменост, развој наставника и наставног особља, правичност и приступачност, приватност, политике и управљање, те теме из науке о учењу као што су когнитивно растерећење и мотивација ученика. Сваки сажетак завршава се пуним цитатом и везом до изворног рада, па ваш асистент може да пренесе референцу.`,
  corpusHtml2: `Три врсте страница одговарају на различита питања: <a href="/aied/concepts/">странице појмова</a> сажимају шта истраживања кажу о једној идеји и повезују студије које стоје иза ње, странице чланака покривају један рад по један, а FAQ одговарају на практична питања наставника и администратора. Тражите страницу појма када желите преглед, а чланке иза ње када желите доказе.`,
  answeredHeading: 'Питања на која већ постоји одговор',
  answeredIntro: 'Многа питања која људи прво упуте AI већ су овде ручно одговорена, са приложеним истраживањем:',
  answeredLinks: [
    { href: '/aied/faqs/course-ai-policy/', label: 'Како да напишем правила предмета о AI и саопштим их студентима?' },
    { href: '/aied/faqs/reduce-ai-cheating/', label: 'Како да смањим варање уз помоћ AI на свом предмету?' },
    { href: '/aied/faqs/should-we-use-ai-detectors/', label: 'Треба ли да користимо AI детекторе?' },
    { href: '/aied/faqs/redesign-assessment-ai-era/', label: 'Како треба преобликовати процену за AI еру?' },
    { href: '/aied/faqs/reducing-over-reliance/', label: 'Како да спречим претерано ослањање студената на AI?' },
    { href: '/aied/faqs/institutional-ai-policy/', label: 'Како да напишемо и применимо институционалну политику о AI?' },
  ],
  answeredOutroHtml: `<a href="/aied/faq/">Пун списак FAQ</a> вреди погледати пре него што питате, а prompt говори вашем асистенту да прво провери тај списак.`,
  offlineHeading: 'Читајте базу знања без интернета',
  offlineHtml: `Базу знања можете преузети и као <a href="/aied/aied.epub">EPUB</a> или <a href="/aied/aied.pdf">PDF</a> за читач е-књига, телефон, таблет или рачунар. Ова офлајн издања садрже странице појмова и FAQ, а не сажетке чланака.`,
  toc: [
    { text: 'Prompt који треба копирати', slug: 'the-prompt', depth: 2 },
    { text: 'Како га користити', slug: 'how-to-use-it', depth: 2 },
    { text: 'Готови асистенти', slug: 'ready-made-assistants', depth: 2 },
    { text: 'Шта је у бази знања', slug: 'what-is-in-the-knowledge-base', depth: 2 },
    { text: 'Питања на која већ постоји одговор', slug: 'already-answered', depth: 2 },
    { text: 'Читајте базу знања без интернета', slug: 'read-offline', depth: 2 },
  ],
};

export default sr;
