import rss from '@astrojs/rss';
import siteConfig from '../../../config/siteConfig';
import { buildLocalizedNewsletterItems } from '../../../lib/localizedNewsletterFeed';

// Spanish newsletter-only feed: /aied/es/news/rss.xml. It carries the Spanish
// translations of the issues and links to their Spanish detail pages; the English
// newsletter feed and archive stay separate.
//
// The items come from src/lib/localizedNewsletterFeed.ts, which falls back to the
// whole-tree map when this build pass did not hold the Spanish content — otherwise
// the last pass to write this file could publish an empty feed.
export async function GET() {
  const items = await buildLocalizedNewsletterItems('es');

  return rss({
    title: 'AIEd Research Weekly Update: Edición en español',
    description:
      'La edición en español del boletín semanal de la base de conocimiento sobre IA en la educación: qué significa la nueva investigación para docentes, desarrolladores, investigadores y administradores.',
    site: `${siteConfig.url}/es/`,
    items,
    customData: `<language>es</language>`,
  });
}
