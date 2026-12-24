// Ajunta les nou pàgines de dist/ en un sol fitxer, preview.html, per revisar-les sense allotjament.
import { readFileSync, writeFileSync } from 'node:fs';
import { texts } from '../src/texts.mjs';
const d = new URL('../dist/', import.meta.url);
const read = p => readFileSync(new URL(p, d), 'utf8');
const css = read('style.css').replace(/url\((fonts\/[^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${readFileSync(new URL(f, d)).toString('base64')})`);
const pages = Object.values(texts).flatMap(t => [[t.lang, t.path], [`${t.lang}-${t.privacyPath.split('/').at(-2)}`, t.privacyPath], [`${t.lang}-${t.termsPath.split('/').at(-2)}`, t.termsPath]]);
const base = 'https://x/';
const body = pages.map(([id, path], i) => {
  const html = read(path + 'index.html').match(/<body>([\s\S]*)<\/body>/)[1]
    .replace(/<a class="skip"[^\n]*\n/, '').replace(/<script[\s\S]*?<\/script>/, '').replace('id="main"', '')
    .replaceAll('"rh"', `"rh${i}"`).replaceAll('url(#rh)', `url(#rh${i})`)
    .replace(/href="([^"]*)"/g, (all, h) => {
      const u = new URL(h, base + path);
      if (!u.href.startsWith(base)) return all;
      return `href="${u.hash || '#' + pages.find(p => p[1] === u.pathname.slice(1))[0]}"`;
    });
  return `<div class="page" data-page="${id}" lang="${id.slice(0, 2)}"${i ? ' hidden' : ''}>${html}</div>`;
}).join('\n');
writeFileSync(new URL('../preview.html', import.meta.url), `<!DOCTYPE html>
<html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Web del test de reflexos</title>
<meta name="claude:search" content="Preview of a small website for an Android reaction time game, in Spanish, Catalan and English, with a privacy policy and terms in each language. The viewer switches language and page from the header and footer. Bright top-down race track look with start lights that turn green and a blue race car. Landing page, app website, privacy policy.">
<style>${css}
[hidden]{display:none!important}</style></head><body>
${body}
<script>{
const pages = [...document.querySelectorAll('.page')];
const show = () => {
  const h = decodeURIComponent(location.hash.slice(1));
  const target = h && document.getElementById(h);
  const page = pages.find(p => p.dataset.page === h || (target && p.contains(target))) || pages[0];
  for (const p of pages) p.hidden = p !== page;
  target ? target.scrollIntoView() : scrollTo({ top: 0, behavior: 'instant' });
};
addEventListener('hashchange', show);
show();
}</script></body></html>`);
