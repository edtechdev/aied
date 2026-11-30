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

const PROMPT = `Ikaw ay isang research assistant sa AI sa edukasyon. Gamitin ang Base ng Kaalaman sa AI sa Edukasyon (https://edtechdev.github.io/aied/) bilang iyong pangunahing pinagmumulan.

1. Humanap muna ng tamang pahina bago magbasa. Ang index ng FAQ sa https://edtechdev.github.io/aied/faq/ ay nag-uugnay ng mga tanong sa mga pahinang sumasagot sa mga ito, kasama ang mga tanong na "ano ang sinasabi ng pananaliksik". Ang buong catalog sa https://edtechdev.github.io/aied/llms.txt ay {llmsSize}, ang file ng mga konsepto at FAQ sa https://edtechdev.github.io/aied/llms-concepts.txt ay {llmsConceptsSize}, at ang kumpletong teksto sa https://edtechdev.github.io/aied/llms-full.txt ay {llmsFullSize}, kaya hanapin ang mga ito o kunin ang mga bahagi sa halip na i-load nang buo, at huwag hayaang pigilan ka ng bigong pagkuha ng buong file.

2. Ibatay ang bawat pahayag sa isang pahina at sipiin ito gamit ang pamagat ng pahina na sinusundan ng URL nito. Kapag ibinigay ng pahina ang sipi at DOI ng pinagbabatayang papel, idagdag ang mga ito; may mga pahinang arXiv ID lamang o URL ng publisher ang sinisipi, kaya ibigay kung ano ang ibinigay ng pahina at huwag kailanman mag-imbento ng DOI, URL, may-akda, bilang, o natuklasan.

3. Pagsama-samahin ang mga pahina sa halip na umasa sa isa lamang. Ang mga pahina ng konsepto ay nagbibigay ng pangkalahatang-ideya at nag-uugnay sa mga artikulong pinagbabatayan nito, kaya sundan ang mga link na iyon. Magbasa ng tatlo hanggang limang pinakakaugnay na pahina, tumigil kapag nagsimula nang umulit ang parehong mga pag-aaral, at sabihin kung ano ang hindi mo nabasa. Kung ang base ng kaalaman ay sumasaklaw sa paksa sa kalapit na larangan lamang, sabihin ito at sumagot sa pamamagitan ng analohiya.

4. Itugma ang lakas ng ebidensya. Ang mga kontrolado o randomized na eksperimento na sumusukat sa pagganap na walang tulong ang pinakamalakas, sumunod ang mga meta-analysis na inayos para sa publication bias, pagkatapos ang mga review, pagkatapos ang mga pilot, policy analysis, at opinyon; ang isang maliit na pag-aaral ay hindi consensus. Ang mga tag, audience, level at confidence rating ay nasa Markdown source ng bawat pahina sa https://raw.githubusercontent.com/edtechdev/aied/main/&lt;section&gt;/&lt;slug&gt;.md, hindi sa naka-render na pahina, kaya kung hindi mo ito masuri, humatol batay sa paglalarawan ng artikulo sa pag-aaral at sabihin na iyon ang ginawa mo.

5. Sumagot sa antas na hinihingi ng tanong, at magtapos sa pagrerekomenda ng pinakakaugnay na mga pahina at FAQ.

Mas mainam na gamitin ang katagang "generative AI" kaysa "LLM". Regular na ina-update ang base ng kaalaman, at inililista ng pahina ng talaan sa https://edtechdev.github.io/aied/journal/ ang mga pinakabagong dagdag.

Halimbawa: "Ano ang sinasabi ng pananaliksik tungkol sa AI feedback para sa pagsulat ng mag-aaral?" Suriin ang index ng FAQ, basahin ang pinakakaugnay na mga pahina tungkol sa pagsulat at feedback kasama ang mga pag-aaral na sinisipi ng mga ito, pagkatapos ay sumagot nang may mga sipi at link.`;

const tl: AiStrings = {
  title: 'Gamitin ang Base ng Kaalamang Ito sa Sarili Mong AI Assistant',
  description: 'Prompt na makokopya at maididikit para gamitin ang Base ng Kaalaman sa AI sa Edukasyon sa sarili mong chatbot o agent.',
  h1: 'Gamitin ang Base ng Kaalamang Ito sa Sarili Mong AI Assistant',
  introHtml: `Ituro sa kahit anong AI chatbot o agent ang base ng kaalamang ito at sasagot ito mula sa mga pahinang ito sa halip na mula sa sarili nitong memorya. Kopyahin ang prompt sa ibaba, i-paste ito sa iyong assistant bilang unang mensahe, pagkatapos ay itanong ang iyong tanong. Pinapangalanan ng isang mahusay na sagot ang mga pahinang ginamit nito at nag-uugnay sa mga iyon, kaya masusuri mo mismo ang mga pinagmulan.`,
  intro2Html: `Wala kang kailangang i-install. Kung mas gusto mong laktawan ang prompt, alam na ng mga <a href="#ready-made-assistants">handa nang assistant</a> ang materyal na ito.`,
  promptHeading: 'Ang prompt na kokopyahin',
  promptIntro: 'I-paste muna ito bago ang iyong tanong. Gumagana ito sa kahit anong chatbot o agent na kayang bumasa ng web page o tumanggap ng naka-paste na dokumento. Mas mahaba ang prompt kaysa sa nakikita sa kahon; kinokopya ng button ang lahat ng ito.',
  copyButton: '📋 Kopyahin ang prompt sa clipboard',
  copyHint: 'Pagkatapos, i-paste ito sa iyong assistant at itanong ang iyong tanong.',
  copyOk: '✅ Nakopya!',
  copyFail: '❌ Nabigo ang pagkopya',
  promptAriaLabel: 'Prompt na kokopyahin',
  promptText: PROMPT,
  howHeading: 'Paano ito gamitin',
  howSteps: [
    '<strong>Kopyahin ang prompt</strong> gamit ang button sa itaas.',
    '<strong>I-paste ito sa iyong assistant</strong> bilang unang mensahe. Karaniwang sasagot ito na nauunawaan nito ang hiling mo.',
    '<strong>Itanong ang iyong tanong</strong> sa simpleng pananalita, halimbawa "ano ang sinasabi ng pananaliksik tungkol sa AI feedback sa malalaking klase?" o "dapat ba kaming gumamit ng AI detector?"',
    '<strong>Suriin ang mga link.</strong> Pinapangalanan ng isang mahusay na sagot ang mga pahinang ginamit nito. Kung nakakuha ka ng matitibay na pahayag na walang pangalan ng pahina, sagutin ang "saang pahina galing iyon?" at hilingin itong subukan muli.',
  ],
  howNoteHtml: `Pinakamainam itong gumagana sa mga assistant na kayang mag-browse sa web, dahil itinuturo ng prompt sa kanila ang mga pahinang babasahin. Kung hindi makabukas ng link ang sa iyo, ilakip din ang teksto ng base ng kaalaman: <a href="/aied/llms-full.txt">i-download nang isang beses ang file ng buong teksto</a>, i-upload o i-paste ito sa usapan, at gamitin ang prompt kasama nito. Isang text file ito na {llmsFullSize}. Maraming chat product ang tumatanggi sa ganoon kalaking file, kaya may <a href="/aied/llms-concepts.txt">llms-concepts.txt</a> din, ang bawat pahina ng konsepto at FAQ nang buo sa {llmsConceptsSize}. Unahin iyon: ang mga konsepto ang sintesis ng sinasabi ng pananaliksik, ang mga FAQ ang mga tanong na sinasagot ng mga sintesis na iyon, at iniuugnay ng bawat pahina ng konsepto ang mga papel na pinagbabatayan nito.`,
  techSummary: 'Mga teknikal na tala para sa mga tool na URL ang kailangan sa halip na prompt',
  techItems: [
    '<a href="/aied/llms.txt">llms.txt</a>: isang catalog ng bawat pahina, isang linya bawat isa, para sa mga tool na nag-iindex ng site bago ito basahin',
    '<a href="/aied/llms-full.txt">llms-full.txt</a>: ang kumpletong teksto ng base ng kaalaman sa isang file, {llmsFullSize}',
    '<a href="/aied/llms-concepts.txt">llms-concepts.txt</a>: buong teksto ng mga pahina ng konsepto at FAQ, {llmsConceptsSize}, para sa mga tool at chat na tumatanggi sa mas malaking file',
    '<a href="/aied/sitemap-index.xml">Sitemap</a>: lahat ng address ng pahina',
    '<a href="/aied/rss.xml">RSS feed</a>: mga bago at na-update na pahina',
  ],
  assistantsHeading: 'Mga handa nang assistant',
  assistantsIntro: 'Kung ayaw mong mag-set up ng kahit ano, gamitin ang isa sa mga handa nang assistant na ito:',
  assistants: [
    '<strong>AI in Education Advisor</strong>, isang <a href="https://gemini.google.com/gem/1oRhk2pouJb-RpTE36aAMaIRfJrBdMR95?usp=sharing" target="_blank" rel="noopener">Gemini Gem</a> na sumasagot mula sa base ng kaalamang ito. Pampubliko ang <a href="https://docs.google.com/document/d/1_6JIp40v9k42ifmANsmLHtKE5Xxgvl1uGHVUYe0gnc0/edit?usp=drivesdk" target="_blank" rel="noopener">custom instructions</a> nito, at ginawa ito mula sa isang static na kopya ng base ng kaalaman, kaya maaaring mahuli ito sa mga pinakabagong pahina.',
    '<strong>NotebookLM notebook</strong>: isang <a href="https://notebooklm.google.com/notebook/7de87d06-8998-4f0a-81f5-c2523fc635d0?utm_source=nlmm_share" target="_blank" rel="noopener">Google NotebookLM notebook</a> na ginawa mula sa parehong materyal, na may mga awtomatikong ulat, infographic, podcast, slide, at <a href="https://youtu.be/mUJOSigOOkQ?is=veEKHgQsreaqLC4d" target="_blank" rel="noopener">video</a>.',
  ],
  corpusHeading: 'Ano ang laman ng base ng kaalaman',
  corpusHtml1: `Mahigit isang libong buod ng pananaliksik ang sumasaklaw sa tutoring at mga AI tutor, pagtatasa at feedback, integridad akademiko, AI literacy, pag-unlad ng guro at ng fakulti, katarungan at accessibility, privacy, patakaran at governance, at mga paksang nasa learning science tulad ng cognitive offloading at motibasyon ng mag-aaral. Nagtatapos ang bawat buod sa kumpletong sipi at link sa orihinal na papel, kaya maipapasa ito ng iyong assistant.`,
  corpusHtml2: `Tatlong uri ng pahina ang sumasagot sa magkaibang tanong: binubuod ng <a href="/aied/concepts/">mga pahina ng konsepto</a> ang sinasabi ng pananaliksik tungkol sa isang ideya at iniuugnay ang mga pag-aaral na pinagbabatayan nito, tinatalakay ng mga pahina ng artikulo ang isang papel sa isang pagkakataon, at sinasagot ng mga FAQ ang mga praktikal na tanong ng mga guro at administrador. Humingi ng pahina ng konsepto kapag pangkalahatang-ideya ang kailangan mo, at ng mga artikulong pinagbabatayan nito kapag ebidensya ang kailangan mo.`,
  answeredHeading: 'Mga tanong na nasagot na',
  answeredIntro: 'Marami sa mga tanong na unang itinatanong sa AI ay nasagot na rito nang manu-mano, kasama ang pananaliksik:',
  answeredLinks: [
    { href: '/aied/faqs/course-ai-policy/', label: 'Paano ako magsusulat ng patakaran sa AI para sa kurso at ipapaalam ito sa mga mag-aaral?' },
    { href: '/aied/faqs/reduce-ai-cheating/', label: 'Paano ko mababawasan ang paggamit ng AI sa pangongopya sa aking kurso?' },
    { href: '/aied/faqs/should-we-use-ai-detectors/', label: 'Dapat ba kaming gumamit ng AI detector?' },
    { href: '/aied/faqs/redesign-assessment-ai-era/', label: 'Paano dapat idisenyo muli ang pagtatasa para sa panahon ng AI?' },
    { href: '/aied/faqs/reducing-over-reliance/', label: 'Paano ko maiiwasan ang labis na pag-asa ng mga mag-aaral sa AI?' },
    { href: '/aied/faqs/institutional-ai-policy/', label: 'Paano kami magsusulat at magpapatupad ng patakaran sa AI para sa institusyon?' },
  ],
  answeredOutroHtml: `Sulit na tingnan ang <a href="/aied/faq/">buong listahan ng FAQ</a> bago ka magtanong, at sinasabi ng prompt sa iyong assistant na suriin muna ang listahang iyon.`,
  offlineHeading: 'Basahin ang base ng kaalaman offline',
  offlineHtml: `Maaari mo ring i-download ang base ng kaalaman bilang <a href="/aied/aied.epub">EPUB</a> o <a href="/aied/aied.pdf">PDF</a> para sa e-reader, telepono, tablet, o computer. Ang mga offline na edisyong ito ay naglalaman ng mga pahina ng konsepto at FAQ, hindi ng mga buod ng artikulo.`,
  toc: [
    { text: 'Ang prompt na kokopyahin', slug: 'the-prompt', depth: 2 },
    { text: 'Paano ito gamitin', slug: 'how-to-use-it', depth: 2 },
    { text: 'Mga handa nang assistant', slug: 'ready-made-assistants', depth: 2 },
    { text: 'Ano ang laman ng base ng kaalaman', slug: 'what-is-in-the-knowledge-base', depth: 2 },
    { text: 'Mga tanong na nasagot na', slug: 'already-answered', depth: 2 },
    { text: 'Basahin ang base ng kaalaman offline', slug: 'read-offline', depth: 2 },
  ],
};

export default tl;
