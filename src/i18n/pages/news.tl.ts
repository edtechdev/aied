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

const tl: NewsStrings = {
  title: 'AIEd Research Weekly Update',
  description:
    'Ang lingguhang newsletter ng Base ng Kaalaman sa AI sa Edukasyon: kung ano ang ibig sabihin ng bagong pananaliksik para sa mga guro, developer, mananaliksik, at administrador.',
  introHtml:
    'Isang lingguhang buod mula sa <a href="/aied/">Base ng Kaalaman sa AI sa Edukasyon</a>, tungkol sa ibig sabihin ng bagong pananaliksik na nailathala sa linggo para sa mga guro, developer, mananaliksik, at administrador. Nag-uugnay ang bawat isyu sa papel na pinagbabatayan ng bawat pahayag, at sinusubaybayan ng panloob na gawain sa dulo ang mga pagbabago sa site mismo.',
  feedsHtml:
    'Dalawang RSS feed ang nagdadala nito. Ang <a href="/aied/news/rss.xml">feed ng newsletter</a> ay naglalaman lamang ng mga isyu, isang entry kada linggo. Ang <a href="/aied/rss.xml">feed ng base ng kaalaman</a> ay naglalaman ng bawat bagong buod ng artikulo sa sandaling maidagdag, ang parehong materyal na pinagmumulan ng mga isyu, sa mas mataas na dalas.',
  emailHtml:
    'Para matanggap ang bawat isyu sa email, i-paste ang feed ng newsletter sa <a href="https://blogtrottr.com/">Blogtrottr</a>, isang libreng third-party na serbisyo na nagpapadala ng feed sa iyong inbox ayon sa iskedyul na pipiliin mo. May advertising ang mga mensahe nito.',
  linkedinHtml:
    'Maaari mo rin itong sundan sa <a href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7519570283561852928">LinkedIn</a>, kung saan lumalabas ang bawat isyu bilang LinkedIn newsletter sa iyong feed.',
  empty: 'Wala pang nailathalang isyu.',
  allIssues: 'Lahat ng isyu',
  otherIssuesAria: 'Iba pang isyu',
  issueLabel: 'Isyu {issue}',
};

export default tl;
