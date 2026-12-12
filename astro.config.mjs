import { defineConfig } from 'astro/config';
import pagefind from 'astro-pagefind';
import sitemap from '@astrojs/sitemap';
import { VitePWA } from 'vite-plugin-pwa';
import { readFileSync } from 'node:fs';
import { readdirSync, rmSync } from 'node:fs';

// Single source of truth for site-wide metadata (title, short name, URLs,
// editor, colors). Read here for the PWA manifest; TS components import the
// same file via src/config/siteConfig.ts.
const siteConfig = JSON.parse(readFileSync(new URL('./site.config.json', import.meta.url), 'utf-8'));

/**
 * Strip the offline editions from the build output.
 *
 * The EPUB/PDF are committed under `public/` and linked to from the repository
 * (see `offlineBaseUrl` in site.config.json), but they are not part of the
 * website. A PDF and an EPUB are both already compressed, so GitHub packs them
 * into the Pages artifact at full weight - ~161 MB of files, enough to push the
 * artifact past its 1 GB limit and towards its 10-minute deploy timeout.
 *
 * Astro copies `public/` into `dist/` verbatim and offers no exclusion, so they
 * are removed from the output here. The llms files stay: they are plain text,
 * compress well, and are fetched programmatically by agents.
 *
 * Verified by building and listing `dist/` - it must contain no .epub/.pdf.
 */
function stripOfflineEditions() {
  return {
    name: 'strip-offline-editions',
    apply: 'build',
    enforce: 'post',
    closeBundle() {
      const out = new URL('./dist/', import.meta.url);
      let removed = 0;
      for (const entry of readdirSync(out)) {
        if (/\.(epub|pdf)$/.test(entry)) {
          rmSync(new URL(`./${entry}`, out), { force: true });
          removed += 1;
        }
      }
      if (removed) {
        console.log(`strip-offline-editions: removed ${removed} edition file(s) from dist/`);
      }
    },
  };
}

// https://astro.build/config
// `site` must be the origin (no path) — Astro appends `base` itself; the
// config's `url` is the full site root (origin + basePath).
const origin = siteConfig.url.replace(new RegExp(`${siteConfig.basePath}$`), '');
export default defineConfig({
  site: origin,
  base: siteConfig.basePath,
  output: 'static',
  trailingSlash: 'ignore',
  redirects: {
    // The takeaways FAQ was renamed to a shorter stub; keep the first URL resolving.
    '/faqs/main-takeaways-ai-education': '/aied/faqs/takeaways',
    '/use-with-ai': '/aied/ai',
    // EduGems was renamed EduPrompts (new domain); keep the old resource URL resolving.
    '/resources/edugems': '/aied/resources/eduprompts',
    // DrawSplat rebranded as SplatWorks and moved to splatworks.org; keep inbound links alive.
    '/resources/drawsplat': '/aied/resources/splatworks',
    // The Cognitive Agent Compilation page was consolidated into one survivor
    // page for the same paper; keep the old slug resolving for inbound links.
    '/articles/cognitive-agent-compilation':
      '/aied/articles/moon-cognitive-agent-compilation-problem-solver-modeling-2026',
    // Consolidated into the single page for the same paper; keeps inbound links resolving.
    '/articles/academiclaw-student-agent-benchmark':
      '/aied/articles/yu-academiclaw-student-challenges-ai-agents-2026',
    // Consolidated into the single page for the same paper; keeps inbound links resolving.
    '/articles/eduagentbench-agent-teaching-benchmark':
      '/aied/articles/chen-teacharena-language-agents-realistic-teaching-2026',
    // Consolidated into the single page for the same paper; keeps inbound links resolving.
    '/articles/multi-agent-instructional-design':
      '/aied/articles/wang-multi-agent-systems-learning-designers-2025',
  },
  integrations: [
    // Pagefind indexes in a separate process after the build
    // (tooling/scripts/pagefind-index.mjs, wired into the npm scripts). Running
    // it in the `astro:build:done` hook shares one heap with the render, and at
    // ~13.4k pages the render peak (~7.5 GB) plus the indexer peak (~5 GB) is
    // what gets the build OOM-killed after "Pagefind indexed N pages", before
    // the index and sw.js are written. During `astro dev` the integration only
    // serves the existing index, so it stays registered there.
    //
    // Gated on the CLI subcommand rather than the `defineConfig(({ command }))`
    // function form: the function form makes Astro resolve the Vite config in a
    // way that drops VitePWA's `virtual:pwa-register` module and fails the
    // build in under a second.
    ...(process.argv.slice(2).includes('build') ? [] : [pagefind()]),
    sitemap({
      // The service-worker fallback is not content; keep it out of the sitemap.
      filter: (page) => !page.endsWith('/offline/'),
    }),
  ],
  vite: {
    plugins: [
      stripOfflineEditions(),
      VitePWA({
        // The site lives under https://edtechdev.github.io/aied/
        base: `${siteConfig.basePath}/`,
        registerType: 'autoUpdate',
        // NOTE: vite-plugin-pwa's generateSW hook does not run under Astro 7's
        // build pipeline (that's what the @vite-pwa/astro wrapper normally fixes,
        // but it only supports Astro <=5). The service worker itself (sw.js +
        // precache + runtime caching) is therefore generated in a dedicated
        // post-build step by generate-sw.mjs (wired into the `build` script).
        // This plugin still emits manifest.webmanifest, registerSW.js, and the
        // `virtual:pwa-register` module used by src/pwa.ts for registration.
        manifest: {
          name: siteConfig.name,
          short_name: siteConfig.shortName,
          description: siteConfig.description,
          lang: siteConfig.lang,
          start_url: `${siteConfig.basePath}/`,
          scope: `${siteConfig.basePath}/`,
          display: 'standalone',
          background_color: siteConfig.theme.background,
          theme_color: siteConfig.theme.primary,
          icons: [
            { src: `${siteConfig.basePath}/pwa-192x192.png`, sizes: '192x192', type: 'image/png' },
            { src: `${siteConfig.basePath}/pwa-512x512.png`, sizes: '512x512', type: 'image/png' },
            { src: `${siteConfig.basePath}/pwa-maskable-512x512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
      }),
    ],
  },
});
