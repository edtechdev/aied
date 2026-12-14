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

const de: HomeStrings = {
  title: 'Startseite',
  h1: 'Wissensbasis zu KI in der Bildung',
  introHtml: `Willkommen in der Wissensbasis zu KI in der Bildung, einer freien, gemeinfreien Ressource über <a href="/aied/concepts/ai-education/">künstliche Intelligenz in der Bildung</a> für alle, die sie lehren, studieren, gestalten oder verwalten. Sie fasst aktuelle bildungswissenschaftliche Open-Access-Forschung zusammen und synthetisiert sie. Ein KI-Agent schreibt und aktualisiert die Seiten mit redaktioneller Begleitung durch den Entwickler der Website.`,
  navHeading: 'Orientierung auf der Website',
  navHtml: `Blättern Sie in der linken Seitenleiste durch den Index, der nach Strängen gegliedert ist, öffnen Sie den <a href="/aied/concepts/">Konzeptindex</a>, oder <a href="/aied/search">suchen Sie</a> nach einem Thema. Artikelseiten verdichten eine Arbeit auf ihren Zweck, ihre Methoden und ihre Ergebnisse; Konzeptseiten bündeln, was die Forschung zu einer Idee sagt, und verlinken die dahinterstehenden Studien. Wenn Sie von einer Frage ausgehen möchten, deckt die <a href="/aied/faq">FAQ</a> ab, was Besucher zuerst fragen, etwa die KI-Richtlinie für einen Kurs oder die Frage, ob KI-Detektoren eingesetzt werden sollten. Wenn Sie von einem Werkzeug ausgehen möchten, listet die <a href="/aied/resources">Ressourcenseite</a> kostenlose Werkzeuge und Sammlungen auf, mit der Angabe, wer sie erstellt hat und was sie kosten. Die Karte oben gruppiert das Feld in zwölf Stränge, mit <a href="/aied/concepts/ai-education/">KI in der Bildung</a> als zentralem Knoten.`,
  chatHeading: 'Mit der Wissensbasis chatten',
  chatHtml: `Die gesamte Wissensbasis wird zusätzlich als maschinenlesbare Dateien veröffentlicht, sodass Sie einen KI-Chatbot oder Agenten darauf richten und Antworten erhalten, die die Seiten zitieren. <a href="/aied/ai">Die Prompts finden Sie hier</a>. Neue Seiten erscheinen im <a href="/aied/journal">Journal</a>, das einen <a href="/aied/rss.xml">RSS-Feed</a> hat. Ein wöchentlicher Newsletter, das <a href="/aied/news/">AIEd Research Weekly Update</a>, ordnet ein, was diese Ergänzungen für Lehrende, Entwickler, Forschende und die Administration bedeuten. Für das Lesen offline laden Sie die <a href="/aied/aied.epub">EPUB</a>- oder die <a href="/aied/aied.pdf">PDF</a>-Ausgabe herunter.`,
  startingHeading: 'Empfohlene Einstiegspunkte nach Zielgruppe',
  startingIntro: 'Beginnen Sie mit der Gruppe, die zu Ihrer Rolle passt.',
  groups: [
    {
      id: 'essential-concepts',
      heading: 'Zentrale Konzepte',
      html: `<a href="/aied/concepts/ai-literacy/">KI-Kompetenz</a>, <a href="/aied/concepts/misconceptions/">Missverständnisse über KI</a>, <a href="/aied/concepts/agentic-ai/">agentische KI</a>, <a href="/aied/concepts/cognitive-offloading/">kognitive Entlastung</a> und <a href="/aied/concepts/interpreting-and-applying-aied-research/">wie man diese Forschung liest und anwendet</a>, einschließlich der Frage, warum eine einzelne Studie eine Frage selten klärt. Die <a href="/aied/concepts/">vollständige Liste</a> deckt jeden Strang ab.`,
    },
    {
      id: 'instructors',
      heading: 'Lehrende',
      html: `<a href="/aied/concepts/teacher-role/">Die sich wandelnde Rolle der Lehre</a>, <a href="/aied/concepts/learning-design/">Lerndesign</a>, <a href="/aied/concepts/assessment/">Prüfen und Bewerten</a>, <a href="/aied/concepts/feedback/">Feedback</a>, <a href="/aied/concepts/academic-integrity/">akademische Integrität</a>, <a href="/aied/concepts/framing-ai-use-for-students/">die KI-Nutzung für Studierende einordnen</a> und <a href="/aied/concepts/reducing-ai-misuse/">Missbrauch reduzieren</a>. Zu fachspezifischen Werkzeugen und Beispielen siehe <a href="/aied/concepts/discipline-specific-aied/">KI in Ihrem eigenen Fach</a>.`,
    },
    {
      id: 'developers',
      heading: 'Entwicklerinnen und Entwickler',
      html: `<a href="/aied/concepts/educational-technology-developers/">Für die Bildung entwickeln</a>, <a href="/aied/concepts/ai-technologies/">die zugrunde liegenden Technologien</a>, <a href="/aied/concepts/intelligent-tutoring/">intelligentes Tutoring</a>, <a href="/aied/concepts/multimodal/">multimodale KI</a>, <a href="/aied/concepts/student-modeling/">Lernendenmodellierung</a> und <a href="/aied/concepts/llm-training-and-fine-tuning/">ein Modell für das Lehren trainieren und anpassen</a>.`,
    },
    {
      id: 'administrators',
      heading: 'Administratorinnen und Administratoren',
      html: `<a href="/aied/concepts/administrator/">Die Rolle der Administration</a>, <a href="/aied/concepts/governance/">KI-Governance</a>, <a href="/aied/concepts/educational-policy-ai/">institutionelle Richtlinien</a>, <a href="/aied/concepts/legal-issues-and-risks/">rechtliche Fragen und Risiken</a> und <a href="/aied/concepts/change-management/">Change-Management</a>.`,
    },
    {
      id: 'researchers',
      heading: 'Forschende',
      html: `<a href="/aied/concepts/research-methods-aied/">Forschungsmethoden in der AIED</a>, <a href="/aied/concepts/theories-and-frameworks/">Theorien und Rahmenwerke</a>, <a href="/aied/concepts/ai-ed-evaluation/">die Bewertung einer KI-Intervention in der Bildung</a>, <a href="/aied/concepts/educational-measurement/">Bildungsmessung</a>, <a href="/aied/concepts/learning-gains/">die Messung von Lernzuwächsen</a> und die <a href="/aied/concepts/limitations-in-aied-research/">übergreifenden Grenzen dieser Evidenzbasis</a>.`,
    },
  ],
  statsHeading: 'Was in der Wissensbasis enthalten ist',
  statsIntro:
    'Jede Seite ist datiert, und die Zahlen unten spiegeln wider, was gerade veröffentlicht ist; das Datum „zuletzt aktualisiert“ am Ende der Liste ist die jüngste Bearbeitung.',
  conceptMap: {
    title: 'Konzeptkarte zu KI in der Bildung',
    desc:
      'Eine radiale Karte mit KI in der Bildung im Zentrum, verbunden mit zwölf übergeordneten ' +
      'Konzepten: Modellierung, Lernen, Gerechtigkeit, Feedback, KI-Kompetenz, Assessment, ' +
      'Fächer, Pädagogik, Ethik, Technologien, Evaluation und Forschung.',
    navLabel: 'Konzepte zu KI in der Bildung',
    center: 'KI in der Bildung',
    nodes: {
      'student-modeling': 'Modellierung',
      'learning-theories': 'Lernen',
      'equity-in-ai-education': 'Gerechtigkeit',
      feedback: 'Feedback',
      'ai-literacy': 'KI-Kompetenz',
      assessment: 'Assessment',
      'discipline-specific-aied': 'Fächer',
      pedagogy: 'Pädagogik',
      ethics: 'Ethik',
      'ai-technologies': 'Technologien',
      'ai-ed-evaluation': 'Evaluation',
      'research-methods-aied': 'Forschung',
    },
  },
  takeawaysHtml:
    `Der schnellste Einstieg: <a href="/aied/faqs/takeaways/">die wichtigsten Erkenntnisse aus der Forschung</a> — was Sie je nach Rolle anders machen sollten.`,
  toc: [
    { text: 'Orientierung auf der Website', slug: 'navigating-the-site', depth: 2 },
    { text: 'Mit der Wissensbasis chatten', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: 'Empfohlene Einstiegspunkte nach Zielgruppe', slug: 'starting-points', depth: 2 },
    { text: 'Zentrale Konzepte', slug: 'essential-concepts', depth: 3 },
    { text: 'Lehrende', slug: 'instructors', depth: 3 },
    { text: 'Entwicklerinnen und Entwickler', slug: 'developers', depth: 3 },
    { text: 'Administratorinnen und Administratoren', slug: 'administrators', depth: 3 },
    { text: 'Forschende', slug: 'researchers', depth: 3 },
    { text: 'Was in der Wissensbasis enthalten ist', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default de;