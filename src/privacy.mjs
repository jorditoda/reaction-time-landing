// Política de privacitat. Ha de coincidir amb el que fa l'app de debò i amb el formulari
// "Seguretat de les dades" de Google Play. {dev}, {mail}, {app} i {date} surten de config.json i texts.mjs.
const G = 'https://policies.google.com/privacy';
const P = 'https://policies.google.com/technologies/partner-sites';
const a = (href, t) => `<a href="${href}">${t}</a>`;

export const privacy = {
  es: {
    description: 'Qué datos usa la app Test de reflejos: semáforo, para qué, con quién se comparten y cómo borrarlos.',
    intro: 'Esta política explica qué datos usa la app para Android «{app}» y esta página web. El responsable es {dev}. Para cualquier duda, escribe a {mail}.',
    updated: 'Última actualización: {date}',
    summary: ['Tu historial se guarda en tu móvil.', 'No hay cuentas: no pedimos nombre ni correo.', 'Google recibe datos para mostrar anuncios y medir el uso de la app.'],
    sections: [
      ['Datos que se quedan en tu móvil', `<p>La app guarda tus tiempos, tu historial, el color del coche y tus ajustes en el propio móvil. No se incluyen en las copias de seguridad de Android.</p>`],
      ['Datos que recibe Google', `<p>La app usa dos servicios de Google, que recogen datos de forma automática:</p>
<table><thead><tr><th>Servicio</th><th>Qué recoge</th><th>Para qué</th></tr></thead><tbody>
<tr><th>Google AdMob</th><td>Dirección IP, de la que se puede deducir tu zona aproximada; identificador de publicidad y otros identificadores de la app o del dispositivo; uso de la app y de los anuncios; datos de rendimiento y errores</td><td>Mostrar anuncios, medirlos y evitar fraudes</td></tr>
<tr><th>Google Analytics para Firebase</th><td>Identificador de la instalación, identificador de publicidad, modelo de móvil, versión de Android, idioma, país y sesiones; partidas empezadas, dejadas a medias y terminadas, con su tiempo o si hubo salida falsa; récords; anuncios mostrados o que no se cargaron; peticiones de valoración; pantallas que abres; color del coche e idioma que eliges, y cuántas partidas has jugado, por tramos</td><td>Saber cómo se usa la app y mejorarla</td></tr>
</tbody></table><p>No pedimos tu ubicación exacta, tus contactos, tus fotos ni acceso al micrófono o a la cámara.</p>`],
      ['Tu consentimiento', `<p>Si estás en el Espacio Económico Europeo, el Reino Unido o Suiza, la app te pregunta antes de usar tus datos para anuncios personalizados y analíticas. Esa es la base legal del tratamiento. Puedes cambiar de opinión cuando quieras en las opciones de privacidad de la app, y no afecta a lo que se hizo antes.</p><p>Si dices que no, puedes seguir jugando.</p>`],
      ['Con quién se comparten', `<p>Con Google y, para los anuncios, con los socios publicitarios que aparecen en el formulario de consentimiento. No vendemos tus datos por nuestra cuenta. Google explica ${a(P, 'cómo usa los datos de las apps que utilizan sus servicios')} y publica su propia ${a(G, 'política de privacidad')}.</p><p>Google puede tratar datos fuera de tu país, también en Estados Unidos, con las garantías que describe en su política.</p>`],
      ['Seguridad', `<p>Los datos que se envían a Google viajan cifrados. Solo el responsable de la app puede entrar en los informes, que no incluyen tu nombre ni tu correo.</p>`],
      ['Cuánto tiempo se guardan', `<ul><li><b>En tu móvil:</b> hasta que borres los datos de la app o la desinstales.</li><li><b>En Google Analytics:</b> los datos asociados a tu instalación se borran a los 2 meses. Quedan informes con totales que no te identifican.</li><li><b>En AdMob:</b> durante los plazos que fija Google en su política.</li><li><b>Correos que nos envíes:</b> el tiempo necesario para responderte.</li></ul>`],
      ['Cómo borrar tus datos', `<ul><li>Para borrar tus tiempos, desinstala la app o ve a Ajustes, Aplicaciones, y borra sus datos.</li><li>Para cambiar o eliminar el identificador de publicidad, busca «Anuncios» en los ajustes de tu móvil.</li><li>Para pedir que borremos los datos de analíticas, escribe a {mail}. Como no sabemos quién eres, quizá te pidamos el identificador de tu instalación.</li></ul>`],
      ['Tus derechos', `<p>Puedes pedir acceso a tus datos, corregirlos, borrarlos, limitar su uso, oponerte a él o recibir una copia. Escribe a {mail}. Si crees que no lo hemos resuelto bien, puedes reclamar ante la ${a('https://www.aepd.es/', 'Agencia Española de Protección de Datos')} o la autoridad de tu país.</p>`],
      ['Menores', `<p>La app no está dirigida a menores de 14 años. Si crees que un menor nos ha dado datos, escríbenos y los borraremos.</p>`],
      ['Esta página web', `<p>Esta web no usa cookies, analíticas ni anuncios. El proveedor que la aloja puede registrar datos técnicos, como la dirección IP, para que funcione y sea segura.</p>`],
      ['Cambios', `<p>Si cambiamos esta política, publicaremos aquí la nueva versión con su fecha.</p>`],
    ],
  },
  ca: {
    description: 'Quines dades fa servir l’app Test de reflexos: semàfor, per a què, amb qui es comparteixen i com esborrar-les.',
    intro: 'Aquesta política explica quines dades fan servir l’app per a Android «{app}» i aquesta pàgina web. El responsable és {dev}. Per a qualsevol dubte, escriu a {mail}.',
    updated: 'Última actualització: {date}',
    summary: ['El teu historial es guarda al teu mòbil.', 'No hi ha comptes: no demanem nom ni correu.', 'Google rep dades per mostrar anuncis i mesurar l’ús de l’app.'],
    sections: [
      ['Dades que es queden al teu mòbil', `<p>L’app guarda els teus temps, l’historial, el color del cotxe i la configuració al mateix mòbil. No s’inclouen a les còpies de seguretat d’Android.</p>`],
      ['Dades que rep Google', `<p>L’app fa servir dos serveis de Google, que recullen dades de manera automàtica:</p>
<table><thead><tr><th>Servei</th><th>Què recull</th><th>Per a què</th></tr></thead><tbody>
<tr><th>Google AdMob</th><td>Adreça IP, de la qual es pot deduir la teva zona aproximada; identificador de publicitat i altres identificadors de l’app o del dispositiu; ús de l’app i dels anuncis; dades de rendiment i errors</td><td>Mostrar anuncis, mesurar-los i evitar fraus</td></tr>
<tr><th>Google Analytics per a Firebase</th><td>Identificador de la instal·lació, identificador de publicitat, model de mòbil, versió d’Android, idioma, país i sessions; partides començades, deixades a mitges i acabades, amb el temps o si hi ha hagut sortida falsa; rècords; anuncis mostrats o que no s’han carregat; peticions de valoració; pantalles que obres; color del cotxe i idioma que tries, i quantes partides has jugat, per trams</td><td>Saber com es fa servir l’app i millorar-la</td></tr>
</tbody></table><p>No demanem la teva ubicació exacta, els contactes, les fotos ni accés al micròfon o a la càmera.</p>`],
      ['El teu consentiment', `<p>Si ets a l’Espai Econòmic Europeu, al Regne Unit o a Suïssa, l’app et pregunta abans de fer servir les teves dades per a anuncis personalitzats i analítiques. Aquesta és la base legal del tractament. Pots canviar d’opinió quan vulguis a les opcions de privacitat de l’app, i això no afecta el que s’ha fet abans.</p><p>Si dius que no, pots continuar jugant.</p>`],
      ['Amb qui es comparteixen', `<p>Amb Google i, per als anuncis, amb els socis publicitaris que surten al formulari de consentiment. No venem les teves dades pel nostre compte. Google explica ${a(P, 'com fa servir les dades de les apps que utilitzen els seus serveis')} i publica la seva pròpia ${a(G, 'política de privacitat')}.</p><p>Google pot tractar dades fora del teu país, també als Estats Units, amb les garanties que descriu a la seva política.</p>`],
      ['Seguretat', `<p>Les dades que s’envien a Google viatgen xifrades. Només el responsable de l’app pot entrar als informes, que no inclouen el teu nom ni el teu correu.</p>`],
      ['Quant de temps es guarden', `<ul><li><b>Al teu mòbil:</b> fins que esborris les dades de l’app o la desinstal·lis.</li><li><b>A Google Analytics:</b> les dades associades a la teva instal·lació s’esborren al cap de 2 mesos. En queden informes amb totals que no t’identifiquen.</li><li><b>A AdMob:</b> durant els terminis que fixa Google a la seva política.</li><li><b>Correus que ens enviïs:</b> el temps necessari per respondre’t.</li></ul>`],
      ['Com esborrar les teves dades', `<ul><li>Per esborrar els teus temps, desinstal·la l’app o ves a Configuració, Aplicacions, i esborra’n les dades.</li><li>Per canviar o eliminar l’identificador de publicitat, busca «Anuncis» a la configuració del mòbil.</li><li>Per demanar que esborrem les dades d’analítiques, escriu a {mail}. Com que no sabem qui ets, potser et demanarem l’identificador de la teva instal·lació.</li></ul>`],
      ['Els teus drets', `<p>Pots demanar accés a les teves dades, corregir-les, esborrar-les, limitar-ne l’ús, oposar-t’hi o rebre’n una còpia. Escriu a {mail}. Si creus que no ho hem resolt bé, pots reclamar davant l’${a('https://www.aepd.es/', 'Agència Espanyola de Protecció de Dades')} o l’autoritat del teu país.</p>`],
      ['Menors', `<p>L’app no està dirigida a menors de 14 anys. Si creus que un menor ens ha donat dades, escriu-nos i les esborrarem.</p>`],
      ['Aquesta pàgina web', `<p>Aquest web no fa servir galetes, analítiques ni anuncis. El proveïdor que l’allotja pot registrar dades tècniques, com l’adreça IP, perquè funcioni i sigui segur.</p>`],
      ['Canvis', `<p>Si canviem aquesta política, en publicarem aquí la versió nova amb la data.</p>`],
    ],
  },
  en: {
    description: 'What data the Reaction Time Test: Race Start app uses, why, who it is shared with and how to delete it.',
    intro: 'This policy explains what data the Android app “{app}” and this website use. The data controller is {dev}. If you have any questions, write to {mail}.',
    updated: 'Last updated: {date}',
    summary: ['Your history is saved on your phone.', 'There are no accounts: we don’t ask for your name or email.', 'Google receives data to show ads and measure how the app is used.'],
    sections: [
      ['Data that stays on your phone', `<p>The app saves your times, your history, your car color and your settings on the phone itself. They aren’t included in Android backups.</p>`],
      ['Data Google receives', `<p>The app uses two Google services, which collect data automatically:</p>
<table><thead><tr><th>Service</th><th>What it collects</th><th>Why</th></tr></thead><tbody>
<tr><th>Google AdMob</th><td>IP address, which can be used to estimate your general location; advertising ID and other app or device identifiers; how you use the app and its ads; performance and crash data</td><td>To show ads, measure them and prevent fraud</td></tr>
<tr><th>Google Analytics for Firebase</th><td>Installation ID, advertising ID, phone model, Android version, language, country and sessions; runs started, abandoned and finished, with the time or whether it was a false start; records; ads shown or that failed to load; rating requests; screens you open; the car color and language you pick, and how many runs you’ve played, in ranges</td><td>To understand how the app is used and improve it</td></tr>
</tbody></table><p>We don’t ask for your exact location, your contacts, your photos or access to the microphone or camera.</p>`],
      ['Your consent', `<p>If you’re in the European Economic Area, the United Kingdom or Switzerland, the app asks you before using your data for personalized ads and analytics. That consent is the legal basis for the processing. You can change your mind at any time in the app’s privacy options, which doesn’t affect what was done before.</p><p>If you say no, you can still play.</p>`],
      ['Who it is shared with', `<p>With Google and, for ads, with the advertising partners listed in the consent form. We don’t sell your data ourselves. Google explains ${a(P, 'how it uses data from apps that use its services')} and publishes its own ${a(G, 'privacy policy')}.</p><p>Google may process data outside your country, including in the United States, with the safeguards described in its policy.</p>`],
      ['Security', `<p>Data sent to Google is encrypted in transit. Only the app’s controller can open the reports, which don’t include your name or email.</p>`],
      ['How long it is kept', `<ul><li><b>On your phone:</b> until you clear the app’s data or uninstall it.</li><li><b>In Google Analytics:</b> data tied to your installation is deleted after 2 months. Reports with totals that don’t identify you remain.</li><li><b>In AdMob:</b> for the periods Google sets in its policy.</li><li><b>Emails you send us:</b> as long as we need to answer you.</li></ul>`],
      ['How to delete your data', `<ul><li>To delete your times, uninstall the app or go to Settings, Apps, and clear its data.</li><li>To reset or delete your advertising ID, search for “Ads” in your phone’s settings.</li><li>To ask us to delete analytics data, write to {mail}. We don’t know who you are, so we may ask for your installation ID.</li></ul>`],
      ['Your rights', `<p>You can ask to access, correct or delete your data, limit or object to its use, or receive a copy. Write to {mail}. If you think we haven’t handled it properly, you can complain to the ${a('https://www.aepd.es/', 'Spanish Data Protection Agency')} or the authority in your country.</p>`],
      ['Children', `<p>The app isn’t aimed at children under 14. If you believe a child has given us data, write to us and we’ll delete it.</p>`],
      ['This website', `<p>This website uses no cookies, analytics or ads. The company that hosts it may log technical data, such as IP addresses, to keep it running and secure.</p>`],
      ['Changes', `<p>If we change this policy, we’ll publish the new version here with its date.</p>`],
    ],
  },
};
