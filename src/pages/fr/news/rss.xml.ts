import rss from '@astrojs/rss';
import siteConfig from '../../../config/siteConfig';
import { buildLocalizedNewsletterItems } from '../../../lib/localizedNewsletterFeed';

// French newsletter-only feed: /aied/fr/news/rss.xml. It carries the French
// translations of the issues and links to their French detail pages; the English
// newsletter feed and archive stay separate.
//
// The items come from src/lib/localizedNewsletterFeed.ts, which falls back to the
// whole-tree map when this build pass did not hold the French content — otherwise
// the last pass to write this file could publish an empty feed.
export async function GET() {
  const items = await buildLocalizedNewsletterItems('fr');

  return rss({
    title: 'AIEd Research Weekly Update : édition française',
    description:
      "L'édition française de la newsletter hebdomadaire de la base de connaissances sur l'IA en éducation : ce que la recherche nouvelle signifie pour les enseignants, les développeurs, les chercheurs et les administrateurs.",
    site: `${siteConfig.url}/fr/`,
    items,
    customData: `<language>fr</language>`,
  });
}
