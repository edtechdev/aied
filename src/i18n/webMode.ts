/**
 * Which website the build produces.
 *
 * `full` (the default) is the site as it has always been built: every locale in
 * `content/` becomes a set of translated pages, and `build-site-sharded.sh`
 * splits the ~19,000-page output across two Astro builds.
 *
 * `lean` is the temporary GitHub Pages recovery build. It publishes the English
 * corpus plus one lightweight landing page per configured locale, and nothing
 * else: no translated article, concept, FAQ, resource or newsletter pages. The
 * translated Markdown stays in `content/<locale>/` and is still used by the
 * offline-edition exporters, which build a locale's pages locally.
 *
 * Why the switch exists: the full site measured 2,450 MB across 38,065 files,
 * far above GitHub Pages' 1 GB published-site limit, and its deployments
 * stalled in `syncing_files` until the action's hard 10-minute cap aborted
 * them. Lean output is roughly a quarter of that.
 *
 * Set it with the environment variable `AIED_WEB_MODE=lean`. It is read at
 * build time (server side); there are no hydrated islands on this site, so no
 * client bundle needs the value.
 */

function readMode(): 'lean' | 'full' {
  const raw =
    typeof process !== 'undefined' && process.env ? process.env.AIED_WEB_MODE : undefined;
  return raw === 'lean' ? 'lean' : 'full';
}

export const WEB_MODE: 'lean' | 'full' = readMode();
export const isLeanWeb = WEB_MODE === 'lean';
