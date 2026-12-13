# APC – Athlete Performance Centre

Die richtige App (Produktiv-Version). Änderungen werden zuerst in der Beta (Repository `apc-beta`) getestet und erst danach mit derselben Versionsnummer hierher übernommen.

- Adresse: https://ps2000sr.github.io/apc/
- Unterschiede zur Beta: kein `beta.js` (keine Umleitung auf `apcbeta.`), eigener Name und eigene Symbole in `manifest.webmanifest`, eigener Cache-Name in `sw.js` (`apc-v…`, löscht nur eigene Caches) und eigenes Supabase-Projekt in `sync.js`.

## Cloud-Abgleich und Login (Supabase-Projekt `apc`)

- `sync.js`: gleicht die Speicherblöcke `apc.*` über das Familien-Login mit der Tabelle `public.kv` ab. Nicht in die Cloud: eigene Bilder, Coach-Aufnahmen, Name, Darstellung, Musik.
- Oben in `sync.js` stehen nur öffentliche Angaben (Projekt-Adresse und publishable key). Der geheime Schlüssel gehört nie ins Repository.
- `supabase/01_kv.sql` und `supabase/02_familien.sql`: einmal im SQL Editor des Projekts `apc` ausführen (erledigt am 10.12.2026). Ab APC 3.9 zusätzlich `03_geraete.sql`, `04_familien_spalten.sql`, `05_geraeteschluessel.sql` und `06_datenschutz.sql` in dieser Reihenfolge.
- Neue Registrierungen haben den Status `wartend`. Freischalten im Supabase-Dashboard → Table Editor → `familien`: Status `aktiv`. Sperren: `deaktiviert`.

## Login pro Familie und Freigabe (ab APC 1.9)

- `supabase/02_familien.sql`: Tabelle `public.familien` (Vorname, Name, E-Mail, Status `wartend` / `aktiv` / `deaktiviert`). Einmal im SQL Editor ausführen, nach `01_kv.sql`. Bestehende Logins werden dabei als `aktiv` übernommen.
- Neue Registrierungen landen automatisch mit Status `wartend`. Freischalten: im Supabase-Dashboard → Table Editor → `familien` den Status auf `aktiv` setzen. Sperren: `deaktiviert`.
- Trainingsdaten (`public.kv`) sind nur für Logins mit Status `aktiv` lesbar und schreibbar. Familien können ihren Status nicht selbst ändern.
- `sync.js` zeigt beim Start ein Anmeldefenster über der ganzen App, bis das Login freigeschaltet ist. Ein freigeschaltetes Gerät bleibt angemeldet und funktioniert auch offline.

## Sprachen (ab APC 2.7)

- `i18n.js` übersetzt die sichtbaren Texte, wenn auf dem Gerät eine andere Sprache gewählt ist (Eltern-Bereich → Sprache, gespeichert unter `apc.lang.v1`, nicht in der Cloud).
- Der Code bleibt deutsch; der deutsche Text ist der Schlüssel. `lang/en.js` enthält die englische Textliste (`'Deutsch':'English'`, Platzhalter `{0}`, `{1}`). Fehlt ein Eintrag, bleibt der deutsche Text.
- Weitere Sprache: neue Datei `lang/xx.js` nach demselben Muster, in `index.html` und `sw.js` eintragen und in der Sprachauswahl ergänzen.

## Rechte

© 2026 APC – Athlete Performance Centre. Alle Rechte vorbehalten. Öffentlich sichtbar heisst nicht frei nutzbar – siehe `LICENSE`.
