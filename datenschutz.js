/* APC 3.9 – Datenschutzerklärung (Deutsch und Englisch) und kurzer Hinweis «Welche Daten?» zu den Gesundheitsdaten.
   Der Text liegt im Code, damit er auch offline und vor dem Login lesbar ist. Wird er wesentlich geändert:
   DS_VERSION erhöhen (hier und in sync.js), dann bestätigen alle Familien einmal neu.
   Die Inhalte sind schon übersetzt (data-noi18n), i18n.js übersetzt sie nicht noch einmal. */
(function(){
  'use strict';
  var DS_VERSION = 1, DS_STAND = '13.12.2026';
  var MAIL = 'anmeldung.sense.9f@icloud.com';

  var DE = {
    title:'Datenschutzerklärung', close:'Schliessen', stand:'Stand ' + DS_STAND,
    intro:'Diese Datenschutzerklärung gilt für die App APC – Athlete Performance Centre. Sie folgt dem Schweizer Datenschutzgesetz (DSG).',
    blocks:[
      ['h', '1. Verantwortlich'],
      ['p', 'Verantwortlich für die Bearbeitung der Personendaten in der App APC – Athlete Performance Centre ist:'],
      ['addr', ['S.R.', 'St.Gallen', 'E-Mail: ' + MAIL]],
      ['p', 'Fragen zum Datenschutz und Gesuche (Auskunft, Löschung) bitte an diese E-Mail-Adresse.'],
      ['h', '2. Welche Daten die App bearbeitet'],
      ['p', 'Die App speichert alle Daten zuerst auf dem Gerät. Ein Teil wird für den Abgleich zwischen den Geräten der Familie in der Cloud gespeichert.'],
      ['tbl', ['Daten', 'Beispiele', 'Wo gespeichert'], [
        ['Login der Familie', 'Vorname, Name und E-Mail eines Elternteils, Passwort (verschlüsselt), Status der Freigabe, Zeitpunkt der Registrierung und der Bestätigungen', 'Cloud'],
        ['Geräte der Familie', 'Gerätename, Gerätetyp, letzter Kontakt, Prüfsumme des Geräteschlüssels (höchstens 3 Geräte)', 'Cloud'],
        ['Trainingsdaten', 'absolvierte Missionen, eigene Missionen, Trainingsstunden, Wochenplan, Matches und Turniere, Testwerte, Rekorde, Punkte und Abzeichen, Avatar, Glücksrad', 'Gerät und Cloud'],
        ['Rückmeldungen nach dem Training', 'Anstrengung, Spass, Notizen der Eltern', 'Gerät und Cloud'],
        ['Gesundheitsdaten (nur mit Einwilligung)', 'Schmerzmeldungen (Körperstelle, Stärke, Datum), Pausenmodus; Befinden im Mission Center (z. B. «Etwas müde», letzte 30 Tage); Belastung (Dauer × Anstrengung pro Einheit, von Hand angepasste Anstrengung); Vermerke zu wenig Schlaf (kurze Nächte, Phasen mit Art wie «krank» oder «Prüfungen»); daraus berechnete Belastungsampel', 'Gerät und Cloud'],
        ['PIN des Eltern-Bereichs', 'nur eine Prüfsumme, nie der PIN selbst', 'Gerät und Cloud'],
        ['Meldungen an den Support', 'Art (Fehler, Vorschlag, Frage, Idee), Bereich, Beschreibung, technische Angaben (App-Version, Gerätetyp, Betriebssystem, Bildschirm, Status Cloud-Abgleich, letzte technische Fehler der App), auf Wunsch die Login-E-Mail für die Antwort', 'E-Mail-Postfach des Betreibers'],
        ['Nur auf dem Gerät', 'Name des Spielers in der App, eigene Bilder, Coach-Aufnahmen, Musik, Spracheinstellung, Darstellung, Fehlversuche beim PIN, Liste der letzten 10 technischen Fehler', 'Gerät'],
        ['Technische Daten', 'IP-Adresse und Zeitpunkt beim Laden der App, beim Login und beim Versand von E-Mails (Bestätigung, neues Passwort)', 'Protokolle der Dienstleister']
      ]],
      ['ul', [
        'Die App erfasst keinen Standort, kein Geburtsdatum und keine Daten aus Apple Health. Schlafzeiten werden nicht erfasst, nur freiwillige Vermerke.',
        'Es gibt keine Werbung, keine Analyse-Werkzeuge und kein Tracking.',
        'Schmerzmeldungen, Befinden, Belastung und die Vermerke zu wenig Schlaf sind Gesundheitsdaten und damit besonders schützenswerte Personendaten. Ohne Einwilligung erfasst die App sie nicht.',
        'Meldungen an den Support werden nur verschickt, wenn ein Elternteil oder das Kind sie selbst in der Mail-App absendet. Die App sendet nichts automatisch.'
      ]],
      ['h', '3. Zweck und Einwilligung'],
      ['p', 'Die Daten dienen nur dem Training des Kindes in der App und der Übersicht für die Eltern.'],
      ['ul', [
        '**Login:** Zugang zur App, Freigabe durch den Betreiber, Schutz vor Missbrauch (Gerätegrenze), neues Passwort per E-Mail-Link',
        '**Trainingsdaten:** Missionen vorschlagen, Fortschritt und Berichte anzeigen, Daten zwischen den Geräten der Familie abgleichen',
        '**Gesundheitsdaten:** Überlastung vermeiden – Schmerzmodus, Belastungsampel für die Eltern, «Akku» und leichtere Empfehlungen für das Kind – und die Eltern informieren',
        '**PIN:** den Eltern-Bereich vor dem Kind schützen (Kindersicherung)',
        '**Meldungen an den Support:** Fehler finden und beheben, die App verbessern, Fragen beantworten',
        '**Keine anderen Zwecke:** keine Weitergabe zu Werbezwecken, kein Verkauf, keine Auswertung für Dritte'
      ]],
      ['p', 'Für die Gesundheitsdaten braucht es die **ausdrückliche Einwilligung** eines Elternteils. Sie wird mit einem eigenen, freiwilligen Häkchen eingeholt. Ohne Einwilligung sind «Etwas tut weh», die Befinden-Abfrage, die Vermerke zu wenig Schlaf und die Belastungsampel ausgeschaltet; die übrige App funktioniert normal. Die Einwilligung lässt sich jederzeit im Eltern-Bereich (App & Daten → Datenschutz) oder per E-Mail widerrufen. Danach werden diese Daten auf den Geräten und in der Cloud gelöscht.'],
      ['h', '4. Speicherort und Dienstleister'],
      ['p', 'Die Cloud-Daten liegen in einem Rechenzentrum in Zürich. Für den Betrieb der App setzt der Betreiber folgende Dienstleister ein. Die Schriften sind in die App eingebaut; es gibt keine Verbindung zu Google.'],
      ['tbl', ['Dienstleister', 'Aufgabe', 'Speicherort der Daten', 'Sitz des Unternehmens'], [
        ['Supabase', 'Login, Cloud-Abgleich der Trainings- und Gesundheitsdaten, E-Mails zur Bestätigung und zum neuen Passwort', 'Schweiz (Region Zürich)', 'USA'],
        ['GitHub (Microsoft)', 'Bereitstellung der App (GitHub Pages)', 'weltweit verteilt, nur technische Daten', 'USA'],
        ['Apple (iCloud Mail)', 'Empfang der Meldungen an den Support (Postfach des Betreibers)', 'gemäss Apple', 'USA']
      ]],
      ['ul', [
        'Die Trainings- und Gesundheitsdaten werden nur bei Supabase in Zürich gespeichert.',
        'Meldungen an den Support laufen zusätzlich über den E-Mail-Anbieter der Familie, mit dem sie versendet werden.',
        'Weil die Dienstleister ihren Sitz in den USA haben, ist ein Zugriff aus den USA nicht ausgeschlossen.',
        'Für Übermittlungen in die USA stützen sich die Dienstleister auf Standardvertragsklauseln (Supabase, Apple).',
        'Der Betreiber gibt keine Daten an andere Dritte weiter, ausser er ist gesetzlich dazu verpflichtet.'
      ]],
      ['h', '5. Datensicherheit'],
      ['p', 'Jede Familie sieht nur ihre eigenen Daten. Das stellt die Datenbank selbst sicher, nicht nur die App.'],
      ['ul', [
        'Verbindung zur Cloud nur verschlüsselt (HTTPS)',
        'Passwörter werden nur verschlüsselt gespeichert, auch der Betreiber kennt sie nicht',
        'Zugriff auf die Trainingsdaten nur für freigeschaltete Logins und angemeldete Geräte (Row Level Security, höchstens 3 Geräte pro Familie, geheimer Geräteschlüssel)',
        'Neues Passwort nur über einen Link an die E-Mail des Logins; der Link gilt einmal und kurze Zeit. Auf Wunsch werden dabei alle Geräte abgemeldet',
        'Die APC fragt nie per E-Mail, SMS oder Telefon nach Passwort oder PIN',
        'Eltern-Bereich mit PIN (4 Ziffern, nur als Prüfsumme gespeichert, Sperre nach 5 Fehlversuchen). Der PIN ist eine Kindersicherung, kein Schutz gegen technisch versierte Angriffe',
        'Zugang zum Dashboard nur für den Betreiber, mit eigenem Login',
        'Gesperrte Logins verlieren sofort den Zugriff auf die Cloud-Daten'
      ]],
      ['h', '6. Aufbewahrung und Löschung'],
      ['p', 'Die Daten bleiben gespeichert, solange die Familie die App nutzt.'],
      ['ul', [
        '**Konto löschen:** Auf Wunsch per E-Mail löscht der Betreiber Login und alle Cloud-Daten innert 30 Tagen',
        '**Inaktive Konten:** Nach 24 Monaten ohne Login werden Login und Cloud-Daten gelöscht; die Familie wird vorher per E-Mail informiert',
        '**Daten auf dem Gerät:** Die Familie löscht sie selbst, indem sie die App vom Home-Bildschirm entfernt oder die Website-Daten in Safari löscht',
        '**Schmerzmeldungen:** Die App behält nur die letzten 60 Meldungen; ältere werden automatisch gelöscht',
        '**Befinden:** nur die letzten 30 Tage; **von Hand angepasste Anstrengung:** höchstens 60 Tage',
        '**Technische Fehlerliste:** nur die letzten 10 Einträge, nur auf dem Gerät',
        '**Meldungen an den Support:** werden 12 Monate nach Erledigung aus dem Postfach gelöscht',
        '**Protokolle der Dienstleister:** werden von diesen nach ihren eigenen Fristen gelöscht'
      ]],
      ['h', '7. Rechte der Familien'],
      ['p', 'Eltern können ihre Rechte jederzeit per E-Mail an den Betreiber geltend machen. Der Betreiber antwortet innert 30 Tagen.'],
      ['ul', [
        '**Auskunft:** welche Daten gespeichert sind',
        '**Herausgabe:** die Daten als Datei; die App bietet dazu im Eltern-Bereich «Sicherung erstellen» und den Bericht als PDF',
        '**Berichtigung:** falsche Angaben korrigieren',
        '**Löschung:** Login und alle Cloud-Daten löschen',
        '**Widerruf:** die Einwilligung für die Gesundheitsdaten zurücknehmen, auch direkt im Eltern-Bereich',
        '**Beschwerde:** beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB)'
      ]],
      ['h', '8. Kinder'],
      ['p', 'Die App wird von Kindern und Jugendlichen zwischen 10 und 18 Jahren genutzt. Registrieren kann sich nur ein Elternteil.'],
      ['ul', [
        'Der Elternteil gibt bei der Registrierung die Einwilligungen auch für das Kind',
        'Vom Kind speichert die Cloud keinen Namen, kein Geburtsdatum und kein Bild',
        'Das Kind kann über «Idee für die App?» eine Idee per Mail-App senden. Dabei gehen nur sein Text und die technischen Angaben mit, kein Name',
        'Der Eltern-Bereich lässt sich mit einem PIN vor dem Kind schützen',
        'Die Eltern sehen alle Daten ihres Kindes im Eltern-Bereich und im Bericht'
      ]],
      ['h', '9. Änderungen'],
      ['p', 'Der Betreiber kann diese Datenschutzerklärung anpassen, wenn sich die App ändert. Bei wesentlichen Änderungen informiert die App beim nächsten Start und fragt erneut nach der Zustimmung.'],
      ['p', 'Stand: ' + DS_STAND]
    ],
    ghTitle:'Welche Gesundheitsdaten?',
    gh:[
      'Mit dieser Einwilligung speichert die APC:',
      ['Schmerzmeldungen («Etwas tut weh»: Körperstelle, Stärke, Datum) und den Pausenmodus',
       'das Befinden im Mission Center (z. B. «Etwas müde»), höchstens 30 Tage',
       'die Belastung: Dauer × Anstrengung jeder Einheit, auch von Hand angepasst',
       'freiwillige Vermerke zu wenig Schlaf (kurze Nächte, Phasen)',
       'die daraus berechnete Belastungsampel'],
      'Gespeichert wird auf dem Gerät und für den Abgleich der Familien-Geräte in der Cloud in Zürich. Niemand ausser eurer Familie sieht diese Daten.',
      'Ohne Häkchen sind diese Funktionen ausgeschaltet; die übrige App funktioniert normal. Einschalten und widerrufen geht jederzeit im Eltern-Bereich unter «App & Daten».'
    ]
  };

  var EN = {
    title:'Privacy policy', close:'Close', stand:'As of ' + DS_STAND,
    intro:'This privacy policy applies to the app APC – Athlete Performance Centre. It follows the Swiss Federal Act on Data Protection (FADP).',
    blocks:[
      ['h', '1. Controller'],
      ['p', 'The controller for the processing of personal data in the app APC – Athlete Performance Centre is:'],
      ['addr', ['S.R.', 'St.Gallen', 'Email: ' + MAIL]],
      ['p', 'Please send questions about data protection and requests (access, deletion) to this email address.'],
      ['h', '2. Which data the app processes'],
      ['p', 'The app stores all data on the device first. Part of it is stored in the cloud to sync the family\'s devices.'],
      ['tbl', ['Data', 'Examples', 'Where stored'], [
        ['Family login', 'First name, last name and email of a parent, password (encrypted), approval status, time of registration and of the confirmations', 'Cloud'],
        ['Family devices', 'Device name, device type, last contact, checksum of the device key (at most 3 devices)', 'Cloud'],
        ['Training data', 'completed missions, own missions, training hours, weekly plan, games and tournaments, test values, records, points and badges, avatar, wheel of fortune', 'Device and cloud'],
        ['Feedback after training', 'effort, fun, parents\' notes', 'Device and cloud'],
        ['Health data (only with consent)', 'pain reports (body part, intensity, date), pause mode; how the player feels in the Mission Center (e.g. «A bit tired», last 30 days); load (duration × effort per session, effort adjusted by hand); notes on little sleep (short nights, phases with a type such as «sick» or «exams»); the load traffic light calculated from them', 'Device and cloud'],
        ['PIN of the parents\' area', 'only a checksum, never the PIN itself', 'Device and cloud'],
        ['Messages to support', 'type (bug, suggestion, question, idea), area, description, technical details (app version, device type, operating system, screen, cloud sync status, the app\'s last technical errors), on request the login email for the reply', 'Operator\'s mailbox'],
        ['Device only', 'player\'s name in the app, own pictures, coach recordings, music, language setting, appearance, failed PIN attempts, list of the last 10 technical errors', 'Device'],
        ['Technical data', 'IP address and time when the app is loaded, at login and when emails are sent (confirmation, new password)', 'Service providers\' logs']
      ]],
      ['ul', [
        'The app records no location, no date of birth and no data from Apple Health. Sleep times are not recorded, only voluntary notes.',
        'There is no advertising, no analytics and no tracking.',
        'Pain reports, how the player feels, load and the notes on little sleep are health data and therefore sensitive personal data. Without consent the app does not record them.',
        'Messages to support are only sent if a parent or the child sends them in the mail app. The app never sends anything automatically.'
      ]],
      ['h', '3. Purpose and consent'],
      ['p', 'The data is used only for the child\'s training in the app and as an overview for the parents.'],
      ['ul', [
        '**Login:** access to the app, approval by the operator, protection against misuse (device limit), new password via an email link',
        '**Training data:** suggest missions, show progress and reports, sync data between the family\'s devices',
        '**Health data:** avoid overload – pain mode, load traffic light for the parents, «battery» and lighter recommendations for the child – and keep the parents informed',
        '**PIN:** protect the parents\' area from the child (child lock)',
        '**Messages to support:** find and fix bugs, improve the app, answer questions',
        '**No other purposes:** no disclosure for advertising, no sale, no analysis for third parties'
      ]],
      ['p', 'Health data requires the **explicit consent** of a parent. It is obtained with a separate, voluntary tick box. Without consent, «Something hurts», the check-in on how the player feels, the notes on little sleep and the load traffic light are switched off; the rest of the app works normally. Consent can be withdrawn at any time in the parents\' area (App & data → Privacy) or by email. The data is then deleted on the devices and in the cloud.'],
      ['h', '4. Storage location and service providers'],
      ['p', 'The cloud data is stored in a data centre in Zurich. The operator uses the following service providers to run the app. The fonts are built into the app; there is no connection to Google.'],
      ['tbl', ['Service provider', 'Task', 'Data storage location', 'Company headquarters'], [
        ['Supabase', 'login, cloud sync of training and health data, emails for confirmation and new password', 'Switzerland (Zurich region)', 'USA'],
        ['GitHub (Microsoft)', 'hosting of the app (GitHub Pages)', 'distributed worldwide, technical data only', 'USA'],
        ['Apple (iCloud Mail)', 'receiving messages to support (operator\'s mailbox)', 'as specified by Apple', 'USA']
      ]],
      ['ul', [
        'Training and health data is stored only at Supabase in Zurich.',
        'Messages to support also pass through the email provider the family uses to send them.',
        'As the service providers are based in the USA, access from the USA cannot be ruled out.',
        'For transfers to the USA, the service providers rely on standard contractual clauses (Supabase, Apple).',
        'The operator does not pass data on to other third parties unless required by law.'
      ]],
      ['h', '5. Data security'],
      ['p', 'Each family sees only its own data. The database itself ensures this, not just the app.'],
      ['ul', [
        'Connection to the cloud is always encrypted (HTTPS)',
        'Passwords are stored only in encrypted form; the operator does not know them either',
        'Access to training data only for approved logins and registered devices (row level security, at most 3 devices per family, secret device key)',
        'New password only via a link to the login email; the link works once and for a short time. On request, all devices are signed out',
        'APC never asks for a password or PIN by email, text message or phone',
        'Parents\' area with a PIN (4 digits, stored only as a checksum, locked after 5 failed attempts). The PIN is a child lock, not protection against technically skilled attacks',
        'Access to the dashboard only for the operator, with a separate login',
        'Blocked logins immediately lose access to the cloud data'
      ]],
      ['h', '6. Retention and deletion'],
      ['p', 'The data remains stored as long as the family uses the app.'],
      ['ul', [
        '**Delete account:** on request by email, the operator deletes the login and all cloud data within 30 days',
        '**Inactive accounts:** after 24 months without login, the login and cloud data are deleted; the family is informed by email beforehand',
        '**Data on the device:** the family deletes it by removing the app from the home screen or deleting the website data in Safari',
        '**Pain reports:** the app keeps only the last 60 reports; older ones are deleted automatically',
        '**How the player feels:** only the last 30 days; **effort adjusted by hand:** at most 60 days',
        '**Technical error list:** only the last 10 entries, on the device only',
        '**Messages to support:** deleted from the mailbox 12 months after they have been dealt with',
        '**Service providers\' logs:** deleted by them according to their own periods'
      ]],
      ['h', '7. Rights of the families'],
      ['p', 'Parents can exercise their rights at any time by email to the operator. The operator replies within 30 days.'],
      ['ul', [
        '**Access:** which data is stored',
        '**Data portability:** the data as a file; the app offers «Create backup» and the report as a PDF in the parents\' area',
        '**Rectification:** correct wrong information',
        '**Deletion:** delete the login and all cloud data',
        '**Withdrawal:** withdraw consent for the health data, also directly in the parents\' area',
        '**Complaint:** to the Federal Data Protection and Information Commissioner (FDPIC)'
      ]],
      ['h', '8. Children'],
      ['p', 'The app is used by children and young people between 10 and 18 years of age. Only a parent can register.'],
      ['ul', [
        'When registering, the parent also gives consent on behalf of the child',
        'The cloud stores no name, no date of birth and no picture of the child',
        'The child can send an idea via «Idea for the app?» in the mail app. Only the text and the technical details are included, no name',
        'The parents\' area can be protected from the child with a PIN',
        'The parents see all their child\'s data in the parents\' area and in the report'
      ]],
      ['h', '9. Changes'],
      ['p', 'The operator may adapt this privacy policy when the app changes. In the event of significant changes, the app informs the family at the next start and asks for consent again.'],
      ['p', 'As of: ' + DS_STAND]
    ],
    ghTitle:'Which health data?',
    gh:[
      'With this consent, APC stores:',
      ['pain reports («Something hurts»: body part, intensity, date) and the pause mode',
       'how the player feels in the Mission Center (e.g. «A bit tired»), at most 30 days',
       'the load: duration × effort of each session, also when adjusted by hand',
       'voluntary notes on little sleep (short nights, phases)',
       'the load traffic light calculated from them'],
      'It is stored on the device and, to sync the family\'s devices, in the cloud in Zurich. Nobody except your family sees this data.',
      'Without the tick these features are switched off; the rest of the app works normally. You can switch them on or withdraw consent at any time in the parents\' area under «App & data».'
    ]
  };

  var T = function(){ return window.APC_LANG === 'en' ? EN : DE; };
  var esc = function(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var fmt = function(s){ return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); };

  function css(){
    if (document.getElementById('ds-css')) return;
    var s = document.createElement('style'); s.id = 'ds-css';
    s.textContent =
      '.ds-ov{position:fixed;inset:0;z-index:10050;background:rgba(5,10,20,.72);display:flex;justify-content:center;align-items:flex-start;padding:calc(env(safe-area-inset-top,0px) + 12px) 12px calc(env(safe-area-inset-bottom,0px) + 12px);overflow:auto;-webkit-overflow-scrolling:touch}' +
      '.ds-card{position:relative;width:min(760px,100%);background:#101A2E;color:#E8EEFC;border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:18px 18px 22px;font:400 .95rem/1.5 system-ui,-apple-system,sans-serif;box-shadow:0 18px 40px rgba(0,0,0,.5)}' +
      '.ds-card.sm{width:min(460px,100%);margin-top:12vh}' +
      '.ds-top{display:flex;justify-content:space-between;align-items:center;gap:12px;position:sticky;top:-18px;background:#101A2E;padding:4px 0 8px;margin-top:-4px;z-index:1}' +
      '.ds-top h2{margin:0;font-size:1.25rem}.ds-x{flex:none;background:rgba(255,255,255,.1);color:inherit;border:0;border-radius:999px;padding:9px 16px;font:600 .95rem system-ui,-apple-system,sans-serif;cursor:pointer}' +
      '.ds-card h3{font-size:1.02rem;margin:18px 0 6px}.ds-card p{margin:6px 0}.ds-card ul{margin:6px 0;padding-left:20px}.ds-card li{margin:3px 0}' +
      '.ds-muted{color:#9FB0CE;font-size:.88rem}.ds-addr{margin:6px 0;padding:8px 12px;background:rgba(255,255,255,.05);border-radius:10px}' +
      '.ds-tw{overflow-x:auto;margin:8px 0}.ds-card table{border-collapse:collapse;width:100%;min-width:520px;font-size:.86rem}' +
      '.ds-card th,.ds-card td{border:1px solid rgba(255,255,255,.12);padding:6px 8px;text-align:left;vertical-align:top}.ds-card th{background:rgba(255,255,255,.07)}';
    document.head.appendChild(s);
  }
  function overlay(html, small){
    css();
    var ov = document.createElement('div'); ov.className = 'ds-ov'; ov.setAttribute('data-noi18n', '');
    ov.innerHTML = '<div class="ds-card' + (small ? ' sm' : '') + '" role="dialog" aria-modal="true" aria-labelledby="ds-h">' + html + '</div>';
    var close = function(){ ov.remove(); document.removeEventListener('keydown', key); };
    var key = function(e){ if (e.key === 'Escape') close(); };
    ov.addEventListener('click', function(e){ if (e.target === ov || e.target.closest('.ds-x')) close(); });
    document.addEventListener('keydown', key);
    document.body.appendChild(ov);
    var x = ov.querySelector('.ds-x'); if (x) x.focus();
    return ov;
  }
  function open(){
    var t = T(), h = '<div class="ds-top"><h2 id="ds-h">' + esc(t.title) + '</h2><button type="button" class="ds-x">' + esc(t.close) + '</button></div>' +
      '<p class="ds-muted">' + esc(t.stand) + '</p><p>' + esc(t.intro) + '</p>';
    t.blocks.forEach(function(b){
      if (b[0] === 'h') h += '<h3>' + esc(b[1]) + '</h3>';
      else if (b[0] === 'p') h += '<p>' + fmt(b[1]) + '</p>';
      else if (b[0] === 'addr') h += '<p class="ds-addr">' + b[1].map(esc).join('<br>') + '</p>';
      else if (b[0] === 'ul') h += '<ul>' + b[1].map(function(x){ return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul>';
      else if (b[0] === 'tbl') h += '<div class="ds-tw"><table><thead><tr>' + b[1].map(function(x){ return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        b[2].map(function(r){ return '<tr>' + r.map(function(x){ return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    });
    return overlay(h + '<p style="margin-top:16px"><button type="button" class="ds-x">' + esc(t.close) + '</button></p>');
  }
  function ghInfo(){
    var t = T(), g = t.gh, h = '<div class="ds-top"><h2 id="ds-h">' + esc(t.ghTitle) + '</h2><button type="button" class="ds-x">' + esc(t.close) + '</button></div>';
    g.forEach(function(x){ h += Array.isArray(x) ? '<ul>' + x.map(function(y){ return '<li>' + esc(y) + '</li>'; }).join('') + '</ul>' : '<p>' + esc(x) + '</p>'; });
    return overlay(h, true);
  }
  window.APCDatenschutz = { version:DS_VERSION, stand:DS_STAND, open:open, ghInfo:ghInfo };
})();
