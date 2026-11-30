/**
 * Copy for the newsletter archive (`/aied/news`) and the chrome of one issue.
 *
 * The issues themselves are English-only: they live in content/en/newsletters, carry
 * no translations, and their markdown is the whole body. What a translated reader
 * gets here is the surrounding copy, so a Spanish visitor can see what the
 * newsletter is, when issues appeared, and how to get back to the list.
 */
export interface NewsStrings {
  /** <title> and the page heading. The newsletter's name, printed verbatim. */
  title: string;
  /** Meta description. */
  description: string;
  /** What the newsletter is and who it is for. May contain inline HTML. */
  introHtml: string;
  /** The two feeds, and how they differ. May contain inline HTML. */
  feedsHtml: string;
  /** How to get the newsletter by email, through a feed-to-email service. */
  emailHtml: string;
  /** How to follow the newsletter on LinkedIn. May contain inline HTML. */
  linkedinHtml: string;
  /** Shown when no issue is published. */
  empty: string;
  /** Back-link on an issue page. */
  allIssues: string;
  /** Accessible name of the previous/next issue navigation. */
  otherIssuesAria: string;
  /** Previous/next issue links. `{issue}` is the issue number. */
  issueLabel: string;
}

const sr: NewsStrings = {
  title: 'AIEd Research Weekly Update',
  description:
    'Недељни билтен базе знања о вештачкој интелигенцији у образовању: шта нова истраживања значе за наставнике, програмере, истраживаче и администраторе.',
  introHtml:
    'Недељни кратки преглед из <a href="/aied/">базе знања о вештачкој интелигенцији у образовању</a> о томе шта нова истраживања објављена те недеље значе за наставнике, програмере, истраживаче и администраторе. Свако издање повезује рад који стоји иза сваке тврдње, а одељак о интерном раду на крају прати шта се променило на самом сајту.',
  feedsHtml:
    'Преносе га два RSS извора. <a href="/aied/news/rss.xml">Извор билтена</a> садржи само издања, један запис недељно. <a href="/aied/rss.xml">Извор базе знања</a> садржи сваки нови сажетак чланка чим се дода, а то је исти материјал из којег се узимају издања, само много чешће.',
  emailHtml:
    'Да бисте свако издање добијали имејлом, убаците извор билтена у <a href="https://blogtrottr.com/">Blogtrottr</a>, бесплатну услугу треће стране која шаље извор у ваше сандуче по распореду који сами изаберете. Њене поруке садрже огласе.',
  linkedinHtml:
    'Можете га пратити и на <a href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7519570283561852928">LinkedIn-у</a>, где свако издање излази као LinkedIn билтен у вашем приказу.',
  empty: 'Још није објављено ниједно издање.',
  allIssues: 'Сва издања',
  otherIssuesAria: 'Друга издања',
  issueLabel: 'Издање {issue}',
};

export default sr;
