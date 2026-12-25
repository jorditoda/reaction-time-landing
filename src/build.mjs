import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { texts } from './texts.mjs';
import { privacy } from './privacy.mjs';
import { basic } from './privacy-basic.mjs';
import { terms, termsAds } from './terms.mjs';
import { online } from './privacy-online.mjs';
import { invitePage } from './invite.mjs';
import * as art from './art.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const cfg = JSON.parse(readFileSync(join(root, 'config.json'), 'utf8'));
const site = cfg.siteUrl.replace(/\/+$/, '');
// La política sense anuncis diu que l'app no envia res: amb partides en línia seria mentida.
if (cfg.online && !cfg.adsAndAnalytics) throw new Error('config.json: "online" necessita "adsAndAnalytics".');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const all = Object.values(texts);
const icon = art.icon.replace('<svg ', '<svg aria-hidden="true" ');

const pending = {
  es: ['nombre pendiente', 'correo pendiente'], ca: ['nom pendent', 'correu pendent'], en: ['name pending', 'email pending'],
};

// up: camí relatiu fins a l'arrel. kind: 'path' (portada), 'privacyPath' o 'termsPath'.
function shell(t, kind, up, title, description, main) {
  const url = x => `${site}/${x[kind]}`;
  const seo = site ? `<link rel="canonical" href="${url(t)}">
${all.map(x => `<link rel="alternate" hreflang="${x.lang}" href="${url(x)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url(texts.es)}">
<meta property="og:url" content="${url(t)}">
<meta property="og:image" content="${site}/share.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">` : '';
  const home = up + t.path || './';
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
${seo}
<meta name="theme-color" content="#20232b">
<link rel="icon" href="${up}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}icon-180.png">
<link rel="preload" href="${up}fonts/lilita-one.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}style.css">
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="top"><div class="wrap">
<a class="brand" href="${home}">${icon.replaceAll('"r"', '"rh"').replace('url(#r)', 'url(#rh)')}<span>${t.app}</span></a>
<nav class="sect" aria-label="${t.mainNav}" style="display:flex;gap:26px"><a href="${home}#${t.howId}">${t.how}</a><a href="${home}#${t.faqId}">${t.faq}</a></nav>
<nav class="langs" aria-label="${t.langNav}">${all.map(x => `<a href="${up + x[kind] || './'}" lang="${x.lang}" hreflang="${x.lang}"${x === t ? ' aria-current="page"' : ''}>${x.label}</a>`).join('')}</nav>
</div></header>
${main}
<footer><div class="wrap"><span>${t.app}</span>${kind === 'path' ? '' : `<a href="${home}">${t.home}</a><a href="${t.moreUrl}">${t.more}</a>`}<a href="${up}${t.termsPath}">${t.terms}</a><a href="${up}${t.privacyPath}">${t.privacy}</a></div></footer>
</body>
</html>
`;
}

function landing(t) {
  const up = t.path ? '../' : '';
  const cta = cfg.playUrl ? `<a class="btn" href="${esc(cfg.playUrl)}">${t.play}</a>` : `<span class="btn soon">${t.soon}</span>`;
  const ld = { '@context': 'https://schema.org', '@type': 'MobileApplication', name: t.app, description: t.description, operatingSystem: 'Android', applicationCategory: 'GameApplication', inLanguage: ['es', 'ca', 'en'], offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, ...(cfg.playUrl && { installUrl: cfg.playUrl }) };
  return shell(t, 'path', up, t.title, t.description, `<main id="main">
<section class="hero"><div class="wrap">
<div class="say"><h1>${t.h1}</h1><p>${t.lead}</p>${cta}<p>${t.facts}</p></div>
<div class="track">${art.hero(t)}</div>
</div></section>
<section class="band how" id="${t.howId}"><div class="wrap">
<h2>${t.how}</h2>
<ol class="steps">${t.steps.map(([k, h, p]) => `<li>${art.screen(k, t)}<h3>${h}</h3><p>${p}</p></li>`).join('\n')}</ol>
<p class="note">${t.note}</p>
</div></section>
<section class="band duel" id="${t.duel.id}"><div class="wrap">
${art.duel(t)}
<div><h2>${t.duel.title}</h2><p>${t.duel.text}</p>
<ul>${t.duel.formats.map(f => `<li>${f}</li>`).join('')}</ul>
<h2>${t.modes.title}</h2>
<dl>${t.modes.list.map(([n, x]) => `<div><dt>${n}</dt><dd>${x}</dd></div>`).join('')}</dl><p>${t.modes.note}</p></div>
</div></section>
<section class="band colors"><div class="wrap">
<h2>${t.colors}</h2><p>${t.colorsText}</p>
<ul>${Object.keys(art.CARS).map(c => `<li>${art.oneCar(c)}${t.colorNames[c]}</li>`).join('')}</ul>
</div></section>
<section class="band faq" id="${t.faqId}"><div class="wrap">
<h2>${t.faq}</h2>
<dl>${t.qa.map(([q, r, noAds]) => [q, cfg.adsAndAnalytics ? r : noAds ?? r]).map(([q, r]) => `<div><dt>${q}</dt><dd>${r}</dd></div>`).join('\n')}</dl>
</div></section>
<section class="band end"><div class="wrap"><h2>${t.end}</h2>${cta}<a class="more" href="${t.moreUrl}">${t.more}</a></div></section>
</main>
<script type="application/ld+json">${JSON.stringify(ld).replaceAll('<', '\\u003c')}</script>`);
}

function policy(t) {
  let full = privacy[t.lang];
  if (cfg.online) {
    const { summary, section } = online[t.lang];
    full = { ...full, summary: [...full.summary, summary], sections: full.sections.toSpliced(2, 0, section) };
  }
  return legal(t, 'privacyPath', t.privacy, cfg.privacyDate, cfg.adsAndAnalytics ? full : { ...full, ...basic[t.lang](full.sections) });
}

function legal(t, kind, title, day, p) {
  const up = '../'.repeat(t[kind].split('/').length - 1);
  const [noName, noMail] = pending[t.lang];
  const date = new Date(day + 'T12:00:00Z').toLocaleDateString(t.lang === 'en' ? 'en-GB' : t.lang, { day: 'numeric', month: 'long', year: 'numeric' });
  const [ads, adsNote] = cfg.adsAndAnalytics ? termsAds[t.lang] : ['', ''];
  const fill = s => s.replaceAll('{adsNote}', adsNote).replaceAll('{ads}', ads).replaceAll('{app}', t.app).replaceAll('{date}', date)
    .replaceAll('{privacy}', `<a href="${up}${t.privacyPath}">${t.privacy.toLowerCase()}</a>`)
    .replaceAll('{dev}', cfg.developerName ? esc(cfg.developerName) : `<mark>${noName}</mark>`)
    .replaceAll('{mail}', cfg.contactEmail ? `<a href="mailto:${esc(cfg.contactEmail)}">${esc(cfg.contactEmail)}</a>` : `<mark>${noMail}</mark>`);
  return shell(t, kind, up, `${title} | ${t.app}`, p.description, `<main id="main" class="band legal"><div class="wrap">
<h1>${title}</h1><p class="date">${fill(p.updated)}</p><p>${fill(p.intro)}</p>
<ul class="sum">${p.summary.map(s => `<li>${s}</li>`).join('')}</ul>
${p.sections.map(([h, b]) => `<h2>${h}</h2>${fill(b)}`).join('\n')}
</div></main>`);
}

const out = (path, body) => { const f = join(dist, path); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, body); };
rmSync(dist, { recursive: true, force: true });
cpSync(join(root, 'static'), dist, { recursive: true });
for (const t of all) { out(t.path + 'index.html', landing(t)); out(t.privacyPath + 'index.html', policy(t)); out(t.termsPath + 'index.html', legal(t, 'termsPath', t.terms, cfg.termsDate, terms[t.lang])); }
out('icon.svg', art.icon);
out('r/index.html', invitePage({ icon, playUrl: cfg.playUrl, site, esc }));
out('robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`);
if (site) out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.flatMap(t => [t.path, t.privacyPath, t.termsPath]).map(p => `<url><loc>${site}/${p}</loc></url>`).join('\n')}\n</urlset>\n`);
if (cfg.admobPublisherId) out('app-ads.txt', `google.com, ${cfg.admobPublisherId}, DIRECT, f08c47fec0942fa0\n`);

for (const [k, why] of [['siteUrl', 'sense sitemap, canonical ni hreflang'], ['playUrl', 'el botó diu «Pròximament»'], ['developerName', 'política incompleta'], ['contactEmail', 'política incompleta'], ['admobPublisherId', 'sense app-ads.txt']]) if (!cfg[k]) console.warn(`Avís: falta ${k} a config.json (${why}).`);
console.log('Fet: dist/');
if (process.argv.includes('--publish') && !(cfg.developerName && cfg.contactEmail)) {
  console.error('No es publica: la política de privacitat té dades pendents.');
  process.exit(1);
}
