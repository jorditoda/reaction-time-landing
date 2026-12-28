// Pàgina /r/: on porten els enllaços que es comparteixen des de l'app. És la mateixa per a tothom i
// canvia segons l'adreça (?t=231&m=pro, un repte; ?d=ABC234, una partida privada) i l'idioma del navegador.
// Les regles de l'adreça han de coincidir amb lib/online/invite.dart, a l'app.
const PACKAGE = 'com.yapplic.reactiontime';

const words = {
  es: {
    title: '¿Me superas? | Test de reflejos: semáforo', description: 'Un reto de reflejos con un semáforo de salida. Toca cuando se ponga verde.',
    time: '¿Bajas de {ms} ms?', timeText: 'Te han retado. Toca la pantalla cuando el semáforo se ponga verde, en el modo {mode}.',
    room: 'Te esperan para un duelo', roomText: 'Cada uno en su móvil, al mejor de 3. El código de la partida es:',
    none: 'Este enlace no es correcto', noneText: 'Pide a tu amigo que te lo vuelva a enviar.',
    open: 'Abrir en la app', install: 'Instalar la app', after: '¿Acabas de instalarla? Vuelve aquí y pulsa «Abrir en la app».',
  },
  ca: {
    title: 'Em superes? | Test de reflexos: semàfor', description: 'Un repte de reflexos amb un semàfor de sortida. Toca quan es posi verd.',
    time: 'Baixes de {ms} ms?', timeText: 'T’han reptat. Toca la pantalla quan el semàfor es posi verd, al mode {mode}.',
    room: 'T’esperen per a un duel', roomText: 'Cadascú al seu mòbil, al millor de 3. El codi de la partida és:',
    none: 'Aquest enllaç no és correcte', noneText: 'Demana al teu amic que te’l torni a enviar.',
    open: 'Obre-ho a l’app', install: 'Instal·la l’app', after: 'L’acabes d’instal·lar? Torna aquí i prem «Obre-ho a l’app».',
  },
  en: {
    title: 'Can you beat me? | Reaction Time Test: Race Start', description: 'A reflex challenge with race start lights. Tap when they turn green.',
    time: 'Can you beat {ms} ms?', timeText: 'You’ve been challenged. Tap the screen when the lights turn green, in {mode} mode.',
    room: 'Someone is waiting to duel you', roomText: 'Each on your own phone, best of 3. The match code is:',
    none: 'This link isn’t right', noneText: 'Ask your friend to send it again.',
    open: 'Open in the app', install: 'Install the app', after: 'Just installed it? Come back here and tap “Open in the app”.',
  },
};

// S'executa al navegador. Tot el que ve de l'adreça es comprova i s'escriu amb textContent.
function run(words, pkg, play) {
  const lang = navigator.languages.map(l => l.slice(0, 2)).find(l => words[l]) || 'en';
  const w = words[lang], q = new URLSearchParams(location.search), $ = id => document.getElementById(id);
  const ms = /^\d{3,4}$/.test(q.get('t')) ? +q.get('t') : 0, mode = q.get('m');
  const code = (q.get('d') || '').toUpperCase();
  document.documentElement.lang = lang;
  document.title = w.title;
  let query = '';
  if (ms >= 100 && ms <= 6000 && (mode === 'simple' || mode === 'pro')) {
    query = `t=${ms}&m=${mode}`;
    $('h').textContent = w.time.replace('{ms}', ms);
    $('p').textContent = w.timeText.replace('{mode}', mode === 'pro' ? 'Pro' : 'Simple');
  } else if (/^[A-HJ-NP-Z2-9]{6}$/.test(code)) {
    query = `d=${code}`;
    $('h').textContent = w.room;
    $('p').textContent = w.roomText;
    $('code').textContent = code;
    $('code').hidden = false;
  } else {
    $('h').textContent = w.none;
    $('p').textContent = w.noneText;
  }
  $('open').textContent = w.open;
  $('install').textContent = w.install;
  $('after').textContent = w.after;
  $('open').hidden = $('after').hidden = !query;
  // A Android, si l'app no hi és, el navegador va a la botiga.
  $('open').href = /Android/.test(navigator.userAgent)
    ? `intent://r/?${query}#Intent;scheme=reactiontime;package=${pkg};S.browser_fallback_url=${encodeURIComponent(play)};end`
    : `reactiontime://r/?${query}`;
}

export function invitePage({ icon, playUrl, site, esc }) {
  const w = words.es;
  const json = JSON.stringify(words).replaceAll('<', '\\u003c');
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<meta name="robots" content="noindex">
<title>${esc(w.title)}</title>
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(w.title)}">
<meta property="og:description" content="${esc(w.description)}">
<meta property="og:image" content="${site}/share.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#20232b">
<link rel="icon" href="../icon.svg" type="image/svg+xml">
<link rel="preload" href="../fonts/lilita-one.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../style.css">
</head>
<body class="invite">
<main>
${icon}
<h1 id="h">${esc(w.title.split(' | ')[0])}</h1>
<p id="p"></p>
<p id="code" class="code" hidden></p>
<a id="open" class="btn" href="reactiontime://r/" hidden>${esc(w.open)}</a>
<a id="install" class="install" href="${esc(playUrl)}">${esc(w.install)}</a>
<p id="after" class="after" hidden></p>
</main>
<script>(${run})(${json}, ${JSON.stringify(PACKAGE)}, ${JSON.stringify(playUrl)});</script>
</body>
</html>
`;
}
