import type { TakeawayAudience } from '../data/takeawayAudiences';
import { endOfSection, handoutLink, handoutSections } from './handoutSections';

interface Options {
  source: string; title: string; site: string; locale: string; date: string; slug: string;
  roles: TakeawayAudience[]; chooser: string;
  ui: { prefix: string; copy: string; copied: string; print: string; download: string };
}

const styles = `
*{box-sizing:border-box}
body{font:1rem/1.5 system-ui,sans-serif;color:#163146;background:white;max-width:46rem;margin:2rem auto;padding:0 1rem;overflow-wrap:anywhere}
h1,h2,h3,h4,h5,h6{line-height:1.2;break-after:avoid}
h1{font-size:1.55em;margin:0 0 .6em}
h2{font-size:1.2em;color:#005f59}
h3,h4,h5,h6{font-size:1.06em}
a{color:#125181}
p,ul,ol{margin:.7em 0}
li{margin:.38em 0}
ul,ol{padding-inline-start:1.35em}
blockquote{border-inline-start:3px solid #087670;margin:1em 0;padding-inline-start:1em}
table{border-collapse:collapse;width:100%;font-size:.94em}
th,td{border:1px solid #82989a;text-align:start;padding:.4em;vertical-align:top}
thead{display:table-header-group}
th{background:#edf4f4}
tr,li,blockquote,footer{break-inside:avoid}
pre{white-space:pre-wrap}
footer{border-top:1px solid #809999;margin-block-start:1.25em;padding-block-start:.65em;color:#374d55;font-size:.83em}
@page{margin:15mm}
@media print{body{max-width:none;margin:0;padding:0;color:#111;font:11.5pt/1.33 Arial,sans-serif}a{color:inherit}}
`;

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = '') {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function credit(o: Options, url: string) {
  const foot = element('footer', [o.site, o.title, o.date].filter(Boolean).join(' · '));
  const a = element('a', url);
  a.href = url;
  foot.append(element('br'), a);
  return foot;
}

// Build a detached, script-free document only on demand. Never reparse arbitrary
// page HTML into the live page, and never copy the surrounding FAQ controls.
function standalone(nodes: Element[], o: Options, url: string) {
  const title = nodes[0].textContent?.trim() || o.title;
  const doc = document.implementation.createHTMLDocument(title);
  doc.documentElement.lang = o.locale;
  doc.documentElement.dir = document.documentElement.dir || 'ltr';
  const charset = element('meta');
  charset.setAttribute('charset', 'utf-8');
  const viewport = element('meta');
  viewport.name = 'viewport';
  viewport.content = 'width=device-width, initial-scale=1';
  const policy = element('meta');
  policy.httpEquiv = 'Content-Security-Policy';
  policy.content = "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'";
  doc.head.prepend(charset, policy, viewport);
  doc.head.append(element('style', styles));
  const main = doc.createElement('main');
  doc.body.append(main);
  const offset = Number(nodes[0].tagName[1]) - 1;
  const math = 'math,semantics,annotation,mrow,mi,mn,mo,ms,msub,msup,msubsup,mfrac,msqrt,mroot,munder,mover,munderover,mtext,mtable,mtr,mtd,mspace,mstyle,mpadded,menclose';
  const allowed = 'h1,h2,h3,h4,h5,h6,p,ul,ol,li,dl,dt,dd,strong,b,em,i,s,u,span,div,small,sub,sup,code,kbd,pre,br,hr,blockquote,table,thead,tbody,tfoot,tr,th,td,caption,a,mark,abbr,figure,figcaption,bdi,' + math;
  const attrs = new Set(['id','lang','dir','title','scope','colspan','rowspan','start','value','aria-label','encoding','display','mathvariant']);
  for (const original of nodes) {
    const copy = doc.importNode(original, true) as Element;
    const box = doc.createElement('div');
    box.append(copy);
    box.querySelectorAll('script,style,link,meta,base,template,iframe,form,button,input,object,embed,svg,video,audio,[hidden],.heading-anchor,.katex-html,.takeaway-tools,.handout-credit').forEach(el => el.remove());
    box.querySelectorAll('img').forEach(img => img.replaceWith(img.alt || ''));
    for (const el of Array.from(box.querySelectorAll('*'))) {
      if (!el.matches(allowed)) {
        el.replaceWith(...Array.from(el.childNodes));
        continue;
      }
      for (const { name } of Array.from(el.attributes)) {
        if (!attrs.has(name) && !(el.localName === 'a' && name === 'href')) el.removeAttribute(name);
      }
      if (/^H[1-6]$/.test(el.tagName)) {
        const h = doc.createElement('h' + Math.max(1, Number(el.tagName[1]) - offset));
        if (el.id) h.id = el.id;
        h.append(...Array.from(el.childNodes));
        el.replaceWith(h);
      }
    }
    main.append(...Array.from(box.childNodes));
  }
  const ids = new Set(Array.from(main.querySelectorAll('[id]'), el => el.id));
  main.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(a => {
    const href = handoutLink(a.getAttribute('href') || '', o.source, ids);
    if (href) a.href = href;
    else a.removeAttribute('href');
  });
  doc.body.append(credit(o, url));
  return '<!doctype html>\n' + doc.documentElement.outerHTML;
}

function download(html: string, filename: string) {
  const link = element('a');
  link.href = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

let printing: HTMLIFrameElement | undefined;
function printOnly(html: string, title: string, trigger: HTMLButtonElement, filename: string) {
  printing?.remove();
  const frame = element('iframe');
  printing = frame;
  frame.title = title;
  frame.tabIndex = -1;
  frame.setAttribute('sandbox', 'allow-modals allow-same-origin');
  frame.style.cssText = 'position:fixed;inset:0 auto auto -10000px;width:800px;height:1000px;border:0';
  const cleanup = () => {
    frame.remove();
    if (printing !== frame) return;
    printing = undefined;
    if (!document.activeElement || document.activeElement === document.body || document.activeElement === trigger) {
      trigger.focus({ preventScroll: true });
    }
  };
  frame.addEventListener('load', () => {
    if (!frame.isConnected) return;
    try {
      const view = frame.contentWindow;
      if (!view?.print) throw new Error('Printing unavailable');
      view.addEventListener('afterprint', () => setTimeout(cleanup, 0), { once: true });
      view.print();
      // Some embedded browsers never dispatch afterprint on cancellation.
      setTimeout(cleanup, 120000);
    } catch {
      cleanup();
      download(html, filename);
    }
  }, { once: true });
  frame.srcdoc = html;
  document.body.append(frame);
}

function action(group: HTMLElement, label: string, run: (button: HTMLButtonElement) => void) {
  const button = element('button', label);
  button.type = 'button';
  button.className = 'takeaway-action';
  button.addEventListener('click', () => run(button));
  group.append(button);
}

function copyAction(group: HTMLElement, label: string, text: string, done: string) {
  action(group, label, async button => {
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = done;
      setTimeout(() => { button.textContent = label; }, 2200);
    } catch {
      const field = element('input');
      field.readOnly = true;
      field.value = text;
      field.setAttribute('aria-label', label);
      field.addEventListener('blur', () => field.remove(), { once: true });
      button.after(field);
      field.focus();
      field.select();
    }
  });
}

export async function attach(root: HTMLElement, o: Options) {
  if (root.dataset.handoutsReady || !o.ui) return;
  const nodes = Array.from(root.children);
  const rows = nodes.map(el => ({
    depth: /^H[1-6]$/.test(el.tagName) ? Number(el.tagName[1]) : 0,
    id: el.id, text: (el.textContent || '').trim(),
    content: !/^H[1-6]$/.test(el.tagName) && Boolean(el.textContent?.trim() || el.querySelector('img[alt],math')),
  }));
  const cards = handoutSections(rows, o.ui.prefix, o.source);
  root.dataset.handoutsReady = 'true';
  const used = new Set<string>();
  for (const { start, end, parent } of cards) {
    const row = rows[start];
    const role = o.roles.find(a => a.fragment === rows[parent]?.id && !used.has(a.key));
    const sheet = nodes.slice(start, end);
    const url = o.source + '#' + row.id;
    const filename = role?.handout || ('aied-' + o.slug + '-' + row.id.replace(/[^\p{L}\p{N}\p{M}_-]+/gu, '-') + '.html');
    const group = element('div');
    group.className = 'takeaway-tools';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', row.text);
    group.setAttribute('data-pagefind-ignore', '');
    nodes[start].setAttribute('data-handout', '');
    const render = () => standalone(sheet, o, url);
    action(group, o.ui.print, b => printOnly(render(), row.text, b, filename));
    action(group, role ? 'Download short handout' : o.ui.download, () => download(render(), filename));
    copyAction(group, o.ui.copy, url, o.ui.copied);
    if (role) {
      used.add(role.key);
      const section = nodes.slice(parent, endOfSection(rows, parent));
      const full = o.source + '#' + role.fragment;
      copyAction(group, 'Copy section link', full, o.ui.copied);
      action(group, 'Print this section', b => printOnly(standalone(section, o, full), role.shortLabel, b, 'aied-' + role.key + '-section.html'));
      const marker = section.find(n => n.textContent?.trim().toLowerCase() === 'see also');
      const research = marker?.nextElementSibling?.querySelector('a[href]')?.getAttribute('href');
      const explore = element('a', research ? 'Explore the research' : 'Choose another audience');
      explore.className = 'takeaway-action';
      explore.href = research || '#' + o.chooser;
      group.append(explore);
      if (role.key === 'student') {
        copyAction(group, 'Share with my class', 'Before your next assignment, try one of these ways of studying with AI. Which one helped you figure out what you still need to practice? ' + full + ' Follow your assignment’s AI guidelines.', o.ui.copied);
      }
    }
    nodes[start].after(group);
    const note = element('p');
    const source = element('a', [o.site, o.date].filter(Boolean).join(' · '));
    source.title = o.title;
    source.href = url;
    note.append(source);
    note.className = 'handout-credit';
    note.setAttribute('data-pagefind-ignore', '');
    nodes[end - 1].after(note);
  }
  if (o.roles.length) {
    if (used.size !== o.roles.length) console.warn('Missing takeaway handout', o.source);
    const { enhancePrediction } = await import('./takeawayTools');
    enhancePrediction(root);
  }
  // Controls and the prediction can shift the opening position of a shared section.
  const hash = location.hash;
  if (hash) requestAnimationFrame(() => {
    if (location.hash !== hash) return;
    const target = nodes.find(n => n.id && ('#' + encodeURI(n.id) === hash || '#' + n.id === hash));
    target?.scrollIntoView({ block: 'start' });
  });
}
