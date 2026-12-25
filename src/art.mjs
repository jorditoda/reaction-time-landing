// Dibuixos de l'estil "Circuit vist des de dalt".
export const CARS = {
  blue: ['#1c6bf2', '#0c3fa0'], yellow: ['#ffd02e', '#b98a00'], orange: ['#ff8a1f', '#b85300'],
  white: ['#ffffff', '#a9b0bd'], purple: ['#9a5cf0', '#5a2aa8'], black: ['#3a3f4b', '#14161b'],
};

export function car(color = 'blue') {
  const [main, dark] = CARS[color];
  return `<path d="M-34-60h68v18h-68zM-38 58h76v20h-76z" fill="#14161b" opacity=".28" transform="translate(8 8)"/>
<g fill="#1d1d24"><rect x="-44" y="-42" width="20" height="34" rx="6"/><rect x="24" y="-42" width="20" height="34" rx="6"/><rect x="-48" y="24" width="24" height="40" rx="7"/><rect x="24" y="24" width="24" height="40" rx="7"/></g>
<path d="M-40-78h80v14h-80z" fill="${dark}"/><path d="M-9-84h18l8 60 13 22v44l-8 22h-44l-8-22v-44l13-22z" fill="${main}"/><path d="M0-84h9l8 60 13 22v44l-8 22h-22z" fill="${dark}" opacity=".45"/><path d="M-40 66h80v16h-80z" fill="${dark}"/>
<ellipse cy="10" rx="13" ry="18" fill="#1d1d24"/><circle cy="12" r="10" fill="#fff"/><path d="M-9 8a10 10 0 0 1 18 0z" fill="#2b2f3a"/>`;
}

const shine = x => `<path d="M${x - 10} 120a12 12 0 0 1 14-8" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".75"/>`;
const box = `<rect x="16" y="110" width="280" height="62" rx="8" fill="#000" opacity=".22"/><rect x="6" y="88" width="288" height="66" rx="12" fill="#262a33"/><rect x="6" y="88" width="288" height="10" rx="5" fill="#4a505e"/>`;
const XS = [46, 98, 150, 202, 254];

export const gantry = color => box + XS.map(x => `<circle cx="${x}" cy="126" r="20" fill="#14161b"/><circle cx="${x}" cy="126" r="16" fill="${color}"/>${shine(x)}`).join('');

// A la portada els llums s'encenen un a un i passen a verd una sola vegada (CSS).
const gantryLive = box + XS.map((x, i) => `<circle cx="${x}" cy="126" r="20" fill="#14161b"/><circle cx="${x}" cy="126" r="16" fill="#22c55e"/><circle class="red" cx="${x}" cy="126" r="16" fill="#e8281e"/>${shine(x)}<circle class="off" style="animation-delay:${(0.5 + i * 0.5).toFixed(1)}s" cx="${x}" cy="126" r="16.5" fill="#3a3037"/>`).join('');

const RED = '#e8281e', GREEN = '#22c55e';

function track(offset = 0) {
  let s = '<rect width="300" height="620" fill="#6fb543"/>';
  for (let y = offset - 80; y < 620; y += 80) s += `<rect y="${y}" width="300" height="40" fill="#7fc552"/>`;
  s += '<rect x="46" width="208" height="620" fill="#666a72"/><rect x="150" width="104" height="620" fill="#5e626a"/><path d="M32 0h16v620h-16zM252 0h16v620h-16z" fill="#fff"/>';
  for (let y = offset - 30; y < 620; y += 60) s += `<path d="M32 ${y}h16v30h-16zM252 ${y}h16v30h-16z" fill="${RED}"/>`;
  return s;
}
const text = (x, y, size, str, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" ${extra}>${str}</text>`;
const skid = '<path d="M112 620v-190M188 620v-190" stroke="#2f3238" stroke-width="16" opacity=".55"/><path d="M78 470v70M222 450v90M150 480v80" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>';
const slot = '<path d="M92 352v-26h116v26" fill="none" stroke="#fff" stroke-width="7"/>';

export function screen(kind, t) {
  let s = '';
  if (kind === 'wait') s = track(30) + slot + `<g transform="translate(150 446)">${car()}</g>` + gantry(RED) + text(150, 246, 46, t.wait, 'fill="#fff"');
  if (kind === 'go') s = track(50) + skid + `<g transform="translate(150 362)">${car()}</g>` + gantry(GREEN) + text(150, 254, 88, t.go, 'fill="#fff"');
  if (kind === 'result') {
    s = track(10);
    for (let c = 0; c < 8; c++) for (let r = 0; r < 2; r++) s += `<rect x="${46 + c * 26}" y="${60 + r * 26}" width="26" height="26" fill="${(c + r) % 2 ? '#fff' : '#20232b'}"/>`;
    s += `<g transform="translate(150 205) scale(.8)">${car()}</g><rect x="24" y="320" width="252" height="184" rx="20" opacity=".2"/><rect x="24" y="306" width="252" height="184" rx="20" fill="#fff"/>`
      + `<text x="150" y="396" font-size="84" text-anchor="middle" fill="#20232b">243 <tspan font-size="32">ms</tspan></text>`
      + text(150, 438, 18, t.best, 'class="n" fill="#4b505c"') + text(150, 466, 18, t.gap, 'class="n" fill="#0c3fa0"')
      + `<rect x="24" y="526" width="252" height="60" rx="18" fill="#c79400"/><rect x="24" y="520" width="252" height="60" rx="18" fill="#ffd02e"/>` + text(150, 560, 30, t.again, 'fill="#20232b"');
  }
  return `<svg class="phone" viewBox="0 0 300 620" role="img" aria-label="${t.alt[kind]}">${s}</svg>`;
}

export const hero = t => `<svg viewBox="0 70 300 440" role="img" aria-label="${t.heroAlt}">${slot}
<g class="launch"><path d="M112 520v-95M188 520v-95" stroke="#2f3238" stroke-width="16" opacity=".55"/><path d="M78 440v55M222 430v70M150 455v50" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>
<g class="car"><g transform="translate(150 350)">${car()}</g></g>${gantryLive}
${text(150, 244, 44, t.wait, 'class="waiting" fill="#fff"')}${text(150, 252, 88, t.go, 'class="go" fill="#fff"')}</svg>`;

// Duel: cada persona té mig mòbil, i la meitat de dalt es veu girada.
export function duel(t) {
  const d = t.duel;
  const half = color => `<path d="M92 482v-26h116v26" fill="none" stroke="#fff" stroke-width="7"/><g transform="translate(150 536) scale(.8)">${car(color)}</g>`;
  const words = (big, small) => text(150, 408, 36, big, 'fill="#fff"') + text(150, 436, 20, small, 'fill="#fff"');
  return `<svg class="phone" viewBox="0 0 300 620" role="img" aria-label="${d.alt}">${track(20)}<g transform="rotate(180 150 310)">${half('orange')}</g><rect width="300" height="310" fill="#14161b" opacity=".6"/><g transform="rotate(180 150 310)">${words('226 ms', d.rival)}</g>${half('blue')}${words(d.win, '183 ms')}<g transform="translate(0 189)">${gantry(GREEN)}</g></svg>`;
}

export const oneCar = color => `<svg viewBox="-60 -96 120 196" aria-hidden="true"><path d="M-54-60v-30h108v30" fill="none" stroke="#fff" stroke-width="6"/>${car(color)}</svg>`;

export const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="46 46 208 208"><clipPath id="r"><rect x="46" y="46" width="208" height="208" rx="46"/></clipPath><g clip-path="url(#r)">${track(30)}<g transform="translate(150 206) scale(1.1)">${car()}</g><rect x="66" y="58" width="168" height="58" rx="14" fill="#1d1d2e"/>${[98, 150, 202].map(x => `<circle cx="${x}" cy="87" r="21" fill="#0f1014"/><circle cx="${x}" cy="87" r="17" fill="${GREEN}"/>`).join('')}</g></svg>`;

// Imatge 1200 x 630 per quan es comparteix l'enllaç. Sense text: serveix per als tres idiomes.
export const share = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#6fb543"/>${[0, 160, 320, 480].map(y => `<rect y="${y}" width="1200" height="80" fill="#7fc552"/>`).join('')}<g transform="translate(225 -170) scale(2.5)"><rect x="46" width="208" height="620" fill="#666a72"/><rect x="150" width="104" height="620" fill="#5e626a"/><path d="M32 0h16v620h-16zM252 0h16v620h-16z" fill="#fff"/>${Array.from({ length: 10 }, (_, i) => `<path d="M32 ${i * 60}h16v30h-16zM252 ${i * 60}h16v30h-16z" fill="${RED}"/>`).join('')}<g transform="translate(150 258)">${car()}</g>${gantry(GREEN)}</g></svg>`;
