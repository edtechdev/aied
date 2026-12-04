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

const ha: NewsStrings = {
  title: 'AIEd Research Weekly Update',
  description:
    'Wasiƙar labarai ta mako-mako ta Rijiyar Ilimi ta AI a Ilimi: abin da sabon bincike ke nufi ga malamai, masu haɓakawa, masu bincike, da masu gudanarwa.',
  introHtml:
    'Taƙaitaccen bayani na mako-mako daga <a href="/aied/">Rijiyar Ilimi ta AI a Ilimi</a>, kan abin da sabon binciken da aka wallafa a cikin makon ke nufi ga malamai, masu haɓakawa, masu bincike, da masu gudanarwa. Kowace fitowa tana danganta takardar da ke bayan kowane iƙirari, kuma aikin cikin gida a ƙasa yana bin diddigin abin da ya canza a yanar gizon kanta.',
  feedsHtml:
    'Marmari biyu na RSS ne ke ɗaukar ta. <a href="/aied/news/rss.xml">Marmarin wasiƙar labarai</a> yana riƙe da fitowa kawai, shigarwa ɗaya a mako. <a href="/aied/rss.xml">Marmarin rijiyar ilimi</a> yana riƙe da kowane sabon taƙaitaccen muƙala yayin da ake ƙara shi, wanda shi ne abin da ake ɗebo fitowar daga gare shi, a yawaita sosai.',
  emailHtml:
    'Don samun kowace fitowa ta imel, liƙa marmarin wasiƙar labarai cikin <a href="https://blogtrottr.com/">Blogtrottr</a>, sabis na ɓangare na uku mai kyauta da ke aika marmari zuwa akwatin saƙonka a kan jadawalin da ka zaɓa. Saƙonninsa suna ɗauke da talla.',
  linkedinHtml:
    'Za ka kuma iya biye da ita a <a href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7519570283561852928">LinkedIn</a>, inda kowace fitowa ke fita a matsayin wasiƙar labarai ta LinkedIn a cikin labarinka.',
  empty: 'Ba a wallafa wata fitowa ba tukuna.',
  allIssues: 'Duk fitoci',
  otherIssuesAria: 'Wasu fitoci',
  issueLabel: 'Fitowa {issue}',
};

export default ha;
