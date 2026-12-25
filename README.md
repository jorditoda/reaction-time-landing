# Web de l'app

Pàgines estàtiques en castellà (`/`), català (`/ca/`) i anglès (`/en/`), amb la política de privacitat en cada idioma.

    node src/build.mjs

El resultat és a `dist/`, a punt per pujar a qualsevol allotjament. No cal instal·lar res més que Node.

## Què cal omplir a `config.json`

| Camp | Què és | Si és buit |
| --- | --- | --- |
| `siteUrl` | Adreça final, p. ex. `https://exemple.web.app` | No es generen `sitemap.xml`, `canonical` ni `hreflang` |
| `playUrl` | Enllaç de Google Play | El botó diu «Pròximament» |
| `developerName` | Nom del desenvolupador, igual que a Google Play | Surt marcat com a pendent |
| `contactEmail` | Correu públic de contacte | Surt marcat com a pendent |
| `adsAndAnalytics` | `true` quan l'app porti AdMob i Firebase; canvia la política i la pregunta dels anuncis | Amb `false`, textos sense anuncis ni analítiques |
| `online` | `true` quan l'app porti les partides en línia (1.3.0); afegeix l'apartat a la política | La política no en parla |
| `admobPublisherId` | `pub-…` d'AdMob | No es genera `app-ads.txt` |
| `privacyDate`, `termsDate` | Data de l'última versió de la política i dels termes | |

El programa avisa de tot el que falta.

## Publicació

Cada canvi a `master` es publica sol a GitHub Pages (`.github/workflows/pages.yml`). Si a la política li falta el nom o el correu, la publicació s'atura.

La primera vegada, a Settings > Pages: Source, «GitHub Actions»; Custom domain, `reactiontime.yapplic.com`. Després, al DNS de yapplic.com, un registre CNAME `reactiontime` cap a `jorditoda.github.io`.

## Textos i dibuixos


- Textos: `src/texts.mjs` i `src/privacy.mjs`, `src/privacy-basic.mjs` i `src/terms.mjs`. Dibuixos: `src/art.mjs`. Estils: `static/style.css`.
- Lletres: Lilita One i Nunito, amb llicència OFL, servides des de la mateixa web.

Per tenir una còpia de revisió en un sol fitxer: `node tools/preview.mjs` (després de generar `dist/`).

## Activar la versió amb anuncis

Quan es publiqui l'app 1.2.0, a `config.json`: `adsAndAnalytics` a `true`, i `privacyDate` i `termsDate` amb la data d'aquell dia. Abans, comprova que la retenció de Google Analytics sigui de 2 mesos.

## Activar les partides en línia

La pàgina `/r/` rep els enllaços dels reptes i de les partides privades i obre l'app. Ha d'estar publicada abans de l'app 1.3.0. El text és a `src/invite.mjs`.

Quan es publiqui la 1.3.0, a `config.json`: `online` a `true` i `privacyDate` amb la data d'aquell dia. Demana que `adsAndAnalytics` ja sigui `true`.
