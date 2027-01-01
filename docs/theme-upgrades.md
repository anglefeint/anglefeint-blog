# Blog theme upgrades

## 0.26.0 to 0.27.1

This personal blog migrated to the package-owned integration starter. The migration was first built in a separate temporary directory before applying the validated skeleton to this repository.

- `astro.config.mjs` registers `@anglefeint/astro-theme/integration` with the existing `THEME_CONFIG`.
- Configuration imports and exports use `@anglefeint/astro-theme/config`; all personal configuration values remain unchanged.
- Standard routes, i18n, adapters and their maintenance scripts now belong to the theme package. Their former local copies were retired.
- The package manifest identifies `anglefeint.projectSchema: 1`, retains npm and the existing dependency override, and pins the migrated theme to `0.27.1`.
- Articles, translations, publication dates, slugs, assets, the full 14-track playlist, public files, licenses and Cloudflare deployment configuration were retained. Starter sample articles were not imported.
- Existing personal documentation, including `WRITING_WORKFLOW.md` and `docs/previous-llms.txt`, remains in this repository. Agent guidance was adjusted to describe the new runtime ownership.

Validation passed in both the isolated candidate and the final repository: doctor built 271 pages and exported/indexed 54 articles in nine languages, with zero Astro diagnostics and nine About runtime checks. The 270 sitemap URLs matched the previous build. SHA-256 checks preserved 123 protected files, and the personal configuration object remained identical. Browser checks covered search results, About close/restore, Decoder Base64 decoding, music playback, language switching and a narrow article viewport. The schema-1 upgrade preflight and dependency audit passed.

## 0.27.1 to 0.27.2

Upgraded with `npm run upgrade -- --to 0.27.2`. This patch fixes completion of search-index writes during builds; no content or configuration migration was required. The updater backed up dependency files and completed doctor. SHA-256 checks confirmed all 121 protected content, asset, configuration and deployment/workflow files were byte-identical. The dependency audit and browser article-search check passed.

## 0.27.2 to 0.28.0

Upgraded with the official npm updater and enabled `theme.comments.shareAcrossLocales`. Shared mode uses `mapping: 'specific'`, empty configured `term`/`number`, and strict matching. Each article's locale-free slug supplies its term; the comment interface continues following the page language.

Doctor, the dependency audit and browser Giscus loading passed. All 54 article pages were checked for six distinct per-article terms shared across nine locales, with correct interface languages. Articles, music and other public assets were byte-preserved; other personal configuration values were unchanged. GitHub contained only the welcome discussion when switching; no discussions or comments were moved, created or deleted during validation.

To restore the former associations, set `shareAcrossLocales: false` and `mapping: 'pathname'`; keep `term` and `number` empty and `strict: '1'`. Existing discussions are retained on GitHub.

## 0.28.0 to 0.30.0

Upgraded with `npm run upgrade -- --to 0.30.0`. The official schema-1 updater backed up dependency files and completed doctor successfully. No configuration or content migration was required; Fragments remains disabled by default, and no demo content was imported.

The build produced 271 HTML pages, including all 54 article pages. SHA-256 checks confirmed that all 125 protected source, public asset, configuration, deployment and writing-workflow files were unchanged. The lockfile changed only the theme package from 0.28.0 to 0.30.0; the dependency audit reported zero vulnerabilities.

Production-preview browser checks covered Home, article search and result navigation, English/Chinese article switching, the Chinese article at a 390px viewport without horizontal overflow, About and Decoder Base64 decoding. The Chinese article retained its production canonical URL and locale-free shared Giscus term. This was a local upgrade and preview only; no commit, push or deployment was performed.

## 0.30.0 to 0.31.0

Upgraded with `npm run upgrade -- --to 0.31.0`; the official updater backed up dependency files and completed doctor. Enabled Fragments and its optional comments as requested, reusing the existing Giscus configuration. No fragment content or demo examples were added.

The build produced 280 HTML pages, including nine empty Fragments feeds. The dependency audit reported zero vulnerabilities. SHA-256 checks confirmed all 125 protected source, asset, configuration and workflow files matched the pre-upgrade baseline, which already included the requested Fragments switches.

An isolated invocation of the installed official `new-fragment` CLI without locale arguments generated all nine enabled languages with one shared ID and timestamp. Generated skeletons stayed under ignored acceptance output. Browser production-preview checks passed for Home, Chinese and English Fragments, the Frontier entry and language switching. Empty-collection warnings are expected until the first fragment is written; comment-dialog loading awaits a real fragment.

## 0.31.0 to 0.32.0

Upgraded with `npm run upgrade -- --to 0.32.0`; the official updater backed up dependency files and completed doctor. The dependency audit reported zero vulnerabilities. All 132 source and public asset files were SHA-256 identical to the pre-upgrade baseline, including the nine published Fragments and original image.

Production-preview browser checks verified English and Chinese copy-button feedback and actual paste results, clickable dates and anchor focus, and both localized Giscus dialogs using the unchanged shared fragment term. The comment dialog also fit a 390px viewport without horizontal overflow and closed correctly; no browser console errors were observed. Nine-language fragment content, dates, image, comment terms, canonicals and language links passed output checks. Versioned ID/page indexes were generated; cross-page navigation was not exercised because this blog currently has only one fragment per language. No comments or reactions were submitted.

## 0.32.0 to 0.33.0

Recreated the single nine-language Fragment with the official 0.33.0 `new-fragment` command before running `npm run upgrade -- --to 0.33.0`. The strict eight-character ID is now `2n978aIP`; the former UUID is no longer supported. Original text, translations, image and publication date (2026-11-11) were preserved exactly; only the ID and filenames changed. Old share links no longer locate the entry and comments now use `fragment/2n978aIP`; no GitHub discussions were deleted or migrated.

The official upgrade and doctor passed, along with a zero-vulnerability dependency audit. All 123 protected source/public files outside Fragments remained byte-identical. Nine-language output checks verified short anchors, comment terms, page indexes and the new shared 1200×630 Anglefeint OG image; article-specific generated images retained precedence. Browser preview confirmed short-link anchor focus, successful copy feedback and actual paste results, English/Chinese Giscus loading with the new term, and a 390px comment dialog without horizontal overflow or console errors. The default OG artwork was visually inspected. No comments or reactions were submitted.

## 0.33.0 to 0.33.1

Upgraded with `npm run upgrade -- --to 0.33.1`, then recreated the existing nine-language Fragment using the installed official CLI at the owner's request. Its new ID is `Xkar9E4f`, and share links now use `/fragments/#Xkar9E4f` without the former `fragment-` prefix. All original text, translations, image references and the 2026-11-11 publication date were preserved. Previous links/comment associations are not migrated; no GitHub discussions were deleted.

The upgrader's doctor and the final doctor after recreating content both passed. The dependency audit reported zero vulnerabilities, and all 123 protected files outside Fragments were unchanged. Nine-language output checks verified content preservation, exact short anchors/date links, shared comment terms, indexes and Anglefeint default OG metadata. Browser preview confirmed initial anchor focus, successful copying with an actual paste of the new `#ID` URL, and English/Chinese Giscus loading with `fragment/Xkar9E4f`. No comments or reactions were submitted.

## 0.33.1 to 0.33.2

Upgraded with `npm run upgrade -- --to 0.33.2`; the official updater backed up dependency files and completed doctor. This patch adds the shared back-to-top control to Fragments. The dependency audit reported zero vulnerabilities, and SHA-256 checks confirmed all 132 source/public files were unchanged, including the Fragment's ID, text, image placement and publication date.

Production-preview browser checks passed for English and Chinese Fragments: scrolling revealed the localized control, clicking returned to the page top and hid the control again; the final scroll position was zero and no console errors were observed. Nine-language output checks retained content, `#Xkar9E4f` links, comment terms, indexes and Anglefeint OG metadata. No content was reposted.

## 0.33.2 to 0.35.0

Upgraded with `npm run upgrade -- --to 0.35.0` after the official compatibility preflight. The updater backed up dependency files and completed doctor successfully. The dependency audit reported zero vulnerabilities. All 132 source/public files remained SHA-256 identical; articles, translations, configuration, media and the existing Fragment were preserved.

Production-preview browser checks verified the English and Chinese homepage Fragments avatar entrance, panel opening/closing and navigation to the original `#Xkar9E4f`. The Chinese panel fit a 390px viewport below the navigation without horizontal overflow. Fragment copying showed successful feedback, and English/Chinese Giscus dialogs loaded with the unchanged `fragment/Xkar9E4f` identity; no comments or reactions were submitted. Article preview confirmed visible text with no opacity entrance/breathing animation and the removed reading-time/latency/confidence displays. Nine-language build-output checks verified homepage links, Fragment anchors/comment terms/default OG and the new About/Fragments Markdown companions. Preview was local only; no commit or push was performed.

## 0.35.0 to 0.36.0

Upgraded with `npm run upgrade -- --to 0.36.0`. The official updater backed up dependency files and completed doctor. `prepare-covers --check` passed, and the dependency audit reported zero vulnerabilities. All 141 pre-existing source/public files remained SHA-256 identical. The local doctor prepared 90 persistent WebP variants plus their manifest under `src/assets/blog/covers/`; these files must be committed with the original images. The build copied the 30 variants referenced by this site's current content; unused prepared defaults remain available in the manifest.

Nine-language output checks verified responsive Fragment images, dimensions/loading priority, both existing IDs and comment identities, article covers, conditional math CSS and all referenced build assets. Production-preview browser checks covered the English Fragment image, Chinese Blog/archive and article covers, homepage Fragment previews, immediate About reading, Oracle loading/close and the lazy Decryptor's successful Base64 example. At 390px, the Chinese Fragment used the 400px image variant without horizontal overflow. No browser console errors were observed during the final preview check. Deployment and live-site verification are left to the owner.

## 0.36.0 to 0.36.1

Upgraded with `npm run upgrade -- --to 0.36.1`; the official updater backed up dependency files and completed doctor. The dependency audit reported zero vulnerabilities. All 232 pre-existing source/public files remained SHA-256 identical, including content, configuration and generated cover assets. `prepare-covers --check` reused all 90 existing variants without regenerating files.

Nine-language build-output checks passed for both Fragments, stable IDs/comment terms, homepage previews, Markdown exports, OG metadata and responsive image assets. Production-preview browser checks covered the English article/author, switching to its Chinese translation, the three localized related-post links, homepage Fragments previews and navigation to the existing short anchor. At 390px, the Chinese Fragment selected the 400px WebP variant without horizontal overflow; the final browser error-log check was empty. Failure/retry paths and live system reduced-motion changes were not simulated. Deployment and live-site verification remain owner-owned.

## 0.36.1 to 0.36.2

Upgraded with `npm run upgrade -- --to 0.36.2`; the official updater backed up dependency files and completed doctor. Normal builds and local/CI doctor now prepare responsive derivatives, reusing valid files and repairing missing/stale/corrupt outputs; explicit `prepare-covers --check` remains read-only. The dependency audit reported zero vulnerabilities. All 232 existing source/public files were SHA-256 unchanged, and the cover check reused all 90 existing variants.

Nine-language build-output checks passed for both Fragments, IDs/comment identities, previews, Markdown exports, OG metadata, article covers and responsive assets. Local production-preview browser checks verified the Chinese Fragment image on desktop and at 390px (400px WebP selected, no horizontal overflow), plus the English article cover. The final browser error-log check was empty. No missing/corrupt-image repair scenario or deployment was exercised. Deployment and live-site verification remain owner-owned.

## 0.36.2 to 0.37.0

Upgraded with `npm run upgrade -- --to 0.37.0`, preserving the pending 0.36.2 upgrade record. The installed Astro 7.4.8 already satisfies the new `^7.4.7` peer requirement; no Astro migration was needed. The official updater backed up dependencies and completed doctor. The dependency audit reported zero vulnerabilities. All 232 pre-existing source/public files remained SHA-256 identical, and all 90 responsive variants were reused.

Nine-language output checks retained both Fragment IDs, dates, content, comment identities, homepage previews, Markdown exports, OG metadata and responsive image assets. Local browser preview verified the new StarCraft-inspired English/Chinese Fragments design, copy-link feedback, original short anchors, player expansion and its 14-track queue. English and Chinese Giscus dialogs loaded with the route-local `noborder_gray` theme and unchanged per-Fragment terms. At 390px, the English page and loaded comment dialog fit without horizontal overflow; closing the dialog worked. The Blog list still rendered normally and the final browser error-log check was empty. No comments/reactions were submitted, and audio playback and long pagination were not exercised. No commit, push, deployment or live-site verification was performed.

## 0.37.0 to 0.37.1

Upgraded with `npm run upgrade -- --to 0.37.1`; the official updater backed up dependency files and completed doctor. The dependency audit reported zero vulnerabilities. All 232 source/public files remained SHA-256 identical. Nine-language output checks retained both Fragments, links/comment identities, previews, exports, OG metadata and responsive image assets.

Local production-preview browser checks covered direct `#Xkar9E4f` arrival on desktop and a reload at 390px: the target card stayed below the fixed navigation/title, with no horizontal overflow and focus on the target. Standalone Decoder's Base64 example completed as `Follow the white rabbit.`; its plain `pre` has no `aria-label` and retains `tabindex="0"`. The browser error-log check was empty. About's Decoder dialog and persisted-history restoration were not separately exercised. No commit, push, deployment or live-site verification was performed.

## 0.37.1 to 0.37.2

Upgraded with `npm run upgrade -- --to 0.37.2`; the official updater backed up dependency files and completed doctor. The dependency audit reported zero vulnerabilities. All 232 pre-existing source/public files remained SHA-256 identical. Nine-language output checks retained both Fragments, stable IDs/comments, previews, Markdown exports, OG metadata and responsive images.

The existing `defaultLocalePrefix: 'never'` configuration was preserved. Built root, English-alias and Chinese home pages all contain Anglefeint OG artwork and `summary_large_image` metadata. Browser production preview verified the root Home, production-domain canonical/OG URLs, the Fragments entrance and successful navigation/focus to `#pKJD4BdA`; the browser error-log check was empty. Other routing modes and external sharing-platform caches were not tested. No commit, push, deployment or live-site verification was performed.

## 0.37.2 to 0.37.3

Upgraded with `npm run upgrade`; the official updater backed up dependency files and completed doctor. Only the theme dependency and its lock entry changed; all existing content, site configuration and media were preserved. Nine-language output checks retained all three Fragments, shared IDs/dates, comment identities, homepage previews, Markdown exports and OG metadata.

Local production-preview browser checks verified the Fragments crystal-blue Frontier arrow, bottom marker and active menu item, then navigation to Decoder Lab and its corresponding mint highlights. Both pages rendered normally and the browser error-log check was empty. Additional palettes remain available through theme defaults; personal configuration was not changed. No commit, push, deployment or live-site verification was performed.

## 0.37.3 to 0.38.0

Upgraded with `npm run upgrade -- --to 0.38.0` after the read-only compatibility preflight. The official schema-1 updater backed up dependency files and completed doctor. Installed Astro 7.4.8 satisfies the unchanged `^7.4.7` peer requirement; personal configuration required no migration. Before this documentation update, all 302 pre-existing tracked files other than the two dependency manifests remained SHA-256 identical.

This release adds article copy-link and native-share controls, shares those controls with Fragments while retaining localized root-feed anchors, and adjusts title/navigation/archive spacing. The cumulative release retains UTF-8 machine-readable exports without adding a BOM. Hosting response-header rules were not changed.

The initial audit identified the transitive `fast-xml-parser` 5.12.0 advisory [GHSA-7cfw-w2rf-f3jc](https://github.com/advisories/GHSA-7cfw-w2rf-f3jc). `npm update fast-xml-parser` installed compatible 5.12.1, with `fast-xml-builder` 1.3.2 and `xml-naming` 0.3.1, without adding overrides or changing direct dependency ranges. The final audit reports zero vulnerabilities. Doctor was rerun after this lockfile change: zero Astro diagnostics, 316 built pages, 72 articles, 27 localized Fragments, nine About pages and nine successful About runtime checks.

Nine-language build-output checks verified the new article's canonical copy-link data, article Markdown and localized llms exports without BOMs, article inclusion in RSS/llms exports, and all three Fragment controls with stable IDs. Local production-preview browser checks covered English article controls, Chinese article layout at 390px, Blog Cards/List switching, Tags navigation and direct arrival at `#Xkar9E4f`. Mobile pages had no horizontal overflow and the Fragment target stayed below the fixed navigation. The archive preference was restored to Cards and the viewport override was reset. The final browser error-log check was empty.

Copy feedback and canonical link data were verified; the browser automation's virtual clipboard did not expose the copied payload, so independent clipboard readback was not verified. The native-share button was exercised, but no completed OS share flow was verified or submitted. No commit, push, deployment or live-site verification was performed. A [Simplified Chinese note](../translations/docs/theme-upgrades.zh-CN.md) covers this upgrade; earlier history does not yet have a Chinese mirror.

## 0.38.0 to 0.39.0

Upgraded with `npm run upgrade -- --to 0.39.0` after the read-only preflight. The official updater backed up dependencies and completed doctor. Only the theme version and its lock entry changed; SHA-256 comparison confirmed all other pre-existing tracked files were unchanged before updating these notes. Personal content, icons, music, configuration and the six-article homepage setting were retained. No dependency requirements or schema migration was needed, and the dependency audit reported zero vulnerabilities.

The release introduces a flat mobile navigation menu, four compact music controls and bundled site-icon fallbacks, plus a configurable Contact icon. Nine-language build checks confirmed six homepage articles and icon declarations. Local production-preview checks covered desktop Chinese Home, the 390px mobile menu and language selector, Contact artwork, compact player controls, and navigation from the open menu to Blog with automatic menu closure. Blog had no horizontal overflow and the browser error-log check was empty. The temporary viewport override was reset. Audio playback, OS icon caches and other menu dismissal paths were not exercised. No commit, push, deployment or live-site verification was performed.

## 0.39.0 to 0.40.0

Upgraded with `npm run upgrade -- --to 0.40.0` after the read-only preflight. The official updater backed up dependencies and completed doctor; the dependency audit reported zero vulnerabilities. No dependency requirement or schema migration was needed. Personal content, existing music and the six-article homepage setting were preserved. Before updating these notes, SHA-256 comparison found changes only to the dependency manifests and the requested playlist configuration.

This release adds Fragment detail URLs and static homepage-preview JSON paging while retaining old feed hashes and discussion identities. Nine-language build checks confirmed six homepage articles, the new music URL, an existing Fragment's detail page and preview JSON. The added MP3 is byte-identical in public/build output. Local production preview verified the 15-track queue and Introduction playback advancing to three seconds with a 47-second duration, then successful pause, plus the Chinese Fragment detail page and return-to-feed link. Browser error logs were empty. Additional preview pages were not exercised because each locale currently has only three Fragments. Live deployment verification remains owner-owned; the owner requested committing and pushing this change.

The owner-selected soundtrack, `Introduction (The Legend of Zelda: The Minish Cap)`, was appended as track 15 at `/music/the-minish-cap-introduction.mp3` (192 kbps stereo, approximately 47 seconds). It was extracted without transcoding from the owner's requested [Zelda Xtreme download](https://www.zeldaxtreme.com/soundtracks/the-minish-cap/); this records the source, not a license grant.

## 0.40.0 to 0.41.0

Upgraded with `npm run upgrade -- --to 0.41.0` after the read-only compatibility preflight. The official updater backed up dependency files and completed doctor; the dependency audit reported zero vulnerabilities. Only the theme version and lock entry changed before updating these notes. SHA-256 comparison preserved all other tracked files, including personal configuration, content and the 15-track playlist. No obsolete `enableHomePassage` setting or custom Canvas/Fragments selectors needed migration.

This release moves Red Queen to native video and the About terminal to DOM/CSS, bounds decorative work, prepares cover edges during builds and adds configurable non-native share links. These are implementation changes, not measured whole-site performance gains. Nine-language output checks confirmed six homepage articles, the Introduction music URL, About output, Fragment detail pages and preview JSON. The built Introduction MP3 remained byte-identical to its public source. Local production preview verified About reading/close, native terminal `help`, Chinese Home and an existing Fragment detail/return link; browser error logs were empty. Red Queen playback, share fallback/native platform behavior and performance comparisons were not separately measured. No commit, push, deployment or live-site verification was performed.

## 0.41.0 to 0.41.1

Upgraded with `npm run upgrade -- --to 0.41.1` after the read-only preflight, retaining the pending 0.41.0 upgrade and notes for the owner's requested combined commit/push. The official updater backed up dependencies and completed doctor; the dependency audit reported zero vulnerabilities. No configuration or schema migration was required. Content, media, the 15-track playlist and six-article homepage configuration remained unchanged against the pre-0.41.0 SHA-256 baseline.

This patch changes article covers to intentional fill stretching, merges default Red Queen video delivery and refines Decoder rendering/history and Fragment share styling. Nine-language build-output checks passed for homepage counts, Introduction music references, About, the existing article and Fragment details. Local production preview verified the English article cover completing its intro and the Decoder Base64 example returning `Follow the white rabbit.`; browser error logs were empty. Red Queen timing, mobile framing, share fallback interactions and performance differences were not separately measured. Deployment and live-site verification remain owner-owned.

## 0.41.1 to 0.41.2

Upgraded with `npm run upgrade -- --to 0.41.2` after the read-only preflight. The official updater backed up dependencies and completed doctor; the dependency audit reported zero vulnerabilities. No configuration or schema migration was needed. Before updating these notes, SHA-256 comparison found changes only to the two dependency manifests; content, configuration, media, the 15-track playlist and six-article homepage setting were preserved.

This patch adds bounded asynchronous Matrix head caches for fractional DPR, reuses the current reduced hero sample, conditionally installs terminal wheel interception and refines homepage Fragment previews. Nine-language output checks passed for homepage counts, Introduction music references, About, article and Fragment detail pages. Local production preview verified Chinese Home, the terminal `help` command and the English article; browser error logs were empty. Fractional-DPR cache behavior, scroll interception transitions, preview media layout and before/after performance were not independently measured. The owner requested commit/push; deployment and live verification remain owner-owned.

## 0.41.2 to 0.41.4

Upgraded with `npm run upgrade -- --to 0.41.4` after the read-only preflight. This includes the source-only 0.41.3 changes, which were not separately published to npm. The official updater backed up dependencies and completed doctor; the dependency audit reported zero vulnerabilities. No configuration or schema migration was required. Before updating these notes, SHA-256 comparison found changes only to the dependency manifests; personal content, assets, configuration, the 15-track playlist and six-article homepage setting were preserved.

The cumulative release removes article prose blur, About micro-flicker and several decorative pulses, prepares Blog/Tag card tones during builds, and replaces the article network's whole-Canvas color filter with a prepared palette. Card tones add paired normal/hover resources and a lossy encode; palette overlap colors are not claimed pixel-identical. Nine-language output checks passed for homepage counts, Introduction references, Blog, About, the article and Fragment details. Local production preview verified loaded normal/hover card assets, article prose with computed backdrop-filter `none`, and Chinese About; browser error logs were empty. Hover transitions, mobile rendering and before/after performance were not separately measured. No commit, push, deployment or live-site verification was performed.

## 0.41.4 to 0.41.5

Upgraded with `npm run upgrade -- --to 0.41.5` after the read-only preflight. The official updater backed up dependencies and completed doctor; the dependency audit reported zero vulnerabilities. No configuration or schema migration was required. Before updating these notes, SHA-256 comparison found changes only to the dependency manifests; personal content, the revised information-funnel image, media, configuration, the 15-track playlist and six-article homepage setting were preserved.

This release reduces Cyber spotlight geometry, replaces moving atmosphere layers with static tint, removes Blog/Tags floating dust, and makes selected-card glow and shortcut accent stationary while retaining rain and sweeping lights. Nine-language output checks passed for Home, Blog, Tags, About, article and Fragment detail routes plus Introduction references. Local production preview verified Chinese Blog appearance and navigation to Tags; browser error logs were empty. Mobile layout, sustained-hover behavior and before/after performance were not separately measured. No commit, push, deployment or live-site verification was performed.

## 0.41.5 to 0.42.0

Upgraded with `npm run upgrade -- --to 0.42.0` after the read-only preflight. The official updater backed up dependencies and completed doctor; the dependency audit reported zero vulnerabilities. No configuration or schema migration was required. Before updating these notes, SHA-256 comparison found changes only to the dependency manifests, preserving personal content/artwork, music, configuration, six homepage articles and Blog page size 10.

This release removes Blog/Tags sweeping beams, adds an off-by-default About Searchlights toggle, unifies archive cover sizing, adds shared Tags navigation and changes homepage Fragment preview batches to six. Nine-language output checks passed for Home counts/music references, Blog, Tags, About, article and Fragment details. Local production preview verified uniform Chinese Blog cards and About Searchlights activation/deactivation; the browser error log was empty. Mobile layouts, six-entry preview pagination (only three notes exist per locale), updated package-default artwork and performance changes were not separately exercised. The owner requested commit/push; deployment and live-site verification remain owner-owned.

## Future upgrades

Start with a clean or deliberately reviewed working tree and keep a backup of personal content. Read the target release and upgrade notes, then run:

```sh
npm run upgrade
```

The schema-1 npm updater backs up dependency files, installs the target and runs doctor. It does not publish the blog or rewrite personal content/configuration/media. From 0.36.2, normal builds and doctor prepare responsive images in local and CI environments, reusing valid assets and repairing missing/stale/corrupt derivatives. Keep originals; commit `src/assets/blog/covers/` (manifest and generated files) to reuse prepared bytes across builds. Use `npx astro-theme prepare-covers --check` for explicit read-only validation. Review the result and inspect `npm run preview` before committing and pushing. After a successful push, notify the owner; deployment and live-site verification are owner-owned unless explicitly requested. Do not deploy failed or incomplete build output.

For a read-only compatibility preflight:

```sh
npx @anglefeint/astro-theme@latest upgrade --check
```

Do not restore old standard routes or adapter-sync scripts, and do not apply the upstream theme's npm-release or starter-publishing workflow to this blog. See the [upstream upgrade guide](https://github.com/anglefeint/astro-theme-anglefeint/blob/v0.27.1/UPGRADING.md).

## 0.42.0 to 0.43.0

Upgraded with the official updater, retaining schema 1 and existing content/configuration. Added the release-required root override `css-what: 8.1.0` alongside `fflate: 0.7.5`, then ran npm install, audit and doctor successfully (zero vulnerabilities; 361 pages built). The lockfile includes the new PDF-related dependencies. Inline site configuration remains supported and was not split.

Fragment details now generate localized JPEG share cards and support per-note ogImage overrides. Confirmed generated images for the latest Fragment in all nine languages; inspected the English image and verified English/Chinese detail pages, their JPEGs and an existing article/PNG through local production preview (HTTP 200). The release also enables the experimental localized Data archive by default; the blog currently has no Data content, and the build reports empty/missing Data collections. No content, media or personal settings changed. No commit, push or live-site verification was performed.

The owner subsequently requested configuration splitting. Ran the official dry run and migration, creating 14 settings modules with an automatic backup. Added contextual TypeScript checks to theme/social/i18n exports to correct widened string inference from the generated files. Resolved values remain deeply equal to the backup; doctor passed again (361 pages). Updated configuration-location guidance. No commit or push performed.

## 0.43.0 to 0.44.0

Upgraded with the official updater, which backed up dependency files and completed doctor. Only the dependency manifests changed before these notes; split settings, personal content and media remain unchanged. No additional migration was required. Optional example Data topics were not imported.

Verified the DL Data mobile-menu fix in local production preview at 390px width, both over Files and the Terminal tab. The menu has an opaque rgb(2, 13, 8) background, all visible navigation links pass hit testing above the terminal, and there is no horizontal overflow. Inspected a screenshot of the opened menu. This was a local browser check, not iPhone Safari or live-site verification. No commit or push performed.

Subsequently imported the optional examples at the owner’s request using `astro-theme data init`, with an automatic configuration backup. Added three JSON topics (6 Cypherpunk, 10 Cyberpunk, 18 Communist Espionage records) and registered them in the existing theme settings. Doctor passed with 667 pages; all nine locales contain 34 generated record detail pages. Local browser checks confirmed the 6/10/18 record lists, Chinese record detail pages, and an opaque mobile menu above imported content without horizontal overflow. External source availability and factual accuracy of bundled example records were not audited. No commit or push performed.

## 0.44.0 to 0.44.1

Ran the official upgrade preflight and updater; dependencies were backed up and doctor completed successfully. Reviewed migrations.json: both optional actions (configuration split and Data examples) are already applied. SHA-256 comparison confirms every pre-existing src file, including the imported 34-record topics and split settings, is unchanged. Local production-preview HTTP checks cover Home, Chinese Data index/detail and the latest English Fragment. No commit, push or live-site verification performed.

## 0.44.1 to 0.44.2

Upgraded through the official updater, retaining its dependency backup; doctor passed. Reviewed the upgrade guide and migrations.json: no content migration or further optional action is needed. SHA-256 comparison confirmed only package.json and package-lock.json changed before these notes; personal settings, 34 Data records, articles, Fragments and media are unchanged.

The package now detects local share-image dimensions and MIME types. Confirmed all nine translations of nVOlVjvO keep the existing custom PNG and now emit 1567×1004 and image/png metadata, with matching og:image/twitter:image. The previous automatic Fragment JPEG and article PNG remain intact. Local production-preview HTTP checks passed for both Fragments, the article, a Data detail page and their OG images. No new visual-browser review, commit, push or live-site verification was performed. The existing 3.08 MB custom PNG was retained.

## 0.44.2 to 0.44.3

Ran the official updater with automatic dependency backup; doctor passed. No content migration is required. Reviewed migrations.json guidance and retained original local ogImage paths. SHA-256 comparison confirmed all tracked files except the dependency manifests were unchanged before these notes.

All nine nVOlVjvO pages now reference the same generated 1200×630 JPEG under /_social/custom/ (172,059 bytes versus the original 3,075,378-byte PNG). Verified matching OG/Twitter URLs and dimensions/type metadata, inspected the generated image with its full foreground and blurred side fill, and checked production-preview page/image responses for English/Chinese custom cards, the previous automatic Fragment card and an article. Original illustration and body assets remain unchanged. Deploy the complete dist tree, including _social/custom/. Owner requested commit and push; deployment/live checks remain owner-owned.

## 0.44.3 to 0.44.4

Used the official updater, retaining the dependency backup; doctor passed. No topic/settings migration is required and both optional migrations are already applied. SHA-256 comparison found only dependency-manifest changes before updating these notes.

At 390px, local production preview confirmed the plain Chinese DL Data landing page starts in Data Directory; selecting the Cypherpunk Manifesto moves to Files with six records. A direct Cyberpunk record link opens Files with ten records. No horizontal overflow or browser errors were observed. Confirmed the latest Fragment still uses the compressed custom JPEG with matching OG/Twitter URLs and 1200×630 metadata. Existing personal content, 34 Data records and split settings are preserved. No commit, push or live-site verification performed.

## 0.44.4 to 0.45.0

Ran the required upgrade preflight, checked that the three ordinary topics omit a top-level kind, and used the official updater with its dependency backup. Doctor passed. No content migration was necessary; entity kind fields are unrelated and were retained. SHA-256 comparison confirmed only dependency manifests changed before these notes.

Enabled site.webMcp and site.ard at the owner’s request, preserving all other settings; doctor passed again with 676 pages. ARD generates three module entries/guides (Blog, Fragments, DL Data), each with nine locale destinations. All manifest, guide, locale and shared-index URLs passed local HTTP checks; each index has eight articles, five Fragments and one About entry.

Tested native WebMCP in an isolated Chrome 158 with experimental web features enabled, without a polyfill. English DL Data registered nine tools; native getTools/executeTool calls passed for search, article listing/Markdown, Fragments, collections, 34 public records, record metadata, two relations and same-origin open_record navigation. Chinese DL Data also registered all nine tools; there were no page errors. Ordinary browsers without the experimental API still load normally. Earlier 390px checks confirmed the directory-first landing, /dldata prompt, homepage avatar and no horizontal overflow; Fragment/article/Data-detail OG images passed HTTP checks. Deploy all dist output, including .well-known/ and _agents/. The owner requested committing and pushing the upgrade and configuration together; deployment/live verification remains owner-owned.

## 0.45.0 to 0.46.1

Ran the official preflight and upgrade with a dependency backup; doctor passed. Reviewed schema-2 migrations.json and the 0.46.1 release: no configuration/content migration is required. SHA-256 comparison confirmed only dependency manifests changed before these notes; WebMCP/ARD settings, articles, Fragments, 34 Data records and media were preserved.

At 390px, local production preview loaded the new 115,486-byte 1× idle sprite, opened the Fragments preview and verified the close button remains above the scroll area and closes successfully. No horizontal overflow or browser errors were observed. Native Chrome WebMCP registered nine tools with descriptions on all 20 arguments; paginated article listing and offset Markdown reading passed. ARD retains three guides with nine locale destinations each; guide responses, a Fragment/article and their OG images returned HTTP 200. Full animation-frame equivalence, 2× rendering and hover/reduced-motion behavior were not separately measured. The owner requested commit and push; deployment/live checks remain owner-owned.

## 0.46.1 to 0.46.2

Ran the official preflight and updater, retaining the automatic dependency backup; doctor passed. No configuration/content migration is required. SHA-256 comparison confirmed only dependency manifests changed before these notes, preserving personal content, media, Data topics and enabled WebMCP/ARD settings.

Verified all nine built About sidebar links target the same locale’s /data/. Local production preview confirmed English desktop and Chinese 390px sidebar clicks reach their corresponding Data pages; mobile starts in the directory without horizontal overflow. Browser error logs were empty. The ARD manifest still contains three entries and Data HTML includes WebMCP registration. The disabled-Data configuration was not separately built. The owner requested commit and push; deployment/live checks remain owner-owned.

## 0.46.2 to 0.47.0

Ran the official preflight and upgrade, retaining npm, its package-lock.json and the updater’s dependency backup. Doctor passed. Reviewed 0.47.0 guidance: the current npm script remains supported, and no configuration migration, package-manager switch or optional action was required. SHA-256 comparison confirmed only dependency manifests changed before these notes; all content, settings and media were preserved.

Local production-preview HTTP checks passed for Home, Chinese About, DL Data and the latest English Fragment. All checked HTML retained the WebMCP script. The custom Fragment JPEG remains 172,059 bytes and accessible. ARD still exposes three accessible guides with nine locale destinations each. No new visual-browser/native-tool execution or recovery scenario was tested; those are outside this npm upgrade’s changed site behavior. The owner requested commit and push; deployment/live checks remain owner-owned.

## 0.47.0 to 0.48.0

Ran the official preflight and updater with automatic dependency backup; doctor passed. Reviewed route/search migrations and checked for custom-path conflicts and active old-path/tool references; none existed in personal source/configuration. SHA-256 comparison confirmed only dependency manifests changed before these notes. Topic files, content, images and enabled WebMCP/ARD settings remain intact. Optional new AI examples were not imported.

DL Data now uses /<locale>/dldata/; the previous /data/ pages are no longer emitted and saved external links need updating. All nine built About links and 34 record detail pages per locale use the new route. Verified #files/cyberpunk shows ten records in the local browser. The shared Pagefind search now covers articles, individual Fragments and public records. WebMCP exposes eight tools and replaces search_records with search_site. Actual browser-tool queries for a record ID, Fragment ID and article slug each returned the correct result kind; header search also found the record. No browser errors or horizontal overflow were observed on the checked Data view. ARD uses updated paths/tool names and its three guides are accessible; the custom Fragment OG is retained. No commit, push or live-site verification performed.

Subsequently imported the optional Artificial Intelligence topic at the owner’s request. The official dry run kept all three existing files, then data init added intelligence.json (11 records) and appended it to the current topic list with an automatic settings backup. SHA-256 checks confirm the original three topic files remain byte-identical. Doctor passed with 775 pages and 522 searchable documents. All nine locales have 45 record detail pages; all record IDs are unique. Local browser review showed the Chinese AI list and Knowledge Atlas. Actual WebMCP calls returned four collections (6/10/18/11 records) and found the new Attention Is All You Need record via shared search, with no browser errors. No commit or push performed.

## 0.48.0 to 0.48.1

The official npm preflight, upgrade with dependency backup and doctor passed. SHA-256 checks confirmed tracked source files, public assets and Astro and Wrangler configuration stayed unchanged. The build now generates UTF-8 response headers in dist/_headers for Markdown and text exports.

Astro preview served the home page, Chinese AI article and Markdown, Chinese index, English DL Data and ARD. With Wrangler 4.173.1 running locally, all 113 Markdown and llms*.txt files returned HTTP 200 with the expected UTF-8 content type. Python Requests decoded each response to the original text without an encoding override. Production headers still need verification after deployment.

## 0.48.1 to 0.48.2

The official npm preflight, automatic dependency backup, upgrade and standard doctor passed. The tracked source, public files and Astro and Wrangler settings retained their SHA-256 checksums. Local Wrangler 4.173.1 served all 899 tested resources (775 HTML, 93 Markdown, 20 plain text, nine RSS and two sitemap XML files) with UTF-8 headers. Requests decoded them identically to the build output. Deploy the full dist/ including _headers.

The separate local `astro-theme doctor ai --full --json` checked 90 documents across nine locales and exited 1. It derives /en/ from /en/llms.txt and reports missing RSS and WebMCP there. With defaultLocalePrefix set to never, /en/ redirects via HTML to /. Astro preview confirmed that / contains both discovery tags and serves the English feed, WebMCP module and English index. This appears to be a diagnostic false positive. Browser runtime and production were not tested.

## 0.48.2 to 0.48.3

The official npm preflight, backup, upgrade and doctor passed. The full local AI diagnostic now honors the unprefixed English homepage and reported zero issues across 90 documents in nine locales. Astro preview confirmed the English and Chinese homepages, the /en/ redirect to /, English RSS, a Chinese Markdown article and both English WebMCP assets. Tracked source, public files and deployment settings retained their SHA-256 checksums. WebMCP runtime and production were not tested.

## 0.48.3 to 0.49.0

The official preflight, dependency backup, upgrade and doctor passed. The four registered JSON topics required no migration. Tracked source, public files, Astro and Wrangler configuration retained their checksums. All 775 HTML paths remain, including 45 DL Data records per locale. Markdown, text exports, RSS, sitemaps and _headers were unchanged.

Full local AI diagnostics passed for 90 documents across nine languages. In the Chinese DL Data preview, expanding the AI topic exposed its records while leaving the previous file list in place. Selecting Attention Is All You Need at 390px marked AF-000003 as current. At 1200px the file list showed 11 of 45 records. Neither viewport had horizontal page overflow. Production and WebMCP runtime were not tested.

## 0.49.0 to 0.49.1

The official preflight, dependency backup, upgrade and doctor passed. Comparison against the original 0.44.1 and 0.48.0 package data confirmed that the four topics were unmodified. At the owner's request, src/settings/theme.ts now imports all four from @anglefeint/astro-theme/data so they follow installed theme versions. The local JSON files remain unchanged as backups. Communist Espionage grew from 18 to 74 records in 14 chapters.

The 101 unique IDs include all 45 previous IDs. After migration, doctor built 1,279 pages and search indexed 1,026 documents. Full local AI diagnostics passed for 90 documents. Astro preview verified all 909 record pages and their sitemap entries, the nine directories and About email links. Production and WebMCP runtime were not tested.

## 0.49.1 to 0.49.2

The official preflight, dependency backup, upgrade and doctor passed. Tracked content, settings and assets retained their checksums. All four bundled topics were unchanged. Each locale retained 101 detail pages. Full local AI diagnostics passed for 90 documents.

Astro preview confirmed the directories, AF-000125 detail pages and About email links in all nine languages. At 390px in Chinese and 1280px in English, selecting the espionage topic and opening the first chapter kept the directory visible, showed three record links and placed 1789–1799 below the title without horizontal page overflow. Production and WebMCP runtime were not tested.

## 0.49.2 to 0.49.3

The official preflight, backup, upgrade and doctor passed. The updater refreshed six unmodified default covers. The manifest now points to 30 replacement variants. After verifying their hashes and checking for remaining references, we moved the 30 superseded variants into the local upgrade backup. The cover check reused all 105 current variants. Personal content, configuration, public assets and all four bundled topics retained their checksums.

Full local AI diagnostics passed for 99 documents. Each locale retained 101 record pages. Astro preview served the homepage and all nine locales' blog lists, latest article, About email links, DL Data directories and AF-000125 pages. In Chromium the latest article and Why I Write loaded the new 400px covers at 390px in Chinese and 800px covers at 1280px in English without horizontal page overflow. Production and WebMCP runtime were not tested.

## 0.49.3 to 0.50.0

The repository pinned 0.49.3 while the local installation still had 0.37.3. The official upgrader completed preflight, backup and upgrade. We scoped the css-select 7.0.0 override to SVGO 4.1.0 and refreshed its stale lockfile entries. npm confirmed domutils 4.1.2 and zero audit findings. Personal settings, content and assets stayed unchanged.

The final doctor built 1,306 pages. Full local AI diagnostics passed for 99 documents. Preview checks covered the home, Blog, Tags, About, DL Data, Why I Write and RSS routes in nine languages. In Edge at 390px in Chinese and 1280px in English, searching for a title narrowed the new list to one article. Clearing it restored all nine. The AI filter matched all five links in the tag template. Blog and Tags had no horizontal page overflow. Production and WebMCP runtime were not tested.

## 0.50.0 to 0.50.1

The official preflight, backup, upgrade and doctor passed on Node.js 24.14.1. The project and all nine READMEs now require Node.js 22.23.4 or later. npm audit reported no vulnerabilities. The hosting environment was not checked.

Local preview verified matching Open Graph and Twitter image URLs and successful image responses on 54 pages across nine languages, including the new default image and the article image for Why I Write. Archive search and AI tag filtering passed at 390px in Chinese and 1280px in English. Full local AI diagnostics passed for 99 documents.

## 0.50.1 to 0.51.0

The official preflight, backup, upgrade and doctor passed. Only the theme package changed in the dependency files. npm audit reported no vulnerabilities. All 99 documents passed full local AI diagnostics.

Local preview checks covered nine languages. In Edge, the 390px Chinese archive opened articles directly and the player drawer closed both manually and after inactivity. At 1280px the English preview opened the article in a new tab. Search and AI tag filtering passed at both widths. Media playback and production were not tested.

## 0.51.0 to 0.52.0

The official preflight, backup, upgrade and doctor passed. The built-in Night Express guide is enabled by default. There were no custom Help routes or legacy About overrides to migrate. npm audit found no vulnerabilities.

Local preview checks covered all nine languages, including Help. In Edge with reduced motion, the 390px Chinese and 1280px English guides each showed eight stops. Mode switching, selecting a stop and keyboard navigation worked without horizontal overflow. Archive search, AI tag filtering and article navigation passed. All 99 documents passed local AI diagnostics. Media playback and production were not tested.

## 0.52.0 to 0.54.0

The official upgrader backed up the dependencies and completed doctor. Only the theme package changed. Full local AI diagnostics passed and npm audit reported no vulnerabilities.

In Chrome, hovering over an English archive row selected it and clicking opened the article in a new tab at 1366px. At 390px the Chinese archive opened it in the same tab. Across all nine languages, Help opened at the Blog station and the latest article fit both widths without horizontal overflow. Production was not tested.

## 0.54.0 to 0.54.1

The official upgrader backed up the dependencies and ran doctor successfully. Only the theme package changed. npm audit and local AI diagnostics reported no findings.

The new-post date formatter returned the expected local dates in New York and Shanghai for the same instant. Follow WRITING_WORKFLOW.md to confirm the US publication date and supply a full timestamp. Fragment timestamps are unchanged.

Local preview checks passed for Home, Blog and the metaverse Fragment in all nine languages. Chrome showed no horizontal overflow on those pages in English at 1366px or Simplified Chinese at 390px. The Fragment image loaded in both layouts. Production was not tested.

## 0.54.1 to 0.55.1

The official upgrader backed up the dependencies and completed doctor. Only the theme package changed. npm audit and local AI diagnostics reported no findings.

Home, Blog, Fragments and the Soviet Union anniversary Fragment returned successful responses in all nine languages. Chrome showed no horizontal overflow in English at 1366px or Simplified Chinese at 390px. The Fragment particle layer loaded on desktop and stayed absent with reduced motion on mobile. On all four mobile pages the music drawer started offscreen, opened from its tab and closed with Escape. Audio playback and production were not tested.

## 0.55.1 to 0.56.0

The official upgrader backed up the dependencies and completed doctor. Only the theme package changed. npm audit and local AI diagnostics reported no findings.

Local preview returned successful responses for Home, Blog, Fragments and the Soviet Union anniversary Fragment across all nine languages. On each Blog page in Chrome at 1366px, Frontier opened on hover, closed on mouse exit and stayed open after a click. Escape restored focus and Enter reopened it. At 390px the mobile menu opened and closed with simulated taps. Neither width showed horizontal overflow. Production was not tested.

## 0.56.0 to 0.57.0

The site now publishes eight registered languages. English remains the default and Traditional Chinese keeps its existing `/zh-hant/` URLs. Removing `zh` from the registry leaves the Simplified Chinese settings, ten articles and ten Fragments in the repository. The writing workflow uses the same eight languages as the creation tools.

The official upgrade backed up dependencies and completed doctor. The lockfile also updated js-yaml to 4.3.3. npm audit and local AI diagnostics reported no findings. Local preview checks passed for eight routes per language. Chrome showed eight language choices on the latest Fragment. The search index and sitemap excluded Simplified Chinese. Six sampled `/zh/` URLs returned 404 locally. No redirects or visitor restrictions were added. Production was not tested.
