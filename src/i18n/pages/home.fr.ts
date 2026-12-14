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

const en: HomeStrings = {
  title: "Accueil",
  h1: "Base de connaissances sur l'IA en éducation",
  introHtml: `Bienvenue dans la Base de connaissances sur l'IA en éducation, une ressource gratuite et du domaine public sur <a href="/aied/concepts/ai-education/">l'intelligence artificielle en éducation</a>, destinée aux personnes qui l'enseignent, l'étudient, la conçoivent ou l'administrent. Elle résume et synthétise des recherches récentes en éducation en libre accès. Un agent d'IA rédige et met à jour les pages, sous la direction éditoriale du développeur du site.`,
  navHeading: "Naviguer dans le site",
  navHtml: `Parcourez l'index dans la barre latérale de gauche, organisé par thématique, ouvrez l'<a href="/aied/concepts/">index des concepts</a>, ou <a href="/aied/search">effectuez une recherche</a> sur un sujet. Les pages d'articles condensent un article de recherche en son objet, ses méthodes et ses résultats ; les pages de concepts rassemblent ce que la recherche dit d'une notion et renvoient aux études qui la sous-tendent. Pour partir d'une question, l'<a href="/aied/faq">FAQ</a> couvre ce que les visiteurs demandent en premier, comme la politique d'usage de l'IA dans un cours ou l'opportunité d'utiliser des détecteurs d'IA. Pour partir d'un outil, la <a href="/aied/resources">page de ressources</a> recense des outils et des collections gratuits, en indiquant qui a créé chacun et ce qu'il coûte. La carte ci-dessus répartit le domaine en douze thématiques, avec <a href="/aied/concepts/ai-education/">L'IA en éducation</a> comme nœud central.`,
  chatHeading: "Discuter avec la base de connaissances",
  chatHtml: `L'ensemble de la base de connaissances est également publié sous forme de fichiers lisibles par machine, ce qui vous permet d'y orienter un agent conversationnel ou un assistant d'IA et d'obtenir des réponses qui citent les pages. <a href="/aied/ai">Les consignes se trouvent ici</a>. Les nouvelles pages paraissent dans le <a href="/aied/journal">journal</a>, qui dispose d'un <a href="/aied/rss.xml">flux RSS</a>. Une newsletter hebdomadaire, l'<a href="/aied/news/">AIEd Research Weekly Update</a>, explique ce que ces ajouts signifient pour les enseignants, les développeurs, les chercheurs et les administrateurs. Pour lire hors ligne, téléchargez l'<a href="/aied/aied.epub">EPUB</a> ou le <a href="/aied/aied.pdf">PDF</a>.`,
  startingHeading: "Points de départ recommandés selon le public",
  startingIntro: "Commencez par le groupe qui correspond à votre rôle.",
  groups: [
    {
      id: 'essential-concepts',
      heading: "Concepts essentiels",
      html: `<a href="/aied/concepts/ai-literacy/">La littératie en IA</a>, <a href="/aied/concepts/misconceptions/">les idées fausses sur l'IA</a>, <a href="/aied/concepts/agentic-ai/">l'IA agentique</a>, <a href="/aied/concepts/cognitive-offloading/">le délestage cognitif</a>, et <a href="/aied/concepts/interpreting-and-applying-aied-research/">comment interpréter et appliquer cette recherche</a>, y compris pourquoi une seule étude tranche rarement une question. La <a href="/aied/concepts/">liste complète</a> couvre toutes les thématiques.`,
    },
    {
      id: 'instructors',
      heading: "Enseignants",
      html: `<a href="/aied/concepts/teacher-role/">L'évolution du rôle d'enseignant</a>, <a href="/aied/concepts/learning-design/">la conception pédagogique</a>, <a href="/aied/concepts/assessment/">l'évaluation</a>, <a href="/aied/concepts/feedback/">la rétroaction</a>, <a href="/aied/concepts/academic-integrity/">l'intégrité académique</a>, <a href="/aied/concepts/framing-ai-use-for-students/">comment encadrer l'usage de l'IA</a> et <a href="/aied/concepts/reducing-ai-misuse/">comment réduire les usages abusifs</a>. Pour les outils et les exemples propres à votre discipline, voir <a href="/aied/concepts/discipline-specific-aied/">l'IA dans votre discipline</a>.`,
    },
    {
      id: 'developers',
      heading: "Développeurs",
      html: `<a href="/aied/concepts/educational-technology-developers/">Concevoir pour l'éducation</a>, <a href="/aied/concepts/ai-technologies/">les technologies sous-jacentes</a>, <a href="/aied/concepts/intelligent-tutoring/">le tutorat intelligent</a>, <a href="/aied/concepts/multimodal/">l'IA multimodale</a>, <a href="/aied/concepts/student-modeling/">la modélisation de l'apprenant</a>, et <a href="/aied/concepts/llm-training-and-fine-tuning/">l'entraînement et l'adaptation d'un modèle à l'enseignement</a>.`,
    },
    {
      id: 'administrators',
      heading: "Administrateurs",
      html: `<a href="/aied/concepts/administrator/">Le rôle de l'administrateur</a>, <a href="/aied/concepts/governance/">la gouvernance de l'IA</a>, <a href="/aied/concepts/educational-policy-ai/">les politiques institutionnelles</a>, <a href="/aied/concepts/legal-issues-and-risks/">les questions juridiques et les risques</a>, et <a href="/aied/concepts/change-management/">la conduite du changement</a>.`,
    },
    {
      id: 'researchers',
      heading: "Chercheurs",
      html: `<a href="/aied/concepts/research-methods-aied/">Les méthodes de recherche en IAED</a>, <a href="/aied/concepts/theories-and-frameworks/">les théories et les cadres d'analyse</a>, <a href="/aied/concepts/ai-ed-evaluation/">l'évaluation d'une intervention d'IA en éducation</a>, <a href="/aied/concepts/educational-measurement/">la mesure en éducation</a>, <a href="/aied/concepts/learning-gains/">la mesure des gains d'apprentissage</a>, et les <a href="/aied/concepts/limitations-in-aied-research/">limites transversales de ce corpus de données probantes</a>.`,
    },
  ],
  statsHeading: "Ce que contient la base de connaissances",
  statsIntro:
    "Chaque page est datée, et les chiffres ci-dessous reflètent ce qui est publié en ce moment ; la date de dernière mise à jour, en fin de liste, correspond à la modification la plus récente.",
  conceptMap: {
    title: "Carte conceptuelle de l'IA en éducation",
    desc:
      "Une carte radiale avec l'IA en éducation au centre, reliée à douze concepts de premier niveau : " +
      "Modélisation, Apprentissage, Équité, Rétroaction, Littératie en IA, Évaluation, Disciplines, " +
      "Pédagogie, Éthique, Technologies, Évaluation IAED et Recherche.",
    navLabel: "Concepts de l'IA en éducation",
    center: "L'IA en éducation",
    nodes: {
      'student-modeling': 'Modélisation',
      'learning-theories': 'Apprentissage',
      'equity-in-ai-education': 'Équité',
      feedback: 'Rétroaction',
      'ai-literacy': 'Littératie en IA',
      assessment: 'Évaluation',
      'discipline-specific-aied': 'Disciplines',
      pedagogy: 'Pédagogie',
      ethics: 'Éthique',
      'ai-technologies': 'Technologies',
      'ai-ed-evaluation': 'Évaluation IAED',
      'research-methods-aied': 'Recherche',
    },
  },
  takeawaysHtml:
    `Le plus direct : <a href="/aied/faqs/takeaways/">les principaux enseignements de la recherche</a> — ce qu'il faut faire autrement, selon votre rôle.`,
  toc: [
    { text: "Naviguer dans le site", slug: 'navigating-the-site', depth: 2 },
    { text: "Discuter avec la base de connaissances", slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: "Points de départ recommandés selon le public", slug: 'starting-points', depth: 2 },
    { text: "Concepts essentiels", slug: 'essential-concepts', depth: 3 },
    { text: "Enseignants", slug: 'instructors', depth: 3 },
    { text: "Développeurs", slug: 'developers', depth: 3 },
    { text: "Administrateurs", slug: 'administrators', depth: 3 },
    { text: "Chercheurs", slug: 'researchers', depth: 3 },
    { text: "Ce que contient la base de connaissances", slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default en;
