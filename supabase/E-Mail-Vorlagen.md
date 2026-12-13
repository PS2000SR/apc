# APC – E-Mail-Vorlagen für Supabase (Deutsch)

Ab APC 3.8. In **beiden** Projekten einfügen (apc-beta und apc):
Supabase-Dashboard → **Authentication → Emails** (je nach Ansicht «Email Templates»).
Pro Vorlage den **Betreff** («Subject») und den **Inhalt** («Message body», HTML) ersetzen und speichern.

Platzhalter wie `{{ .ConfirmationURL }}` und `{{ .Email }}` genau so übernehmen – Supabase setzt dort den Link bzw. die Adresse ein.

---

## 1. Reset Password (Passwort zurücksetzen)

**Betreff:**

```
APC – Neues Passwort festlegen
```

**Inhalt:**

```html
<h2>Neues Passwort für die APC</h2>
<p>Hallo</p>
<p>Für das Familien-Login <b>{{ .Email }}</b> wurde ein neues Passwort angefordert.</p>
<p><a href="{{ .ConfirmationURL }}">Neues Passwort festlegen</a></p>
<p>Der Link gilt nur einmal und nur kurze Zeit. Er öffnet die APC-Seite; auf iPhone und iPad in Safari. Danach die APC vom Home-Bildschirm öffnen und mit dem neuen Passwort anmelden. Alle Daten bleiben erhalten.</p>
<p>Hast du kein neues Passwort angefordert? Dann diese E-Mail einfach löschen – dein Passwort bleibt unverändert.</p>
<hr>
<p style="font-size:13px;color:#666"><b>Sicherheitshinweis:</b> Die APC fragt nie per E-Mail, SMS oder Telefon nach deinem Passwort oder PIN. Der Link in dieser E-Mail führt immer zur Adresse <b>ps2000sr.github.io</b>. Führt ein Link woanders hin oder verlangt eine E-Mail dein Passwort, ist sie gefälscht: nicht antippen und löschen.</p>
<p style="font-size:13px;color:#666">APC – Athlete Performance Centre</p>
```

---

## 2. Confirm signup (Registrierung bestätigen)

**Betreff:**

```
APC – Bitte E-Mail-Adresse bestätigen
```

**Inhalt:**

```html
<h2>Willkommen bei der APC</h2>
<p>Hallo</p>
<p>Bitte bestätige die E-Mail-Adresse <b>{{ .Email }}</b> für das Familien-Login:</p>
<p><a href="{{ .ConfirmationURL }}">E-Mail-Adresse bestätigen</a></p>
<p>Danach in der APC anmelden. Der Zugang wird anschliessend geprüft und freigeschaltet.</p>
<p>Hast du dich nicht bei der APC registriert? Dann diese E-Mail einfach löschen.</p>
<hr>
<p style="font-size:13px;color:#666"><b>Sicherheitshinweis:</b> Die APC fragt nie per E-Mail, SMS oder Telefon nach deinem Passwort oder PIN. Der Link in dieser E-Mail führt immer zur Adresse <b>ps2000sr.github.io</b>.</p>
<p style="font-size:13px;color:#666">APC – Athlete Performance Centre</p>
```

---

## 3. Password changed (Bestätigung «Dein Passwort wurde geändert»)

Diese Benachrichtigung ist bei Supabase **ausgeschaltet**, bis sie eingeschaltet wird:
Authentication → Emails → Bereich **Security notifications** (Sicherheits-Benachrichtigungen) → **Password changed** einschalten.
Falls der Bereich fehlt: Er kann unter «Feature Previews» (Profilmenü oben rechts) freigeschaltet werden müssen.

**Betreff:**

```
APC – Dein Passwort wurde geändert
```

**Inhalt:**

```html
<h2>Dein Passwort wurde geändert</h2>
<p>Hallo</p>
<p>Das Passwort für das Familien-Login <b>{{ .Email }}</b> wurde soeben geändert.</p>
<p>Warst du das? Dann ist alles in Ordnung.</p>
<p><b>Warst du das nicht?</b> Dann sofort auf der Anmeldeseite der APC «Passwort vergessen?» wählen, ein neues Passwort festlegen und dabei «Alle Geräte abmelden» ankreuzen. Prüfe auch die Sicherheit deines E-Mail-Kontos und melde dich beim Support: obere-sisal6r@icloud.com</p>
<hr>
<p style="font-size:13px;color:#666"><b>Sicherheitshinweis:</b> Die APC fragt nie per E-Mail, SMS oder Telefon nach deinem Passwort oder PIN.</p>
<p style="font-size:13px;color:#666">APC – Athlete Performance Centre</p>
```

---

## Prüfen nach dem Einfügen

1. Beta: auf der Anmeldeseite «Passwort vergessen?» mit der eigenen Adresse.
2. E-Mail kommt auf Deutsch, Link öffnet Safari mit «Neues Passwort festlegen».
3. Nach dem Speichern kommt die E-Mail «Dein Passwort wurde geändert».
4. Supabase verschickt im Gratis-Plan nur sehr wenige E-Mails pro Stunde: Tests über den Tag verteilen. Grenze unter Authentication → Rate Limits.
