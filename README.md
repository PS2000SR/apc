# APC – Athlete Performance Centre

Die richtige App (Produktiv-Version). Änderungen werden zuerst in der Beta (Repository `apc-beta`) getestet und erst danach mit derselben Versionsnummer hierher übernommen.

- Adresse: https://ps2000sr.github.io/apc/
- Unterschiede zur Beta: kein `beta.js` (keine Umleitung auf `apcbeta.`), eigener Name und eigene Symbole in `manifest.webmanifest`, eigener Cache-Name in `sw.js` (`apc-v…`, löscht nur eigene Caches) und eigenes Supabase-Projekt in `sync.js`.

## Cloud-Abgleich und Login (Supabase-Projekt `apc`)

- `sync.js`: gleicht die Speicherblöcke `apc.*` über das Familien-Login mit der Tabelle `public.kv` ab. Nicht in die Cloud: eigene Bilder, Coach-Aufnahmen, Name, Darstellung, Musik.
- Oben in `sync.js` stehen nur öffentliche Angaben (Projekt-Adresse und publishable key). Der geheime Schlüssel gehört nie ins Repository.
- `supabase/01_kv.sql` und `supabase/02_familien.sql`: einmal im SQL Editor des Projekts `apc` ausführen (erledigt am 10.12.2026).
- Neue Registrierungen haben den Status `wartend`. Freischalten im Supabase-Dashboard → Table Editor → `familien`: Status `aktiv`. Sperren: `deaktiviert`.
