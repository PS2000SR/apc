-- APC 3.03: Familien sehen von ihrer Zeile in «familien» nur noch, was die App braucht.
-- Vorher konnten sie die ganze Zeile lesen, auch die Spalte «notiz» des Betreibers.
-- Einmal im Supabase-Dashboard unter «SQL Editor» ausführen (zuerst im Projekt apc-beta), nach 01–03.
-- Das Skript kann gefahrlos mehrmals ausgeführt werden. Es löscht keine Daten.

revoke select on public.familien from authenticated;
grant select (user_id, status, max_geraete, keine_weitergabe_am, geraet_entfernt_am) on public.familien to authenticated;

-- Die Ansichten für den Betreiber und der Table Editor im Dashboard sind davon nicht betroffen.
