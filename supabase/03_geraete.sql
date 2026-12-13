-- APC 2.9: Gerätebegrenzung pro Familie und Bestätigung «Keine Weitergabe an Dritte».
-- Einmal im Supabase-Dashboard unter «SQL Editor» ausführen (zuerst im Projekt apc-beta), nach 01_kv.sql und 02_familien.sql.
-- Das Skript kann gefahrlos mehrmals ausgeführt werden.
--
-- Ablauf:
--  - Jedes Gerät hat eine zufällige Kennung (nur auf dem Gerät gespeichert) und schickt sie bei jeder Anfrage mit
--    (Kopfzeile x-apc-geraet). Beim Start meldet es sich mit public.geraet_anmelden() an.
--  - Pro Familie sind höchstens familien.max_geraete Geräte erlaubt (Standard 3). Ein weiteres Gerät wird
--    abgewiesen und in public.geraete_versuche festgehalten.
--  - Trainingsdaten (public.kv) gibt es nur für freigeschaltete Familien UND angemeldete Geräte (public.ist_aktiv()).
--  - Eltern dürfen ein Gerät höchstens 1× pro 30 Tage selbst entfernen; der Betreiber jederzeit im Table Editor.
--
-- Für den Betreiber (Table Editor):
--  - familien.max_geraete: erlaubte Geräte pro Familie ändern (z. B. 2 oder 4)
--  - Ansicht «geraete_uebersicht»: alle Geräte mit Familie, Name, Typ, erstem Login und letztem Kontakt
--  - Ansicht «familien_geraete»: pro Familie Anzahl Geräte, Maximum, abgewiesene Versuche (30 Tage)
--  - Gerät entfernen: Zeile in Tabelle «geraete» löschen

-- ---- Familien: neue Spalten ----
alter table public.familien add column if not exists max_geraete integer not null default 3;
alter table public.familien drop constraint if exists familien_max_geraete_check;
alter table public.familien add constraint familien_max_geraete_check check (max_geraete between 1 and 20);
alter table public.familien add column if not exists keine_weitergabe_am timestamptz;
alter table public.familien add column if not exists geraet_entfernt_am timestamptz;
comment on column public.familien.max_geraete is 'APC 2.9: erlaubte Geräte pro Familie (Standard 3)';
comment on column public.familien.keine_weitergabe_am is 'APC 2.9: Zeitpunkt der Bestätigung «Login nur für unsere Familie, keine Weitergabe an Dritte»';
comment on column public.familien.geraet_entfernt_am is 'APC 2.9: wann die Familie zuletzt selbst ein Gerät entfernt hat (höchstens 1× pro 30 Tage)';

-- ---- Geräte ----
create table if not exists public.geraete (
  user_id          uuid        not null references auth.users(id) on delete cascade,
  geraet_id        text        not null check (length(geraet_id) between 6 and 64),
  name             text        not null default '' check (length(name) <= 40),
  typ              text        not null default '' check (length(typ) <= 20),
  erstes_login     timestamptz not null default now(),
  letzter_kontakt  timestamptz not null default now(),
  primary key (user_id, geraet_id)
);
comment on table public.geraete is 'APC 2.9: angemeldete Geräte pro Familie. Zeile löschen = Gerät entfernen (meldet sich beim nächsten Start neu an, falls Platz frei ist).';

create table if not exists public.geraete_versuche (
  id         bigint      generated always as identity primary key,
  user_id    uuid        not null references auth.users(id) on delete cascade,
  geraet_id  text        not null default '',
  typ        text        not null default '',
  am         timestamptz not null default now()
);
comment on table public.geraete_versuche is 'APC 2.9: abgewiesene Anmeldungen zusätzlicher Geräte (Hinweis auf weitergegebene Logins)';
create index if not exists geraete_versuche_user_am on public.geraete_versuche (user_id, am desc);

-- ---- Kennung des Geräts aus der Kopfzeile der Anfrage ----
create or replace function public.apc_geraet() returns text
language sql stable set search_path = '' as $$
  select nullif(left(coalesce(nullif(current_setting('request.headers', true), ''), '{}')::json->>'x-apc-geraet', 64), '');
$$;

-- ---- Freigeschaltet UND angemeldetes Gerät? (ersetzt die Fassung aus 02_familien.sql) ----
create or replace function public.ist_aktiv() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.familien f where f.user_id = (select auth.uid()) and f.status = 'aktiv')
     and exists (select 1 from public.geraete g where g.user_id = (select auth.uid()) and g.geraet_id = public.apc_geraet());
$$;
revoke all on function public.ist_aktiv() from public, anon;
grant execute on function public.ist_aktiv() to authenticated;

-- ---- Gerät anmelden (beim Start und regelmässig; aktualisiert den letzten Kontakt) ----
create or replace function public.geraet_anmelden(p_geraet text, p_name text default '', p_typ text default '')
returns json language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); mx integer; n integer; g text := left(coalesce(p_geraet, ''), 64);
begin
  if uid is null then return json_build_object('ok', false, 'grund', 'login'); end if;
  if length(g) < 6 then return json_build_object('ok', false, 'grund', 'kennung'); end if;
  if not exists (select 1 from public.familien f where f.user_id = uid and f.status = 'aktiv') then
    return json_build_object('ok', false, 'grund', 'status');
  end if;
  update public.geraete set letzter_kontakt = now(), typ = coalesce(nullif(left(p_typ, 20), ''), typ)
   where user_id = uid and geraet_id = g;
  if found then return json_build_object('ok', true); end if;
  perform pg_advisory_xact_lock(hashtext('apc-geraete-' || uid::text));   -- zwei Geräte gleichzeitig: nacheinander zählen
  select f.max_geraete into mx from public.familien f where f.user_id = uid;
  select count(*) into n from public.geraete where user_id = uid;
  if n >= coalesce(mx, 3) then
    if not exists (select 1 from public.geraete_versuche v where v.user_id = uid and v.geraet_id = g and v.am > now() - interval '1 hour') then
      insert into public.geraete_versuche (user_id, geraet_id, typ) values (uid, g, left(coalesce(p_typ, ''), 20));
    end if;
    return json_build_object('ok', false, 'grund', 'voll', 'anzahl', n, 'max', coalesce(mx, 3));
  end if;
  insert into public.geraete (user_id, geraet_id, name, typ)
  values (uid, g, left(trim(coalesce(p_name, '')), 40), left(coalesce(p_typ, ''), 20));
  return json_build_object('ok', true, 'neu', true);
end $$;

-- ---- Gerät umbenennen (nur eigene) ----
create or replace function public.geraet_umbenennen(p_geraet text, p_name text)
returns json language plpgsql security definer set search_path = '' as $$
begin
  update public.geraete set name = left(trim(coalesce(p_name, '')), 40) where user_id = auth.uid() and geraet_id = p_geraet;
  return json_build_object('ok', found);
end $$;

-- ---- Gerät entfernen durch die Familie (nicht das eigene, höchstens 1× pro 30 Tage) ----
create or replace function public.geraet_entfernen(p_geraet text)
returns json language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); zuletzt timestamptz;
begin
  if uid is null then return json_build_object('ok', false, 'grund', 'login'); end if;
  if p_geraet = public.apc_geraet() then return json_build_object('ok', false, 'grund', 'selbst'); end if;
  select f.geraet_entfernt_am into zuletzt from public.familien f where f.user_id = uid;
  if zuletzt is not null and zuletzt > now() - interval '30 days' then
    return json_build_object('ok', false, 'grund', 'frist', 'ab', zuletzt + interval '30 days');
  end if;
  delete from public.geraete where user_id = uid and geraet_id = p_geraet;
  if not found then return json_build_object('ok', false, 'grund', 'fehlt'); end if;
  update public.familien set geraet_entfernt_am = now() where user_id = uid;
  return json_build_object('ok', true);
end $$;

-- ---- Bestätigung «Keine Weitergabe an Dritte» (bereits registrierte Familien) ----
create or replace function public.weitergabe_bestaetigen()
returns json language plpgsql security definer set search_path = '' as $$
begin
  update public.familien set keine_weitergabe_am = coalesce(keine_weitergabe_am, now()) where user_id = auth.uid();
  return json_build_object('ok', found);
end $$;

revoke all on function public.geraet_anmelden(text, text, text), public.geraet_umbenennen(text, text),
  public.geraet_entfernen(text), public.weitergabe_bestaetigen(), public.apc_geraet() from public, anon;
grant execute on function public.geraet_anmelden(text, text, text), public.geraet_umbenennen(text, text),
  public.geraet_entfernen(text), public.weitergabe_bestaetigen(), public.apc_geraet() to authenticated;

-- ---- Neue Registrierung: Bestätigung aus dem Registrierungsformular übernehmen (ersetzt die Fassung aus 02) ----
create or replace function public.familien_neu() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.familien (user_id, email, vorname, nachname, keine_weitergabe_am)
  values (new.id, coalesce(new.email, ''),
          left(trim(coalesce(new.raw_user_meta_data->>'vorname', '')), 60),
          left(trim(coalesce(new.raw_user_meta_data->>'nachname', '')), 60),
          case when new.raw_user_meta_data->>'keine_weitergabe' = 'true' then now() end)
  on conflict (user_id) do nothing;
  return new;
end $$;

-- ---- Row Level Security: Familien sehen nur ihre eigenen Geräte; ändern nur über die Funktionen oben ----
alter table public.geraete enable row level security;
alter table public.geraete_versuche enable row level security;
drop policy if exists "geraete eigene lesen" on public.geraete;
create policy "geraete eigene lesen" on public.geraete for select to authenticated using ((select auth.uid()) = user_id);
revoke all on public.geraete, public.geraete_versuche from anon, authenticated;
grant select on public.geraete to authenticated;
grant select (status, max_geraete, keine_weitergabe_am, geraet_entfernt_am) on public.familien to authenticated;

-- ---- Übersichten für den Betreiber (nur im Dashboard, nicht über die App abrufbar) ----
create or replace view public.geraete_uebersicht with (security_invoker = on) as
  select f.vorname, f.nachname, f.email, g.name as geraet, g.typ, g.erstes_login, g.letzter_kontakt, f.max_geraete, g.geraet_id, g.user_id
    from public.geraete g join public.familien f on f.user_id = g.user_id
   order by f.nachname, f.vorname, g.erstes_login;
create or replace view public.familien_geraete with (security_invoker = on) as
  select f.vorname, f.nachname, f.email, f.status, f.max_geraete,
         (select count(*) from public.geraete g where g.user_id = f.user_id) as geraete,
         (select count(*) from public.geraete_versuche v where v.user_id = f.user_id and v.am > now() - interval '30 days') as abgewiesen_30_tage,
         (select max(g.letzter_kontakt) from public.geraete g where g.user_id = f.user_id) as letzter_kontakt,
         f.keine_weitergabe_am, f.user_id
    from public.familien f
   order by abgewiesen_30_tage desc, f.nachname, f.vorname;
revoke all on public.geraete_uebersicht, public.familien_geraete from anon, authenticated;
