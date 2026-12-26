// Termes i condicions. {dev}, {mail}, {app}, {date} i {privacy} s'omplen a build.mjs.
const PLAY = 'https://play.google.com/about/play-terms/';
const APPLE = 'https://www.apple.com/legal/internet-services/itunes/';
const EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

// Només amb "adsAndAnalytics": true a config.json.
export const termsAds = {
  es: [', en Android se mantiene con anuncios', '<p>En iPhone y iPad no hay anuncios. En Android salen entre partidas y los sirve Google. Los productos y las webs que anuncian son de otras empresas, que responden de ellos.</p>'],
  ca: [', a Android es manté amb anuncis', '<p>A l’iPhone i l’iPad no hi ha anuncis. A Android surten entre partides i els serveix Google. Els productes i els webs que anuncien són d’altres empreses, que en responen.</p>'],
  en: [', supported by ads on Android', '<p>There are no ads on iPhone and iPad. On Android, they appear between runs and are served by Google. The products and websites they advertise belong to other companies, which are responsible for them.</p>'],
};

export const terms = {
  es: {
    description: 'Condiciones de uso de la app Test de reflejos: semáforo y de su página web.',
    intro: 'Estas condiciones regulan el uso de la app «{app}», para Android, iPhone y iPad, y de esta página web, que ofrece {dev}. Al usarlas, aceptas estas condiciones. Si no estás de acuerdo, no las uses.',
    updated: 'Última actualización: {date}',
    summary: ['Puedes usar la app gratis para tu uso personal.', 'Los tiempos son para jugar: no miden tu salud ni si puedes conducir.', 'Estas condiciones no te quitan ningún derecho como consumidor.'],
    sections: [
      ['Qué ofrece la app', `<p>Es un juego que mide cuánto tardas en tocar la pantalla cuando un semáforo se pone verde. Es gratis{ads} y no necesitas crear una cuenta.</p>{adsNote}`],
      ['Qué puedes hacer', `<p>Te damos permiso para instalar la app y usarla de forma personal y no comercial. No puedes:</p><ul><li>venderla, alquilarla o publicarla como si fuera tuya;</li><li>modificarla o descompilarla, salvo en los casos en que la ley lo permite;</li><li>usarla para algo ilegal o para dañar el servicio o a otras personas.</li></ul>`],
      ['Qué significan los resultados', `<p>Los tiempos son orientativos. Dependen de tu móvil, de su pantalla y de cómo tocas. No son una prueba médica ni sirven para saber si estás en condiciones de conducir, trabajar o competir. No uses la app mientras conduces.</p>`],
      ['Edad', `<p>La app no está dirigida a menores de 14 años.</p>`],
      ['Propiedad', `<p>El nombre, los dibujos, los textos y el código de la app son de {dev} o se usan con permiso. Las partes publicadas con una licencia abierta, como los tipos de letra, siguen su propia licencia.</p>`],
      ['Cambios y disponibilidad', `<p>Podemos actualizar la app, cambiar sus funciones o dejar de ofrecerla. Tus tiempos se guardan solo en tu móvil: si desinstalas la app o cambias de móvil, puedes perderlos y nosotros no podremos recuperarlos.</p>`],
      ['Responsabilidad', `<p>Trabajamos para que la app funcione bien, pero no podemos garantizar que no tenga errores o interrupciones. En la medida en que la ley lo permite, no respondemos de los daños que vengan de un uso contrario a estas condiciones o de causas que no controlamos.</p><p>Nada de esto limita los derechos que la ley te da como consumidor ni nuestra responsabilidad cuando la ley no permite excluirla.</p>`],
      ['Google Play y App Store', `<p>La descarga de la app se rige también por las condiciones de la tienda: las de <a href="${PLAY}">Google Play</a> en Android y las de <a href="${APPLE}">Apple</a> en iPhone y iPad. En iPhone y iPad se aplica además el <a href="${EULA}">acuerdo de licencia estándar de Apple</a>.</p><p>El responsable de la app es {dev}, no Google ni Apple.</p>`],
      ['Privacidad', `<p>La {privacy} explica qué pasa con tus datos.</p>`],
      ['Ley aplicable', `<p>Se aplica la ley española. Si eres consumidor, conservas la protección de las normas obligatorias del país donde vives y puedes acudir a sus tribunales.</p>`],
      ['Cambios en estas condiciones', `<p>Si las cambiamos, publicaremos aquí la nueva versión con su fecha. Se aplicará al uso que hagas a partir de entonces.</p>`],
      ['Contacto', `<p>Para cualquier duda o reclamación, escribe a {mail}.</p>`],
    ],
  },
  ca: {
    description: 'Condicions d’ús de l’app Test de reflexos: semàfor i de la seva pàgina web.',
    intro: 'Aquestes condicions regulen l’ús de l’app «{app}», per a Android, iPhone i iPad, i d’aquesta pàgina web, que ofereix {dev}. En fer-les servir, acceptes aquestes condicions. Si no hi estàs d’acord, no les facis servir.',
    updated: 'Última actualització: {date}',
    summary: ['Pots fer servir l’app gratis per a ús personal.', 'Els temps són per jugar: no mesuren la teva salut ni si pots conduir.', 'Aquestes condicions no et treuen cap dret com a consumidor.'],
    sections: [
      ['Què ofereix l’app', `<p>És un joc que mesura quant trigues a tocar la pantalla quan un semàfor es posa verd. És gratuït{ads} i no cal crear cap compte.</p>{adsNote}`],
      ['Què pots fer', `<p>Et donem permís per instal·lar l’app i fer-la servir de manera personal i no comercial. No pots:</p><ul><li>vendre-la, llogar-la o publicar-la com si fos teva;</li><li>modificar-la o descompilar-la, tret dels casos en què la llei ho permet;</li><li>fer-la servir per a res il·legal ni per perjudicar el servei o altres persones.</li></ul>`],
      ['Què volen dir els resultats', `<p>Els temps són orientatius. Depenen del teu mòbil, de la pantalla i de com toques. No són cap prova mèdica ni serveixen per saber si estàs en condicions de conduir, treballar o competir. No facis servir l’app mentre condueixes.</p>`],
      ['Edat', `<p>L’app no està dirigida a menors de 14 anys.</p>`],
      ['Propietat', `<p>El nom, els dibuixos, els textos i el codi de l’app són de {dev} o es fan servir amb permís. Les parts publicades amb una llicència oberta, com els tipus de lletra, segueixen la seva pròpia llicència.</p>`],
      ['Canvis i disponibilitat', `<p>Podem actualitzar l’app, canviar-ne les funcions o deixar d’oferir-la. Els teus temps es guarden només al teu mòbil: si desinstal·les l’app o canvies de mòbil, els pots perdre i nosaltres no els podrem recuperar.</p>`],
      ['Responsabilitat', `<p>Treballem perquè l’app funcioni bé, però no podem garantir que no tingui errors o interrupcions. En la mesura que la llei ho permet, no responem dels danys que vinguin d’un ús contrari a aquestes condicions o de causes que no controlem.</p><p>Res d’això no limita els drets que la llei et dona com a consumidor ni la nostra responsabilitat quan la llei no permet excloure-la.</p>`],
      ['Google Play i App Store', `<p>La baixada de l’app es regeix també per les condicions de la botiga: les de <a href="${PLAY}">Google Play</a> a Android i les d’<a href="${APPLE}">Apple</a> a l’iPhone i l’iPad. A l’iPhone i l’iPad s’aplica a més l’<a href="${EULA}">acord de llicència estàndard d’Apple</a>.</p><p>El responsable de l’app és {dev}, no Google ni Apple.</p>`],
      ['Privacitat', `<p>La {privacy} explica què passa amb les teves dades.</p>`],
      ['Llei aplicable', `<p>S’aplica la llei espanyola. Si ets consumidor, conserves la protecció de les normes obligatòries del país on vius i pots anar als seus tribunals.</p>`],
      ['Canvis en aquestes condicions', `<p>Si les canviem, publicarem aquí la versió nova amb la data. S’aplicarà a l’ús que en facis a partir de llavors.</p>`],
      ['Contacte', `<p>Per a qualsevol dubte o reclamació, escriu a {mail}.</p>`],
    ],
  },
  en: {
    description: 'Terms of use for the Reaction Time Test: Race Start app and its website.',
    intro: 'These terms cover your use of the app “{app}”, for Android, iPhone and iPad, and this website, both provided by {dev}. By using them, you accept these terms. If you don’t agree, please don’t use them.',
    updated: 'Last updated: {date}',
    summary: ['You can use the app for free, for personal use.', 'Your times are for fun: they don’t measure your health or your fitness to drive.', 'These terms don’t take away any of your rights as a consumer.'],
    sections: [
      ['What the app offers', `<p>It’s a game that measures how long you take to tap the screen when the lights turn green. It’s free{ads}, and you don’t need an account.</p>{adsNote}`],
      ['What you can do', `<p>We give you permission to install the app and use it for personal, non-commercial purposes. You may not:</p><ul><li>sell it, rent it out or publish it as your own;</li><li>modify or decompile it, except where the law allows it;</li><li>use it for anything illegal or to harm the service or other people.</li></ul>`],
      ['What the results mean', `<p>Times are approximate. They depend on your phone, its screen and how you tap. They aren’t a medical test and can’t tell you if you’re fit to drive, work or compete. Don’t use the app while driving.</p>`],
      ['Age', `<p>The app isn’t aimed at children under 14.</p>`],
      ['Ownership', `<p>The app’s name, artwork, text and code belong to {dev} or are used with permission. Parts released under an open license, such as the fonts, follow their own license.</p>`],
      ['Changes and availability', `<p>We may update the app, change its features or stop offering it. Your times are saved only on your phone: if you uninstall the app or change phones, you may lose them and we won’t be able to recover them.</p>`],
      ['Liability', `<p>We work to keep the app running well, but we can’t guarantee it will be free of errors or interruptions. As far as the law allows, we aren’t liable for damage caused by use that breaks these terms or by things outside our control.</p><p>None of this limits your legal rights as a consumer, or our liability where the law doesn’t allow it to be excluded.</p>`],
      ['Google Play and App Store', `<p>Downloading the app is also covered by the store’s terms: <a href="${PLAY}">Google Play’s</a> on Android and <a href="${APPLE}">Apple’s</a> on iPhone and iPad. On iPhone and iPad, <a href="${EULA}">Apple’s standard license agreement</a> applies too.</p><p>{dev} is responsible for the app, not Google or Apple.</p>`],
      ['Privacy', `<p>The {privacy} explains what happens to your data.</p>`],
      ['Governing law', `<p>Spanish law applies. If you’re a consumer, you keep the protection of the mandatory rules of the country where you live, and you can go to its courts.</p>`],
      ['Changes to these terms', `<p>If we change them, we’ll publish the new version here with its date. It will apply to your use from then on.</p>`],
      ['Contact', `<p>For any question or complaint, write to {mail}.</p>`],
    ],
  },
};
