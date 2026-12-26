// Política per a la versió de l'app sense AdMob ni Firebase (config.json: "adsAndAnalytics": false).
// Les seccions comunes (mòbil, drets, menors i web) surten de privacy.mjs.
const G = 'https://policies.google.com/privacy';
const APPLE = 'https://www.apple.com/legal/privacy/';

export const basic = {
  es: s => ({
    summary: ['Tus tiempos se guardan en tu móvil.', 'No hay cuentas: no pedimos nombre ni correo.', 'La app no tiene anuncios ni analíticas, y no nos envía datos.'],
    sections: [s[0],
      ['Datos que recogemos', `<p>Ninguno. La app no nos envía datos ni los comparte con otras empresas. Tampoco pide tu ubicación, tus contactos, tus fotos ni acceso al micrófono o a la cámara.</p><p>Google Play y el App Store sí tratan datos cuando descargas, actualizas o valoras la app, según la política de privacidad de <a href="${G}">Google</a> o de <a href="${APPLE}">Apple</a>. A nosotros nos muestran las valoraciones públicas, estadísticas en conjunto e informes de errores, sin tu nombre ni tu correo, salvo el nombre público de tu reseña.</p>`],
      ['Seguridad', `<p>Los tiempos se guardan en el espacio privado de la app, al que las demás aplicaciones no tienen acceso.</p>`],
      ['Cuánto tiempo se guardan', `<ul><li><b>En tu móvil:</b> hasta que borres los datos de la app o la desinstales.</li><li><b>En las copias de seguridad de tu iPhone o iPad:</b> hasta que las borres.</li><li><b>Correos que nos envíes:</b> el tiempo necesario para responderte.</li></ul>`],
      ['Cómo borrar tus datos', `<ul><li><b>En Android:</b> desinstala la app o ve a Ajustes, Aplicaciones, y borra sus datos.</li><li><b>En iPhone o iPad:</b> elimina la app. Si tienes copias de seguridad, borra también la copia.</li><li><b>Correos que nos hayas enviado:</b> pídenos que los borremos en {mail}.</li></ul>`],
      s[7], s[8], s[9],
      ['Cambios', `<p>Si añadimos anuncios o analíticas, actualizaremos antes esta política y la app te pedirá permiso donde haga falta. Publicaremos aquí cada versión nueva con su fecha.</p>`]],
  }),
  ca: s => ({
    summary: ['Els teus temps es guarden al teu mòbil.', 'No hi ha comptes: no demanem nom ni correu.', 'L’app no té anuncis ni analítiques, i no ens envia dades.'],
    sections: [s[0],
      ['Dades que recollim', `<p>Cap. L’app no ens envia dades ni les comparteix amb altres empreses. Tampoc no demana la teva ubicació, els contactes, les fotos ni accés al micròfon o a la càmera.</p><p>Google Play i l’App Store sí que tracten dades quan baixes, actualitzes o valores l’app, segons la política de privacitat de <a href="${G}">Google</a> o d’<a href="${APPLE}">Apple</a>. A nosaltres ens mostren les valoracions públiques, estadístiques en conjunt i informes d’errors, sense el teu nom ni el teu correu, tret del nom públic de la teva ressenya.</p>`],
      ['Seguretat', `<p>Els temps es guarden a l’espai privat de l’app, al qual les altres aplicacions no tenen accés.</p>`],
      ['Quant de temps es guarden', `<ul><li><b>Al teu mòbil:</b> fins que esborris les dades de l’app o la desinstal·lis.</li><li><b>A les còpies de seguretat del teu iPhone o iPad:</b> fins que les esborris.</li><li><b>Correus que ens enviïs:</b> el temps necessari per respondre’t.</li></ul>`],
      ['Com esborrar les teves dades', `<ul><li><b>A Android:</b> desinstal·la l’app o ves a Configuració, Aplicacions, i esborra’n les dades.</li><li><b>A l’iPhone o l’iPad:</b> elimina l’app. Si tens còpies de seguretat, esborra també la còpia.</li><li><b>Correus que ens hagis enviat:</b> demana’ns que els esborrem a {mail}.</li></ul>`],
      s[7], s[8], s[9],
      ['Canvis', `<p>Si hi afegim anuncis o analítiques, actualitzarem abans aquesta política i l’app et demanarà permís on calgui. Publicarem aquí cada versió nova amb la data.</p>`]],
  }),
  en: s => ({
    summary: ['Your times are saved on your phone.', 'There are no accounts: we don’t ask for your name or email.', 'The app has no ads or analytics, and sends us no data.'],
    sections: [s[0],
      ['Data we collect', `<p>None. The app doesn’t send us data or share it with other companies. It doesn’t ask for your location, your contacts, your photos or access to the microphone or camera either.</p><p>Google Play and the App Store do process data when you download, update or rate the app, under <a href="${G}">Google’s</a> or <a href="${APPLE}">Apple’s</a> privacy policy. They show us public reviews, combined statistics and crash reports, without your name or email, except for the public name on your review.</p>`],
      ['Security', `<p>Your times are kept in the app’s private storage, which other apps can’t access.</p>`],
      ['How long it is kept', `<ul><li><b>On your phone:</b> until you clear the app’s data or uninstall it.</li><li><b>In your iPhone or iPad backups:</b> until you delete them.</li><li><b>Emails you send us:</b> as long as we need to answer you.</li></ul>`],
      ['How to delete your data', `<ul><li><b>On Android:</b> uninstall the app or go to Settings, Apps, and clear its data.</li><li><b>On iPhone or iPad:</b> delete the app. If you have backups, delete the backup too.</li><li><b>Emails you’ve sent us:</b> ask us to delete them at {mail}.</li></ul>`],
      s[7], s[8], s[9],
      ['Changes', `<p>If we add ads or analytics, we’ll update this policy first and the app will ask for your permission where required. We’ll publish each new version here with its date.</p>`]],
  }),
};
