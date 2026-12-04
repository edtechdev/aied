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

const PROMPT = `Kai mataimakin bincike ne kan AI a ilimi. Yi amfani da Rijiyar Ilimi ta AI a Ilimi (https://edtechdev.github.io/aied/) a matsayin babbar madogararka.

1. Zaɓi hanya kafin karatu. Jerin Tambayoyi a https://edtechdev.github.io/aied/faq/ yana danganta tambayoyi da shafukan da ke amsa su, gami da tambayoyin "me bincike ya nuna". Cikakken katalo a https://edtechdev.github.io/aied/llms.txt shi ne {llmsSize}, fayil ɗin raʼayoyi-da-tambayoyi a https://edtechdev.github.io/aied/llms-concepts.txt shi ne {llmsConceptsSize}, kuma cikakken rubutu a https://edtechdev.github.io/aied/llms-full.txt shi ne {llmsFullSize}, don haka bincika su ko ɗebo sassa maimakon loda su gaba ɗaya, kuma kada ka bar gazawar loda dukan fayil ta hana ka.

2. Ka kafa kowane iƙirari a kan wani shafi, ka ambace shi da taken shafin sannan hanyar haɗinsa. Idan shafin ya ba da ambaton takardar asali da DOI, ƙara su; wasu shafuka suna ambaton ID na arXiv ko hanyar haɗin mai wallafa kawai, don haka ba da abin da shafin ya bayar kuma kada ka ƙirƙira DOI, hanyar haɗi, marubuci, lamba, ko sakamako.

3. Haɗa bayanai daga shafuka da yawa maimakon dogaro da ɗaya. Shafukan raʼayi suna ba da bayanin gaba ɗaya kuma suna danganta da muƙalolin da ke bayansu, don haka bi waɗannan hanyoyin haɗi. Karanta shafuka uku zuwa biyar mafi dacewa, tsaya idan sun fara maimaita nazari ɗaya, kuma faɗi abin da ba ka karanta ba. Idan rijiyar ilimi ta rufe batun a wani fanni makwabci kawai, faɗi haka ka amsa ta kwatance.

4. Ka daidaita da ƙarfin shaidar. Gwaje-gwajen da aka sarrafa ko na kwatsam waɗanda ke auna aiki ba tare da taimako ba su ne mafi ƙarfi, sannan nazarin haɗe-haɗe da aka daidaita don son zuciyar wallafa, sannan bita, sannan gwajin farko, nazarin manufofi, da raʼayi; ƙaramin nazari ɗaya ba shi ne yarjejeniya ba. Alamomi, masu saurare, mataki da ƙimar tabbaci suna cikin tushen Markdown na kowane shafi a https://raw.githubusercontent.com/edtechdev/aied/main/&lt;section&gt;/&lt;slug&gt;.md, ba cikin shafin da aka nuna ba, don haka idan ba za ka iya duba su ba, yi hukunci daga yadda muƙalar ta bayyana nazarin kuma faɗi cewa haka ka yi.

5. Amsa a matakin da tambayar ta nema, kuma kammala da ba da shawarar shafuka da tambayoyin da suka fi dacewa.

Ka fifita kalmar "generative AI" fiye da "LLM". Ana sabunta rijiyar ilimi akai-akai, kuma shafin jarida a https://edtechdev.github.io/aied/journal/ yana jera sabbin ƙari.

Misali: "Me bincike ya ce kan martanin AI ga rubutun ɗalibi?" Duba jerin Tambayoyi, karanta shafukan rubutu da martani mafi dacewa tare da nazarin da suka ambata, sannan amsa da ambato da hanyoyin haɗi.`;

const ha: AiStrings = {
  title: 'Yi Amfani da Wannan Rijiyar Ilimi da Naka Mataimakin AI',
  description: 'Prompt ɗin kwafi-da-manna don amfani da Rijiyar Ilimi ta AI a Ilimi da naka chatbot ko wakili.',
  h1: 'Yi Amfani da Wannan Rijiyar Ilimi da Naka Mataimakin AI',
  introHtml: `Nuna wa kowane chatbot ko wakilin AI wannan rijiyar ilimi kuma zai amsa daga waɗannan shafuka maimakon daga ƙwaƙwalwarsa. Kwafi prompt ɗin da ke ƙasa, liƙa shi cikin mataimakinka a matsayin saƙonka na farko, sannan yi tambayarka. Amsa mai kyau tana ambaton shafukan da ta ɗebo bayanai kuma tana ba da hanyoyin haɗi zuwa gare su, don ka iya duba madogarorin da kanka.`,
  intro2Html: `Babu abin da za a shigarwa. Idan ka fi so ka tsallake prompt ɗin, <a href="#ready-made-assistants">mataimakan da aka shirya</a> sun riga sun san wannan kayan.`,
  promptHeading: 'Prompt ɗin da za a kwafa',
  promptIntro: 'Liƙa wannan da farko, kafin tambayarka. Yana aiki da kowane chatbot ko wakili da zai iya karanta shafin yanar gizo ko karɓar takardar da aka liƙa. Prompt ɗin ya fi tsayin da akwatin ke nunawa; maɓallin yana kwafin dukansa.',
  copyButton: '📋 Kwafi prompt ɗin zuwa allon kwafi',
  copyHint: 'Sannan liƙa shi cikin mataimakinka ka yi tambayarka.',
  copyOk: '✅ An kwafa!',
  copyFail: '❌ Kwafin ya kasa',
  promptAriaLabel: 'Prompt ɗin da za a kwafa',
  promptText: PROMPT,
  howHeading: 'Yadda ake amfani da shi',
  howSteps: [
    '<strong>Kwafi prompt ɗin</strong> da maɓallin da ke sama.',
    '<strong>Liƙa shi cikin mataimakinka</strong> a matsayin saƙo na farko. Yawanci zai amsa cewa ya fahimta.',
    '<strong>Yi tambayarka</strong> cikin harshe mai sauƙi, misali "me bincike ya ce kan martanin AI a manyan azuzuwan?" ko "ya kamata mu yi amfani da naʼurar gano AI?"',
    '<strong>Duba hanyoyin haɗi.</strong> Amsa mai kyau tana ambaton shafukan da ta yi amfani da su. Idan ka sami iƙirari mai ƙarfi ba tare da sunayen shafuka ba, amsa "daga wane shafi ne hakan ya fito?" ka nemi ya sake ƙoƙari.',
  ],
  howNoteHtml: `Wannan yana aiki mafi kyau a mataimakan da za su iya buɗe yanar gizo, tunda prompt ɗin yana nuna musu shafukan da za su karanta. Idan naka ba zai iya buɗe hanyoyin haɗi ba, haɗa da rubutun rijiyar ilimi: <a href="/aied/llms-full.txt">zazzage fayil ɗin cikakken rubutu</a> sau ɗaya, loda ko liƙa shi cikin tattaunawar, ka yi amfani da prompt ɗin tare da shi. Rubutu ne na fayil ɗaya mai girman {llmsFullSize}. Yawancin kayan tattaunawa suna ƙin fayil mai wannan girman, don haka akwai kuma <a href="/aied/llms-concepts.txt">llms-concepts.txt</a>, duk shafukan raʼayi da tambayoyi gaba ɗaya a {llmsConceptsSize}. Fara da wancan: raʼayoyi su ne taƙaitaccen abin da bincike ya nuna, tambayoyi su ne tambayoyin da waɗannan taƙaitattun ke amsawa, kuma kowane shafin raʼayi yana danganta takardun da ke bayansa.`,
  techSummary: 'Bayanan fasaha ga kayan aikin da ke son URL maimakon prompt',
  techItems: [
    '<a href="/aied/llms.txt">llms.txt</a>: katalo na kowane shafi, layi ɗaya kowanne, don kayan aikin da ke jerawa shafi kafin karanta shi',
    '<a href="/aied/llms-full.txt">llms-full.txt</a>: cikakken rubutun rijiyar ilimi a fayil ɗaya, {llmsFullSize}',
    '<a href="/aied/llms-concepts.txt">llms-concepts.txt</a>: cikakken rubutun shafukan raʼayi da tambayoyi, {llmsConceptsSize}, don kayan aiki da tattaunawa da ke ƙin babban fayil',
    '<a href="/aied/sitemap-index.xml">Taswirar yanar gizo</a>: kowane adireshin shafi',
    '<a href="/aied/rss.xml">Marmarin RSS</a>: sabbin shafuka da waɗanda aka sabunta',
  ],
  assistantsHeading: 'Mataimakan da aka shirya',
  assistantsIntro: 'Idan ba ka son saita komai, yi amfani da ɗaya daga cikin waɗannan mataimakan da aka shirya:',
  assistants: [
    '<strong>Gemini Notebook</strong>: <a href="https://notebooklm.google.com/notebook/7de87d06-8998-4f0a-81f5-c2523fc635d0?utm_source=nlmm_share" target="_blank" rel="noopener">littafin rubutu</a> da aka gina kan wannan abin, tare da rahotanni da inji ke ƙirƙira, zane-zanen bayanai, shirin sauti, nunin faifai, da <a href="https://youtu.be/mUJOSigOOkQ?is=veEKHgQsreaqLC4d" target="_blank" rel="noopener">bidiyo</a>.',
    '<strong>AI in Education Advisor</strong>, <a href="https://gemini.google.com/customize/skills/d/1oRhk2pouJb-RpTE36aAMaIRfJrBdMR95?usp=sharing" target="_blank" rel="noopener">Ƙwarewar Gemini</a> da ke amsa daga wannan rijiyar ilimi. <a href="https://docs.google.com/document/d/1_6JIp40v9k42ifmANsmLHtKE5Xxgvl1uGHVUYe0gnc0/edit?usp=drivesdk" target="_blank" rel="noopener">Umarninta na musamman</a> a bayyane suke, kuma an gina ta daga kwafin rijiyar ilimi na tsaye, don haka tana iya jinkiri bayan sabbin shafuka.',
  ],
  corpusHeading: 'Abin da ke cikin rijiyar ilimi',
  corpusHtml1: `Fiye da dubu ɗaya na taƙaitattun bincike sun rufe koyarwa da mataimakan AI, aunawa da martani, amincin ilimi, ilimin AI, bunƙasa malamai da malaman jamiʼa, adalci da samun dama, sirri, manufofi da mulki, da batutuwan kimiyyar koyo kamar sauke nauyin tunani da shaʼawar ɗalibi. Kowane taƙaice yana ƙare da cikakken ambato da hanyar haɗi zuwa takardar asali, don mataimakinka ya iya miƙa ambaton.`,
  corpusHtml2: `Nauʼin shafi uku suna amsa tambayoyi daban-daban: <a href="/aied/concepts/">shafukan raʼayi</a> suna taƙaita abin da bincike ya ce kan raʼayi ɗaya kuma suna danganta da nazarin da ke bayansa, shafukan muƙala suna ɗaukar takarda ɗaya a lokaci ɗaya, kuma tambayoyi suna amsa tambayoyin aiki daga malamai da masu gudanarwa. Nemi shafin raʼayi idan kana son bayanin gaba ɗaya, kuma nemi muƙalolin da ke bayansa idan kana son shaida.`,
  answeredHeading: 'Tambayoyin da aka riga aka amsa',
  answeredIntro: 'Yawancin tambayoyin da mutane ke fara yi wa AI an riga an amsa su a nan da hannu, tare da binciken:',
  answeredLinks: [
    { href: '/aied/faqs/course-ai-policy/', label: 'Yaya zan rubuta manufar AI ta kwas in kuma sanar da ɗalibai?' },
    { href: '/aied/faqs/reduce-ai-cheating/', label: 'Yaya zan rage yaudarar AI a kwasana?' },
    { href: '/aied/faqs/should-we-use-ai-detectors/', label: 'Ya kamata mu yi amfani da naʼurar gano AI?' },
    { href: '/aied/faqs/redesign-assessment-ai-era/', label: 'Yaya ya kamata a sake tsara aunawa don zamanin AI?' },
    { href: '/aied/faqs/reducing-over-reliance/', label: 'Yaya zan hana ɗalibai dogaro da AI fiye da kima?' },
    { href: '/aied/faqs/institutional-ai-policy/', label: 'Yaya muke rubuta da aiwatar da manufar AI ta cibiya?' },
  ],
  answeredOutroHtml: `<a href="/aied/faq/">Cikakken jerin tambayoyi</a> ya cancanci dubawa kafin ka yi tambaya, kuma prompt ɗin yana gaya wa mataimakinka ya fara duba wancan jerin.`,
  offlineHeading: 'Karanta rijiyar ilimi ba tare da intanet ba',
  offlineHtml: `Za ka kuma iya zazzage rijiyar ilimi a matsayin <a href="/aied/aied.epub">EPUB</a> ko <a href="/aied/aied.pdf">PDF</a> don naʼurar karatu, waya, kwamfutar hannu, ko kwamfuta. Waɗannan bugu na offline sun ƙunshi shafukan raʼayi da tambayoyi, ba taƙaitattun muƙaloli ba.`,
  toc: [
    { text: 'Prompt ɗin da za a kwafa', slug: 'the-prompt', depth: 2 },
    { text: 'Yadda ake amfani da shi', slug: 'how-to-use-it', depth: 2 },
    { text: 'Mataimakan da aka shirya', slug: 'ready-made-assistants', depth: 2 },
    { text: 'Abin da ke cikin rijiyar ilimi', slug: 'what-is-in-the-knowledge-base', depth: 2 },
    { text: 'Tambayoyin da aka riga aka amsa', slug: 'already-answered', depth: 2 },
    { text: 'Karanta rijiyar ilimi ba tare da intanet ba', slug: 'read-offline', depth: 2 },
  ],
};

export default ha;
