# Project log

This file records product-level decisions and release milestones. It is not a
substitute for Git history; use the listed commit hashes for the exact diff.

## Maintenance protocol

Every completed website task must leave the project record current:

- Append one row to **Ongoing task log**, even for a small content or
  maintenance change.
- Record only validation that actually ran.
- Use `local only` until changes have been pushed and the full Pages workflow
  has succeeded; then replace it with the commit and Actions run.
- Update **Current release state** only after a successful production deploy.
- Add or revise **Milestones**, **Deployment behavior and logs**, and **Known
  issue log** when the task changes those areas.
- Update `docs/SITE_CONTEXT.md` whenever the durable current state or working
  rules change.

This protocol is also required by the repository-wide `AGENTS.md`.

## Current release state

- Production: `https://rhou.org`
- Repository: `https://github.com/rhou89/rhou.org`
- Production branch: `main`
- Current consolidated baseline: `bfea063`
- Last verified Pages run:
  `https://github.com/rhou89/rhou.org/actions/runs/50646516306`

## Ongoing task log

| Date       | Scope                                                                                                                                                                       | Validation                                                                                                                                                                                                                            | Release status                                              |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 2026-08-01 | Established durable repository instructions, site context, project history, and future-task logging.                                                                        | Documentation formatting, Astro check, and production build.                                                                                                                                                                          | Deployed in `ccacbca`; Pages run `30707479929`.             |
| 2026-08-01 | Reworked homepage publications into simple AI Systems and Quantum Technologies groups while retaining all seven papers and distinctions.                                    | Formatting; Astro diagnostics; production build; desktop and mobile light/dark layout, overflow, links, and metadata checks.                                                                                                          | Deployed in `ccacbca`; Pages run `30707479929`.             |
| 2026-08-01 | Refined homepage publication hierarchy so the section introduction stays on one desktop line and group headings remain distinct from paper rows.                            | Formatting; Astro diagnostics; production build; desktop and mobile light/dark typography and overflow checks.                                                                                                                        | Deployed in `ccacbca`; Pages run `30707479929`.             |
| 2026-08-01 | Added a data-driven News page with eight sourced updates, chronological year groups, category filters, stable anchors, and desktop/mobile navigation.                       | Formatting; Astro diagnostics; production build; desktop and mobile light/dark layout, filter, query-state, overflow, navigation, links, and metadata checks.                                                                         | Deployed in `fa6cbbb`; Pages run `30711387984`.             |
| 2026-08-01 | Added concise manual local-test, deployment, and future-agent handoff instructions to the README.                                                                           | Documentation formatting and diff check.                                                                                                                                                                                              | Deployed in `fa6cbbb`; Pages run `30711387984`.             |
| 2026-08-01 | Added four News updates covering KDD and RecSys oral selections, the David Daniel Thesis Award, and the 2021 realization of phase-driven Josephson dynamics.                | Formatting; Astro diagnostics; production build; chronological order, category filtering, links, and rendered content checks.                                                                                                         | Deployed in `fa6cbbb`; Pages run `30711387984`.             |
| 2026-08-01 | Added Q2B Studio’s coverage of the causal retrieval work to the News timeline.                                                                                              | Formatting; Astro diagnostics; production build; chronological order, source link, and rendered content checks.                                                                                                                       | Deployed in `fa6cbbb`; Pages run `30711387984`.             |
| 2026-08-01 | Added a compact homepage News summary showing the four most recent updates after Publications, with stable links into the full timeline.                                    | Formatting; Astro diagnostics; production build; desktop and mobile light/dark layout, overflow, content order, links, and metadata checks.                                                                                           | Deployed in `fa6cbbb`; Pages run `30711387984`.             |
| 2026-08-01 | Added the KDD 2026 Oral Presentation label and replaced the 2023 PRL homepage entry with the 2025 Physical Review E paper at the requested DOI.                             | Formatting; Astro diagnostics; production build; desktop and mobile light/dark content, link, and overflow checks.                                                                                                                    | Deployed in `fa6cbbb`; Pages run `30711387984`.             |
| 2026-08-01 | Added the public Research overview with four themed illustrations, restored Research navigation and homepage entry points, and expanded the curated publication collection. | GitHub Pages build and deploy jobs completed successfully.                                                                                                                                                                            | Deployed in `c9223f7`; Pages run `30724113571`.             |
| 2026-08-01 | Refined featured-publication ordering and updated homepage and Publications copy.                                                                                           | GitHub Pages build and deploy jobs completed successfully for both follow-up pushes.                                                                                                                                                  | Deployed through `956c55c`; latest Pages run `30724933085`. |
| 2026-08-15 | Rechecked the current `main` baseline and synchronized durable project documentation with the Research release and subsequent user changes.                                 | Diff and formatting checks; Astro diagnostics; production build with eight self-hosted font files; desktop/mobile light/dark layout, navigation, overflow, metadata, image-loading, hidden-route, sitemap, and Pages workflow checks. | Deployed in `91bd6b5`; Pages run `31971335535`.             |
| 2026-08-16 | Replaced the KDD causal-retrieval preprint links with its ACM version of record and added the official ACM link for PinEqualizer.                                           | Formatting; Astro diagnostics; production build; source, rendered-link, and production-link checks.                                                                                                                                   | Deployed in `769ee60`; Pages run `31973201155`.             |
| 2026-08-16 | Added the OptiDiff Optics Express paper to Publications and featured it on the homepage between causal retrieval and Pin-SCALE.                                             | Formatting; Astro diagnostics; production build; desktop/mobile layout, ordering, overflow, rendered-link, and production-link checks.                                                                                                | Deployed in `769ee60`; Pages run `31973201155`.             |
| 2026-08-26 | Added the public KDD 2026 Best Paper Runner-Up distinction for the causal-retrieval paper and a sourced News update with three announcement links.                          | Formatting; Astro diagnostics; production build with eight self-hosted font files; rendered homepage, Publications, News copy, stable anchor, and external-link checks.                                                               | Deployed in `f1f066d`; Pages run `33045603832`.             |
| 2026-08-26 | Simplified the causal-retrieval publication distinction to the official `Best Paper Runner-Up` wording and released the complete award update.                              | Formatting; Astro diagnostics; production build with eight self-hosted font files; rendered homepage, Publications, and News wording checks; GitHub Pages build and deploy jobs succeeded.                                            | Deployed in `f1f066d`; Pages run `33045603832`.             |
| 2026-10-20 | Added the official KDD 2026 Awards link to the award announcement and changed the homepage heading to `Ryan (Junpeng) Hou`.                                                 | Formatting; Astro diagnostics; production build with eight fonts; desktop/mobile light/dark Home and News, zero overflow, exact hrefs, titles, canonicals, and robots.                                                                | Deployed in `bce5ea1`; Pages run `39500245030`.             |
| 2026-10-22 | Added one Pin-SCALE Media update with the supplied WeChat article and English GitHub explainer links; the homepage includes it automatically.                               | Formatting; Astro diagnostics; 13-page build (Google Fonts unavailable); generated copy, dates, anchors, exact hrefs, metadata, and hidden-route checks. Full-font build and browser QA blocked by local-listener permissions.        | Deployed in `3961f4a`; Pages run `40002628017`.             |
| 2026-10-23 | Prepared the isolated Pin-SCALE preview checkout with cached fonts and a manual startup command.                                                                            | Astro dev exited before readiness; an explicit localhost static-server attempt failed with a port-binding permission error. Browser file previews are also blocked; no running preview was verified.                                  | local only                                                  |
| 2026-10-23 | Published the Pin-SCALE Media entry and verified the live News timeline and homepage summary.                                                                               | Formatting; CI Astro diagnostics and 13-page build with eight fonts; Pages build/deploy success; live content, hrefs, anchors, metadata, Media filter, News light/dark views, and desktop/mobile overflow checks.                     | Deployed in `3961f4a`; Pages run `40002628017`.             |
| 2026-10-23 | Added configurable Highlights to Home and News for the KDD award and two PRL Editors’ Suggestions, preserving the original chronology.                                      | Formatting; 30-file Astro check; 13-page build with local font-fetch warnings; generated highlight anchors, exact copy, heading levels, metadata, chronology, latest-update, hidden-route, and sitemap checks.                        | Deployed through `d46c782`; Pages run `40602849197`.        |
| 2026-10-27 | Added the November 5 virtual Pinterest ML Day talk announcement on causal retrieval policy optimization at scale, with the official registration link.                      | Formatting; Astro check; 13-page build (font-fetch warnings); generated Home/News copy, dates, categories, anchors, hrefs, metadata, and hidden-route/sitemap checks. Browser QA blocked by listener/launch restrictions.             | Deployed in `d46c782`; Pages run `40602849197`.             |
| 2026-10-27 | Attempted the authorized ML Day news release; remote main matches the validated source before adding the announcement.                                                      | Remote tree comparison and source audit; GitHub writes require unavailable approval, CLI cannot resolve GitHub, and browser is signed out. No commit or deployment was created.                                                       | Blocked attempt; resolved by the CLI release below.         |
| 2026-10-27 | Published the ML Day announcement using rhou89's existing GitHub CLI session.                                                                                               | Formatting; prior exact-source local check/build; CI 30-file check, 13 pages and eight fonts; live Home/News copy, date, category, anchor, href and metadata checks; Pages build/deploy success.                                      | Deployed in `d46c782`; Pages run `40602849197`.             |
| 2026-12-14 | Added one Weight Coding Media update with the preprint and all seven supplied links. Home links to the latest News entry.                                                   | Formatting and Astro checks passed. Built 13 pages with font warnings. Checked generated anchors, hrefs, filters, metadata and sitemap. Estimated wrapping with cached fonts. Browser preview blocked.                                | Deployed in `673c956`. Pages run `49461600661`.             |
| 2026-12-14 | Started a static local preview of Home and News with the eight cached site fonts.                                                                                           | Both routes and their assets returned HTTP 200. Verified the homepage link, News anchor and eight external links. The browser disconnected during visual inspection.                                                                  | local only                                                  |
| 2026-12-15 | Verified the Weight Coding Media release on Home and News.                                                                                                                  | Confirmed both Pages jobs, the live homepage link, News anchor and eight source links.                                                                                                                                                | Deployed in `673c956`. Pages run `49461600661`.             |
| 2026-12-15 | Featured the Weight Coding preprint after the KDD paper on Home and Publications.                                                                                           | Verified authorship, order, links, metadata and sitemap. Formatting, Astro check and 13-page build passed with font warnings. WebKit with cached fonts showed zero desktop/mobile overflow in both themes.                            | Deployed in `5e21735`. Pages run `49646865705`.             |
| 2026-12-15 | Released Weight Coding from an isolated checkout. The user pushed the prepared commit after the integration denied writes.                                                  | Confirmed the main commit and file, both Pages jobs, and live Home and Publications links, authorship, titles, canonicals and robots metadata.                                                                                        | Deployed in `5e21735`. Pages run `49646865705`.             |
| 2026-12-17 | Added Research Notes navigation, a revision timeline, topic filters and an HTML reader for SU3_QSTH. Prepared an offline preview.                                           | Formatting, Astro check and 15-page build with local KaTeX and font-fetch warnings. WebKit with cached fonts passed 32 views, filter tests and link checks. Verified all 301 math spans, six figures and six DOIs.                    | Deployed in `5245742`. Pages run `50221607177`.             |
| 2026-12-17 | Simplified SU3_QSTH topics to Quantum Physics and Topological Insulator, documented topic reuse and refreshed the preview.                                                  | Formatting, Astro check and 15-page build with font warnings. Verified both topic links, direct filters and eight desktop/mobile WebKit views in both themes with cached fonts.                                                       | Deployed in `5245742`. Pages run `50221607177`.             |
| 2026-12-17 | Published Research Notes and SU3_QSTH with the shorter introduction from an isolated checkout of main.                                                                      | Formatting, Astro check, 15-page build, 32 WebKit views and both Pages jobs passed. Verified the introduction, both filters, contents links, rendered math, six images and metadata live.                                             | Deployed in `5245742`. Pages run `50221607177`.             |
| 2026-12-17 | Shortened the desktop and mobile navigation label to Notes. Preserved the Research notes heading and URL.                                                                   | Formatting, Astro check, 15-page build and 32 WebKit views passed. Verified both Pages jobs, live Home and Notes links, canonical URLs and navigation from Home.                                                                      | Deployed in `3d7ed5b`. Pages run `50226593700`.             |
| 2026-12-18 | Added Primary’s interview on quantum representation learning to News and the homepage with links to the article and preprint.                                               | Formatting, Astro check and 15-page build passed with font warnings. WebKit with cached fonts verified links, metadata, dates, filters and zero overflow on desktop and mobile in both themes.                                        | Deployed in `aa5ccfb`. Pages run `50354841816`.             |
| 2026-12-18 | Reworded the interview to lead with the Primary team. Documented the preference for leading with the outlet, host or institution in News.                                   | Formatting, Astro check and 15-page build passed. Verified the revised text, links, filters, metadata and zero overflow in eight WebKit views on Home and News.                                                                       | Deployed in `3e08fd7`. Pages run `50356170683`.             |
| 2026-12-19 | Added the Wilson loop note to Notes, fixed two external figure references and limited research note commits to web inputs.                                                  | Formatting, Astro check, 16-page build with font warnings, 22 WebKit views with cached fonts. Verified 343 math spans, 5 figures, 84 table cells, 7 DOIs, metadata, filters, anchors, sitemap and no overflow.                        | Deployed in `2e5f675`. Pages run `50535277574`.             |
| 2026-12-19 | Updated the Wilson loop note to v2, restored the Hermitian term in section 2 and removed duplicate same-day dates.                                                          | Formatting, Astro check, 16-page build with font warnings, 28 WebKit views with cached fonts, 421 math expressions, 7 figures, 3 tables, 9 DOIs and 202 derivative checks.                                                            | Deployed in `32e0c01`. Pages run `50553194224`.             |
| 2026-12-20 | Updated the SU3_QSTH note to the corrected v2 with the original title, URL and posting date. Added the Hall response and spin-orbit results.                                | Formatting, Astro check, 16-page build with font warnings and 32 WebKit views with cached fonts passed. Matched 513 math expressions, 9 figures, 35 table cells, 8 DOIs and all anchors to the source.                                | Deployed in `bfea063`. Pages run `50646516306`.             |

## Milestones

| Commit    | Decision or change                                                                                                     |
| --------- | ---------------------------------------------------------------------------------------------------------------------- |
| `7116b6a` | Launched the initial Astro professional website.                                                                       |
| `d179db9` | Reworked the homepage from a loud portfolio hero into a quieter identity page.                                         |
| `e5e9369` | Unified subpage typography, spacing, editorial rows, and detail-page hierarchy.                                        |
| `6a1a935` | Removed all public Work/Writing entry points; added noindex and sitemap exclusions while retaining source.             |
| `e3d8a28` | Replaced public personal GitHub links with LinkedIn.                                                                   |
| `ac3d032` | Renamed the Research concept to Publications.                                                                          |
| `d996dcd` | Moved the canonical route to `/publications/`; removed `/research/` without a redirect.                                |
| `d6fb6b4` | Simplified the homepage visual name to `Ryan Hou`.                                                                     |
| `530a391` | Updated public identity to `Ryan (Junpeng) Hou` and `Interdisciplinary Researcher`; refined appointment copy.          |
| `358f699` | Removed the internal design maxim from the public footer.                                                              |
| `c580e82` | Reframed the cross-domain narrative away from switching tracks.                                                        |
| `0964f8d` | Settled on the objective `Across systems and science` framing.                                                         |
| `262fe5c` | Removed the embargoed KDD distinction and featured three public editorial distinctions on the homepage.                |
| `b578f24` | Restored the KDD 2026 arXiv link.                                                                                      |
| `b48112c` | Polished the final cross-domain copy punctuation and voice.                                                            |
| `ccacbca` | Grouped homepage publications into distinct AI Systems and Quantum Technologies editorial columns.                     |
| `fa6cbbb` | Launched the News timeline and homepage summary, then refreshed featured publication details.                          |
| `c9223f7` | Launched the four-area Research overview, restored its public navigation, and expanded the curated publication record. |
| `956c55c` | Completed the Research follow-up ordering and homepage/Publications copy refinements.                                  |
| `769ee60` | Published the official ACM links for two KDD papers and added OptiDiff to Publications and the homepage.               |
| `f1f066d` | Published the KDD 2026 Best Paper Runner-Up distinction and its sourced News announcement.                             |
| `bce5ea1` | Updated the homepage display name and added the official KDD 2026 awards source.                                       |
| `3961f4a` | Published third-party Pin-SCALE coverage with Chinese WeChat and English GitHub source links.                          |
| `d46c782` | Published the upcoming Pinterest ML Day 2026 talk announcement and official registration link.                         |
| `673c956` | Published Weight Coding media coverage on Home and News.                                                               |
| `5e21735` | Featured Weight Coding after the KDD paper on Home and Publications.                                                   |
| `5245742` | Launched Research Notes with topic filters and the SU3_QSTH HTML reader.                                               |
| `2e5f675` | Published the biorthogonal Wilson loop note and restricted research note staging to web inputs.                        |
| `32e0c01` | Revised the Wilson loop note with the Rui and Song examples and the full section 2 connection.                         |
| `bfea063` | Published SU3_QSTH v2 with Hall transport, spin-orbit coupling and boundary tests.                                     |

## Current test baseline

The SU3_QSTH revision in `bfea063` was verified on December 20, 2026.

- Pages run `50646516306` passed build and deploy. CI reported zero Astro
  diagnostics across 33 files and generated 16 pages with eight site fonts.
- The deployed source tree matched the tested checkout. The live Notes index
  placed the revision first. The reader retained the original title and date
  and showed the December 20 update, eleven sections and nine figures.

### Wilson loop v2

Wilson loop v2 in `32e0c01` was verified on December 19, 2026.

- The remote tree matched the tested checkout based on `2e5f675`. Pages run
  `50553194224` passed build and deploy with zero Astro diagnostics across
  33 files, eight site fonts and 16 generated pages.
- The live index showed the Rui preview. The reader showed one updated date,
  the corrected formula, 421 math expressions, 17 numbered equations, seven
  loaded images, three tables and nine DOI links. Canonicals and robots tags
  matched both pages. All fragment targets resolved.
- The original v2 package stayed local and unchanged. The web TeX restores
  the Hermitian term in section 2. The largest discrepancy in 202 numerical
  derivative checks was below 2e-12.

### First Wilson loop release

The Wilson loop note in `2e5f675` was verified on December 19, 2026.

- Pages run `50535277574` completed both build and deploy. CI reported
  zero Astro diagnostics across 33 files and built 16 pages with eight site fonts.
- The live Notes index showed the new entry first. Following its link opened
  the reader. Verified both canonical URLs and robots tags, contents links,
  343 math expressions, 13 numbered equations, five full-size images,
  three tables and seven DOI links.
- The local project checkout still predates several releases. The release
  used an isolated checkout matching remote `3e08fd7`. The agent shell
  could not resolve GitHub. The prepared commit subsequently reached
  `main` and its remote tree matched the validated build inputs.

### Primary interview

The Primary interview update in `3e08fd7` passed both Pages jobs on
December 18, 2026 (run `50356170683`).

### Navigation label

The `3d7ed5b` navigation release was verified on 2026-12-17.

- The desktop and mobile menus show Notes. The index retains the Research
  notes heading and its canonical URL. Both live menus linked to `/notes` on
  Home and Notes. Following the link from Home opened the expected index.
- Local formatting, Astro checks and build passed with font-fetch warnings.
  WebKit with cached fonts passed all 32 desktop and mobile views across eight
  public routes in both themes, with zero horizontal overflow.
- Pages run `50226593700` completed build and deploy. CI checked 33 files
  with zero diagnostics and built 15 pages with eight site fonts.
- The local checkout predates several releases. A separate checkout of
  `5245742` kept the release scoped. The agent shell could not resolve
  GitHub, so the push command was shared with Ryan. The remote main branch
  was verified at `3d7ed5b`.

### Research Notes launch

The `5245742` Research Notes release was verified on 2026-12-17.

- Local formatting, Astro diagnostics and the 15-page build passed. Local
  font requests failed, so WebKit used cached fonts. All eight public pages
  passed light and dark checks at 1365×768 and 390×844 without horizontal
  overflow. The source comparison matched all 301 math spans, six figures
  and six DOI links. The sitemap and hidden routes passed checks.
- Pages run `50221607177` completed both build and deploy. A clean install
  and Astro check passed in CI. The build produced 15 pages, eight site
  fonts and the KaTeX fonts.
- Verified the exact introduction and both topic filters on the live index.
  The live reader displayed math, loaded six original figures and linked
  to six DOIs. Contents navigation, topic links, titles, canonical URLs and
  robots metadata passed live checks.
- The local project checkout predates several releases. This release used a
  separate checkout based on `5e21735` and a direct push to `origin/main`
  via VS Code. Check the remote head before preparing the next release.

### Earlier full-site baseline

At `f1f066d`, the following were verified successfully on 2026-08-26:

- Astro diagnostics: 29 files, 0 errors, 0 warnings, 0 hints.
- Production static build: 13 generated pages and eight self-hosted font files.
- Public route desktop and mobile layout checks at 1365x768 and 390x844.
- No horizontal overflow on checked public routes.
- Public navigation contains only Research, Publications, News, About, CV, and
  Contact.
- No public links to Work or Writing.
- `/research/` and `/publications/` are distinct canonical public routes.
- Research presents four areas with complete alt text; all four 2:1
  illustrations load successfully in responsive light and dark layouts.
- Hidden Work/Writing routes have `noindex, nofollow` and are absent from the
  sitemap.
- `/news/` shows fourteen chronological entries with working category filters,
  shareable query state, and stable anchors; the homepage shows the four newest.
- Homepage shows all eleven featured publications in AI Systems and Quantum
  Technologies groups, with one Best Paper Runner-Up label and three editorial
  distinctions.
- The KDD causal-retrieval award News entry includes the official public
  distinction and links to Pinterest Engineering, Xianxing Zhang, and Sai Xiao.
- KDD 2026 causal retrieval links to
  `https://dl.acm.org/doi/10.1145/3770855.3818355` on both the homepage and
  Publications page; PinEqualizer links to
  `https://dl.acm.org/doi/10.1145/3770855.3818461`; and the 2025 Physical
  Review E feature links to
  `https://doi.org/10.1103/9vbb-h73q`.
- That release's verified Pages run was `33045603832`; both `build` and `deploy`
  completed successfully for `f1f066d`, and the updated content was verified on
  `https://rhou.org`.

## Deployment behavior and logs

Every push to `main` triggers `.github/workflows/deploy.yml`:

1. checkout;
2. setup Node.js 22;
3. `npm ci`;
4. `npm run build`;
5. upload `dist` as the Pages artifact;
6. deploy to GitHub Pages.

GitHub currently emits non-blocking warnings that several pinned actions still
target the deprecated Node.js 20 action runtime and are being forced onto Node 24. Builds and deployments pass, but future maintenance should upgrade the
action versions when compatible releases are available.

## Known issue log

### Local Astro caches are owned by root

The checkout's `.astro`, `node_modules/.astro`, and `node_modules/.vite`
directories are currently owned by `root`. A normal user process can therefore
fail with `EACCES` while Astro refreshes content or Vite dependency caches. The
2026-08-15 sanity check avoided changing those existing directories by running
diagnostics and the production build from an isolated copy. This is a local
filesystem-ownership issue, not a source or production-build failure; restore
the cache-directory ownership or recreate those disposable caches before
relying on in-place checks from a normal shell.

### Favicon differs between localhost and production

Observed behavior: localhost can show the intended favicon while some browsers
show a black block for `rhou.org`.

Verified facts:

- `rhou.org` returns the favicon assets with HTTP 200.
- Production SVG, PNG, and ICO files were byte-for-byte identical to the local
  files when checked.
- `favicon.svg` contains an `RH` mark with light/dark media styling.
- PNG and ICO fallbacks contain a different three-bar mark.
- Favicon caching is domain-specific and can outlive normal HTTP asset caching.

Likely cause: a combination of cached domain favicon state and browsers choosing
different icon candidates. The user chose to defer the issue and discarded an
experimental replacement icon set. Future work should unify all formats first,
then change filenames or add a version query to every icon and manifest URL.

### Resolved KDD distinction embargo

The KDD 2026 causal-retrieval distinction was publicly announced in August
2026 as `Best Paper Runner-Up` in the Applied Data Science Track. Current public
copy uses that wording. The former internal wording `2nd Best Paper` remains
superseded; old commit and Actions history were not rewritten.
