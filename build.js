// Builds www.sooje-llc.com into public/:  node build.js
// The home page and one page per app are generated here from src/build/apps.js (app content and
// drawings) and src/build/sleigh.js (the philosophy run). Everything in src/assets and src/pages
// (styles, scripts, images, and the privacy, terms and support pages) is copied as it is.
// The logo is drawn by a pen as the page opens, the header folds into a small capsule once you
// scroll, light panels hold the company story and dark ones the apps, and the slider takes on the
// colour of the app in front. The theme is Noir: black and white, where only the apps have colour.
const fs = require('fs'), path = require('path');
const apps = require('./src/build/apps.js');
const { slope, SUJI_BIG } = require('./src/build/sleigh.js');
const SRC = path.join(__dirname, 'src'), OUT = path.join(__dirname, 'public');
const SITE = 'https://www.sooje-llc.com';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const EMAIL = 'support@sooje-llc.com';

const S = `M312,186C240,190 186,212 186,266C186,334 320,346 320,436C320,502 250,524 166,521`;
const O1o = `M394,355a208,208 0 1,0 416,0a208,208 0 1,0 -416,0Z`, O1i = `M499,355a103,103 0 1,0 206,0a103,103 0 1,0 -206,0Z`;
const O2o = `M832,355a208,208 0 1,0 416,0a208,208 0 1,0 -416,0Z`, O2i = `M937,355a103,103 0 1,0 206,0a103,103 0 1,0 -206,0Z`;
const J = `M1302,172L1410,157L1410,530C1410,640 1340,682 1250,692L1242,608C1300,598 1316,582 1316,530Z`;
const E = `M1520,364L1808,346C1808,250 1745,182 1665,182C1575,182 1518,266 1518,360C1518,462 1585,528 1682,528C1742,528 1792,500 1832,468`;
const MASK = `<mask id="cut" maskUnits="userSpaceOnUse" x="0" y="0" width="2000" height="800"><rect width="2000" height="800" fill="#fff"/><rect x="602" y="300" width="438" height="112" fill="#000"/></mask>`;
const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${MASK}<symbol id="logo" viewBox="130 125 1740 575"><path d="${S}" fill="none" stroke="currentColor" stroke-width="96"/><path mask="url(#cut)" fill-rule="evenodd" fill="currentColor" d="${O1o} ${O1i} ${O2o} ${O2i}"/><rect x="642" y="318" width="353" height="79" fill="currentColor"/><path d="${J}" fill="currentColor"/><path d="${E}" fill="none" stroke="currentColor" stroke-width="90"/></symbol></defs></svg>`;

// The hero logo: a thin pen line draws each letter, then the letters fill in and the teal bar links the two o's.
const pen = (d, i) => `<path pathLength="1" style="--i:${i}" d="${d}"/>`;
const HEROLOGO = `<svg class="hlogo" viewBox="110 105 1780 615" role="img" aria-label="sooje">
      <g class="ink" fill="currentColor"><path d="${S}" fill="none" stroke="currentColor" stroke-width="96"/><path mask="url(#cut)" fill-rule="evenodd" d="${O1o} ${O1i} ${O2o} ${O2i}"/><path d="${J}"/><path d="${E}" fill="none" stroke="currentColor" stroke-width="90"/></g>
      <rect class="lbar" x="642" y="318" width="353" height="79" fill="#1fc7cf"/>
      <g class="pen" aria-hidden="true">${[S, O1o, O1i, O2o, O2i, J, E].map(pen).join('')}</g>
    </svg>`;

const vt = n => `style="view-transition-name:${n}"`;
const ext = h => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';

function head({ title, desc, c, p }) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="noir">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0a0b0c">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="icon" href="${p}img/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="${p}site.css">
<script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window)document.documentElement.classList.add('anim')</script>
<style>:root{--c:${c}}</style>
</head>
<body>
${SPRITE}
<a class="skip" href="#main">Skip to content</a>`;
}

function header(p, links) {
  return `<header class="top"><div class="bar"><a class="brand" href="${p}index.html" aria-label="Sooje LLC, home"><svg viewBox="0 0 1740 575" aria-hidden="true"><use href="#logo"/></svg><span>LLC</span></a><nav class="nav" aria-label="Main">${links}</nav></div></header>`;
}

function footer(p) {
  return `<footer class="foot"><div class="wrap"><svg viewBox="0 0 1740 575" role="img" aria-label="sooje"><use href="#logo"/></svg><span>© 2026 Sooje LLC, a Pennsylvania limited liability company.</span><nav aria-label="Footer"><a href="${p}index.html#apps">Apps</a><a href="${p}support.html">Support</a><a href="${p}privacy.html">Privacy</a><a href="${p}terms.html">Terms</a></nav></div></footer>
<script src="${p}site.js" defer></script>
</body>
</html>
`;
}

const STAGES = [
  { k: 'build', c: '#f0a000', h: 'Building', p: 'Designed and running on our own devices.' },
  { k: 'test', c: '#1fc7cf', h: 'Testing with people', p: 'Open to invited testers, who shape what changes.' },
  { k: 'use', c: '#3ddc84', h: 'In daily use', p: 'Used every day for real work.' },
];


function home() {
  const standards = [
    ['One moment, one job', 'Each app starts from a real moment in someone’s day and does that one job well.'],
    ['Plain words, few settings', 'Screens say what they do. If a step can be skipped safely, we skip it.'],
    ['Private by default', 'No ads. Data stays on your device unless the job needs a server, and each privacy policy says exactly what leaves it.'],
    ['Works without a signal', 'Where the job allows, the app runs offline.'],
    ['Calm and readable', 'Motion only where it explains something, text that follows your system size, and controls a thumb can reach.'],
    ['Tested before it’s sold', 'Pilots, invitation-only betas and TestFlight come before any price.'],
  ];
  const two = n => String(n).padStart(2, '0');
  const nav = `<a href="#apps">Apps</a><a href="#stand">Progress</a><a href="#about">About</a><a href="#contact">Contact</a>`;
  const names = apps.map(a => a.name);
  return `${head({ title: 'Sooje LLC: focused apps, each made for one job', desc: `Sooje LLC is an independent studio building focused apps: ${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}. Its philosophy, design standards, progress and contact.`, c: 'var(--acc)', p: '' })}
${header('', nav)}
<main id="main" class="home">
  <section class="h-hero wrap">
    ${HEROLOGO}
    <h1 class="h-fade" style="--t:1.9s">Focused <span class="aw" data-cs="${apps.map(a => a.c).join(' ')}">apps</span>, <span class="tone">each made for one job.</span></h1>
    <p class="h-fade" style="--t:2.1s">Sooje LLC is an independent studio building focused apps for study, calm, cars, news, podcasts and making things.</p>
    <div class="h-fade h-ctas" style="--t:2.3s"><a class="btn" href="#apps">Meet the apps</a><a class="btn ghost" href="#contact">Write to us</a></div>
  </section>

  <div class="lt panel" id="about">
    <section class="wrap run" aria-labelledby="about-h">
      <div class="run-head">
        <div class="rh-txt">
        <p class="lbl" id="about-h">Philosophy</p>
        <p class="h-big rv">Software should do one job well, <span class="tone">then get out of the way.</span></p>
        <p class="h-sub rv" style="--d:1">We start from a real moment in someone’s day, say plainly what each screen does, and put every app in front of real people before we ask anyone to pay for it. On the way down, every app passes the same gates.</p>
        </div>
        ${SUJI_BIG}
      </div>
      ${slope(standards, two)}
    </section>
  </div>

  <section class="h-apps" id="apps" aria-labelledby="apps-h" style="--ac:${apps[0].c}">
    <div class="wrap sl-head">
      <div><p class="lbl">Apps</p><h2 id="apps-h">One job each. <span class="tone">Turn to see how.</span></h2></div>
      <div class="sl-nav"><button class="sl-btn" type="button" data-dir="-1" aria-label="Previous app">←</button><button class="sl-btn" type="button" data-dir="1" aria-label="Next app">→</button></div>
    </div>
    <div class="sl" role="region" aria-roledescription="carousel" aria-labelledby="apps-h">
      <ul class="sl-track" tabindex="0">
${apps.map((a, i) => `        <li class="sl-slide${i ? '' : ' on'}" style="--c:${a.c}" data-c="${a.c}" aria-roledescription="slide" aria-label="${i + 1} of ${apps.length}: ${a.name}"><a class="sl-card" href="apps/${a.id}.html">
          <div class="sl-copy">
            <div class="who-am"><img src="img/${a.id}.png" alt="" width="56" height="56" ${vt('icon-' + a.id)}><div><span class="nm" ${vt('name-' + a.id)}>${a.name}</span><small>${a.fam} by Sooje LLC</small></div></div>
            <h3 class="sl-h">${a.h1}</h3>
            <p class="sl-p">${a.lede}</p>
            <div class="sl-foot"><span class="status">${a.status}</span><span class="sl-go">See ${a.name} <i aria-hidden="true">→</i></span></div>
          </div>
          <div class="art" aria-hidden="true" ${vt('art-' + a.id)}>${a.art}</div>
        </a></li>`).join('\n')}
      </ul>
    </div>
    <div class="wrap"><div class="sl-dots" role="group" aria-label="Choose an app">${apps.map((a, i) => `<button type="button" class="${i ? '' : 'on'}" style="--c:${a.c}" aria-label="Show ${a.name}"${i ? '' : ' aria-current="true"'}><img src="img/dot-${a.id}.png" alt="" width="40" height="40"><span>${a.name}</span></button>`).join('')}</div></div>
  </section>

  <div class="lt panel" id="stand">
    <section class="wrap" aria-labelledby="stand-h">
      <div class="st-head"><div><p class="lbl">Progress</p><h2 id="stand-h" class="rv">Where each app <span class="tone">stands</span></h2></div><p class="rv" style="--d:1">Apps move along this line as real people use them.</p></div>
      <div class="st-track"><div class="st-rail" aria-hidden="true"><i></i></div>
${STAGES.map((s, i) => `        <div class="stn" style="--c:${s.c}" data-at="${((i + .15) / STAGES.length).toFixed(3)}"><h3>${s.h}</h3><p>${s.p}</p><div class="who">${apps.filter(a => a.stage === s.k).map(a => `<a href="apps/${a.id}.html"><img src="img/${a.id}.png" alt="" width="32" height="32">${a.name}</a>`).join('')}</div></div>`).join('\n')}
      </div>
    </section>
  </div>

  <section class="wrap h-contact" id="contact" aria-labelledby="contact-h">
    <p class="lbl">Contact</p>
    <h2 id="contact-h" class="rv">Questions, beta invitations or press? <span class="tone">Write to us.</span></h2>
    <a class="h-mail rv" style="--d:1" href="mailto:${EMAIL}">${EMAIL}</a>
    <p class="rv soft" style="--d:2">Name the app in the subject line, or see <a href="support.html">support</a> for answers and account deletion.</p>
    <button class="copy rv" style="--d:2" type="button" data-copy="${EMAIL}">Copy address</button>
  </section>

  <p class="h-facts wrap">Sooje LLC · Registered in Pennsylvania, United States · www.sooje-llc.com</p>
</main>
${footer('')}`;
}

function appPage(a, i) {
  const n = apps[(i + 1) % apps.length];
  const nav = `<a href="../index.html#apps">All apps</a><a href="../support.html">Support</a><a href="../index.html#contact">Contact</a>`;
  const privacyHref = a.privacyHref || `../privacy.html#${a.privacyId || a.id}`;
  return `${head({ title: `${a.name}: ${a.tag} · Sooje LLC`, desc: `${a.name} by Sooje LLC. ${a.one}`, c: a.c, p: '../' })}
${header('../', nav)}
<main id="main" class="app">
  <section class="ahero wrap">
    <div>
      <div class="who-am"><img src="../img/${a.id}.png" alt="" width="64" height="64" ${vt('icon-' + a.id)}><div><span class="nm" ${vt('name-' + a.id)}>${a.name}</span><small>${a.fam} by Sooje LLC</small></div></div>
      <h1 class="rv">${a.h1}</h1>
      <p class="lede rv" style="--d:1">${a.lede}</p>
      <div class="pills rv" style="--d:2"><span class="status">${a.status}</span>${a.plat.map(p => `<span class="chip">${p}</span>`).join('')}</div>
      <div class="rv h-ctas" style="--d:3">${a.ctas.map((c, k) => `<a class="btn${k ? ' ghost' : ''}" href="${c[1]}"${ext(c[1])}>${c[0]}</a>`).join('')}</div>
    </div>
    <div class="art" aria-hidden="true" ${vt('art-' + a.id)}>${a.art}</div>
  </section>

${a.feats.map((f, k) => `  <section class="feat wrap${k % 2 ? ' flip' : ''}">
    <div class="copy-side"><p class="lbl rv">${f.lbl}</p><h2 class="rv">${f.h}</h2><p class="rv" style="--d:2">${f.p}</p></div>
    <div class="rv" style="--d:1" aria-hidden="true">${f.art}</div>
  </section>`).join('\n')}

  <div class="lt panel">
    <section class="wrap" aria-labelledby="also-h">
      <h2 id="also-h" class="rv">And <span class="tone">also</span></h2>
      <div class="also">
${a.also.map((f, k) => `        <div class="rv" style="--d:${k % 3}"><p class="lbl">${f[0]}</p><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('\n')}
      </div>
      <div class="pband rv"><div><h2>${a.privacy[0]}</h2><p>${a.privacy[1]} <a href="${privacyHref}">Privacy</a></p></div><a class="btn" href="${a.band[1]}"${ext(a.band[1])}>${a.band[0]}</a></div>
    </section>
  </div>

  <div class="wrap"><a class="next" href="${n.id}.html" style="--c:${n.c}"><div><small>Next app</small><span class="nn"><img src="../img/${n.id}.png" alt="" width="56" height="56" ${vt('icon-' + n.id)}><span class="nm" ${vt('name-' + n.id)}>${n.name}</span></span></div><span class="go" aria-hidden="true">→</span></a></div>
</main>
${footer('../')}`;
}

// start from an empty public/, then copy the hand-written files and write the generated pages
fs.rmSync(OUT, { recursive: true, force: true });
const copy = (from, to) => {
  for (const f of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, f.name), b = path.join(to, f.name);
    if (f.isDirectory()) { fs.mkdirSync(b, { recursive: true }); copy(a, b); }
    else if (f.name.endsWith('.html')) fs.writeFileSync(b, fs.readFileSync(a, 'utf8').replace(/<meta name="claude:search"[^>]*>\n?/g, ''));
    else fs.copyFileSync(a, b);
  }
};
fs.mkdirSync(path.join(OUT, 'apps'), { recursive: true });
copy(path.join(SRC, 'assets'), OUT);
copy(path.join(SRC, 'pages'), OUT);
fs.writeFileSync(path.join(OUT, 'index.html'), home());
apps.forEach((a, i) => fs.writeFileSync(path.join(OUT, 'apps', a.id + '.html'), appPage(a, i)));

// search engines: every page, by its address on the live site
const pages = [];
const walk = (d, rel) => fs.readdirSync(d, { withFileTypes: true }).forEach(f => f.isDirectory() ? walk(path.join(d, f.name), rel + f.name + '/') : f.name.endsWith('.html') && pages.push(rel + f.name));
walk(OUT, '');
const loc = p => SITE + '/' + (p === 'index.html' ? '' : p);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.sort().map(p => `  <url><loc>${loc(p)}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages into ${OUT}`);
