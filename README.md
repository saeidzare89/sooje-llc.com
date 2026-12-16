# sooje-llc.com

The website of Sooje LLC, a Pennsylvania company that builds focused apps.

## Build and preview

Needs only Node.js (no packages to install).

    node build.js     # writes the finished site into public/
    node serve.js     # preview at http://localhost:5183

`public/` is generated, so it is not kept in git. Never edit it by hand.

## Where things live

| Change | Edit |
|---|---|
| An app's name, colour, words, drawings, links, stage | `src/build/apps.js` |
| The home page and the app pages' layout | `build.js` |
| The philosophy run (Suji's sleigh) | `src/build/sleigh.js` and the run block in `src/assets/site.js` |
| Styles and motion | `src/assets/site.css` (home and app pages), `src/assets/pages.css` (privacy, terms, support) |
| Privacy, terms, support, Yutari's legal pages | `src/pages/` (copied as they are) |
| App icons, logo | `src/assets/img/` (`dot-*.png` are the round icons under the apps slider) |
| Fonts | `src/assets/fonts/` and `src/assets/fonts.css`: Outfit and Inter, served from this site |

Adding an app: add it to `src/build/apps.js`, put its icon in `src/assets/img/<id>.png`
and a round `dot-<id>.png`, then build. The home page, slider, progress line, app page and
sitemap pick it up. Never write a fixed number of apps in the text: the list changes.

## Publishing

The site is hosted on GitHub Pages. `.github/workflows/deploy.yml` builds and publishes it
on every push to `main`; nothing else is needed. To move to another static host, use:

- Build command: `node build.js`
- Output folder: `public`

The public contact address is `support@sooje-llc.com`.

## Fonts

Outfit (headings) and Inter (text) are served from the site itself, so pages make no requests to
Google or any other font service. Both are under the SIL Open Font License 1.1
(`src/assets/fonts/Outfit-OFL.txt`, `src/assets/fonts/Inter-OFL.txt`).
