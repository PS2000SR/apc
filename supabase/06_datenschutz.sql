-- APC 3.9: Zustimmung zur Datenschutzerklärung und freiwillige Einwilligung für Gesundheitsdaten.
-- Einmal im Supabase-Dashboard unter «SQL Editor» ausführen (zuerst im Projekt apc-beta), nach 01–05.
-- Das Skript kann gefahrlos mehrmals ausgeführt werden. Es löscht keine Daten.
-- Ohne dieses Skript läuft die App wie bisher: keine Bestätigung, Gesundheitsfunktionen eingeschaltet.

alter table public.familien add column if not exists datenschutz_am timestamptz;
alter table public.familien add column if not exists datenschutz_version integer;
alter table public.familien add column if not exists gesundheit_am timestamptz;
alter table public.familien add column if not exists gesundheit_widerruf_am timestamptz;
comment on column public.familien.datenschutz_am is 'APC 3.9: Zeitpunkt der Zustimmung zur Datenschutzerklärung';
comment on column public.familien.datenschutz_version is 'APC 3.9: Version der Datenschutzerklärung, der zugestimmt wurde';
comment on column public.familien.gesundheit_am is 'APC 3.9: Zeitpunkt der Einwilligung für Gesundheitsdaten (leer = keine Einwilligung)';
comment on column public.familien.gesundheit_widerruf_am is 'APC 3.9: Zeitpunkt des letzten Widerrufs der Einwilligung für Gesundheitsdaten';

-- ---- Zustimmung (bereits registrierte Familien oder neue Version der Erklärung) ----
create or replace function public.datenschutz_bestaetigen(p_version integer, p_gesundheit boolean)
returns json language plpgsql security definer set search_path = '' as $$
begin
  if p_version is null or p_version < 1 or p_version > 1000 then return json_build_object('ok', false); end if;
  update public.familien
     set datenschutz_am = now(), datenschutz_version = p_version,
         gesundheit_am = case when p_gesundheit then coalesce(gesundheit_am, now()) else null end,
         gesundheit_widerruf_am = case when not p_gesundheit and gesundheit_am is not null then now() else gesundheit_widerruf_am end
   where user_id = auth.uid();
  return json_build_object('ok', found);
end $$;

-- ---- Einwilligung für Gesundheitsdaten im Eltern-Bereich ein- oder ausschalten ----
create or replace function public.gesundheit_setzen(p_ja boolean)
returns json language plpgsql security definer set search_path = '' as $$
begin
  update public.familien
     set gesundheit_am = case when p_ja then coalesce(gesundheit_am, now()) else null end,
         gesundheit_widerruf_am = case when not p_ja and gesundheit_am is not null then now() else gesundheit_widerruf_am end
   where user_id = auth.uid();
  return json_build_object('ok', found);
end $$;

revoke all on function public.datenschutz_bestaetigen(integer, boolean), public.gesundheit_setzen(boolean) from public, anon;
grant execute on function public.datenschutz_bestaetigen(integer, boolean), public.gesundheit_setzen(boolean) to authenticated;

-- ---- Neue Registrierung: Zustimmungen aus dem Registrierungsformular übernehmen (ersetzt die Fassung aus 03) ----
create or replace function public.familien_neu() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v integer;
begin
  v := case when coalesce(new.raw_user_meta_data->>'datenschutz', '') ~ '^[0-9]{1,4}$' then (new.raw_user_meta_data->>'datenschutz')::integer end;
  insert into public.familien (user_id, email, vorname, nachname, keine_weitergabe_am, datenschutz_am, datenschutz_version, gesundheit_am)
  values (new.id, coalesce(new.email, ''),
          left(trim(coalesce(new.raw_user_meta_data->>'vorname', '')), 60),
          left(trim(coalesce(new.raw_user_meta_data->>'nachname', '')), 60),
          case when new.raw_user_meta_data->>'keine_weitergabe' = 'true' then now() end,
          case when v is not null then now() end, v,
          case when v is not null and new.raw_user_meta_data->>'gesundheit' = 'true' then now() end)
  on conflict (user_id) do nothing;
  return new;
end $$;

-- ---- Die App darf die neuen Spalten der eigenen Zeile lesen (ändern nur über die Funktionen oben) ----
grant select (user_id, status, max_geraete, keine_weitergabe_am, geraet_entfernt_am, datenschutz_am, datenschutz_version, gesundheit_am) on public.familien to authenticated;
