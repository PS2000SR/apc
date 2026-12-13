-- APC 3.1: Geheimer Geräteschlüssel (Konzept «APC-Konzept-Geraeteschluessel», Variante A).
-- Einmal im Supabase-Dashboard unter «SQL Editor» ausführen (zuerst im Projekt apc-beta), nach 01–04.
-- VORHER: App-Update 3.1 auf allen Geräten öffnen. Das Skript kann gefahrlos mehrmals ausgeführt werden. Es löscht keine Trainingsdaten.
--
-- Ablauf:
--  - Jedes Gerät hat einen langen, zufälligen Schlüssel (nur auf dem Gerät) und schickt ihn bei jeder Anfrage mit
--    (Kopfzeile x-apc-geraet). Die Datenbank speichert davon nur den Fingerabdruck (SHA-256).
--  - Bestehende Geräte stellen beim ersten Start automatisch um: Sie melden ihre alte Kennung und den neuen Schlüssel;
--    übernommen wird der Schlüssel nur, wenn für dieses Gerät noch keiner hinterlegt ist.
--  - Die App bekommt keine Kennungen mehr, nur noch eine neutrale Nummer, Name, Typ und Datum.
--  - Taucht ein Schlüssel auf einem anderen Gerätetyp auf, wird das in «geraete_versuche» vermerkt (nur gemeldet, nicht gesperrt).

-- ---- Tabellen ergänzen ----
alter table public.geraete add column if not exists id uuid not null default gen_random_uuid();
alter table public.geraete add column if not exists schluessel_hash text;
alter table public.geraete add column if not exists typ_erst text not null default '';
update public.geraete set typ_erst = typ where typ_erst = '' and typ <> '';
create unique index if not exists geraete_id_uq on public.geraete (id);
create unique index if not exists geraete_hash_uq on public.geraete (user_id, schluessel_hash) where schluessel_hash is not null;
comment on column public.geraete.schluessel_hash is 'APC 3.1: SHA-256 des Geräteschlüssels (der Schlüssel selbst liegt nur auf dem Gerät)';
comment on column public.geraete.typ_erst is 'APC 3.1: Gerätetyp beim ersten Login (für die Erkennung kopierter Schlüssel)';

alter table public.geraete_versuche add column if not exists art text not null default 'voll';
comment on column public.geraete_versuche.art is 'APC 3.1: voll = Gerätegrenze erreicht · anderes_geraet = Schlüssel auf anderem Gerätetyp';

-- ---- Fingerabdruck des mitgeschickten Schlüssels ----
create or replace function public.apc_geraet_hash() returns text
language sql stable set search_path = '' as $$
  select case when length(coalesce(public.apc_geraet(), '')) >= 32
              then encode(sha256(convert_to(public.apc_geraet(), 'UTF8')), 'hex') end;
$$;

-- ---- Freigeschaltet UND Gerät mit gültigem Schlüssel (ersetzt die Fassung aus 03) ----
create or replace function public.ist_aktiv() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.familien f where f.user_id = (select auth.uid()) and f.status = 'aktiv')
     and exists (select 1 from public.geraete g where g.user_id = (select auth.uid()) and g.schluessel_hash = public.apc_geraet_hash());
$$;
revoke all on function public.ist_aktiv() from public, anon;
grant execute on function public.ist_aktiv() to authenticated;

-- ---- Gerät anmelden (Version 2) ----
create or replace function public.geraet_anmelden_v2(p_alt text default '', p_name text default '', p_typ text default '')
returns json language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); h text := public.apc_geraet_hash(); mx integer; n integer; g public.geraete%rowtype;
        t text := left(coalesce(p_typ, ''), 20);
begin
  if uid is null then return json_build_object('ok', false, 'grund', 'login'); end if;
  if h is null then return json_build_object('ok', false, 'grund', 'kennung'); end if;
  if not exists (select 1 from public.familien f where f.user_id = uid and f.status = 'aktiv') then
    return json_build_object('ok', false, 'grund', 'status');
  end if;
  -- 1. bekanntes Gerät
  select * into g from public.geraete where user_id = uid and schluessel_hash = h;
  if found then
    if g.typ_erst <> '' and t <> '' and t <> g.typ_erst
       and not exists (select 1 from public.geraete_versuche v where v.user_id = uid and v.geraet_id = g.geraet_id and v.art = 'anderes_geraet' and v.am > now() - interval '1 hour') then
      insert into public.geraete_versuche (user_id, geraet_id, typ, art) values (uid, g.geraet_id, t, 'anderes_geraet');
    end if;
    update public.geraete set letzter_kontakt = now(), typ = coalesce(nullif(t, ''), typ),
           typ_erst = case when typ_erst = '' then t else typ_erst end
     where id = g.id;
    return json_build_object('ok', true);
  end if;
  -- 2. einmalige Umstellung eines bestehenden Geräts (alte Kennung, noch ohne Schlüssel)
  update public.geraete set schluessel_hash = h, letzter_kontakt = now(), typ = coalesce(nullif(t, ''), typ),
         typ_erst = case when typ_erst = '' then t else typ_erst end
   where user_id = uid and geraet_id = left(coalesce(p_alt, ''), 64) and schluessel_hash is null;
  if found then return json_build_object('ok', true, 'umgestellt', true); end if;
  -- 3. neues Gerät
  perform pg_advisory_xact_lock(hashtext('apc-geraete-' || uid::text));
  select f.max_geraete into mx from public.familien f where f.user_id = uid;
  select count(*) into n from public.geraete where user_id = uid;
  if n >= coalesce(mx, 3) then
    if not exists (select 1 from public.geraete_versuche v where v.user_id = uid and v.geraet_id = left(h, 16) and v.am > now() - interval '1 hour') then
      insert into public.geraete_versuche (user_id, geraet_id, typ, art) values (uid, left(h, 16), t, 'voll');
    end if;
    return json_build_object('ok', false, 'grund', 'voll', 'anzahl', n, 'max', coalesce(mx, 3));
  end if;
  insert into public.geraete (user_id, geraet_id, name, typ, typ_erst, schluessel_hash)
  values (uid, left(h, 16), left(trim(coalesce(p_name, '')), 40), t, t, h);
  return json_build_object('ok', true, 'neu', true);
end $$;

-- ---- Geräteliste für die App (ohne Kennungen; «dieses» = das anfragende Gerät) ----
create or replace function public.geraete_liste()
returns table (id uuid, name text, typ text, erstes_login timestamptz, letzter_kontakt timestamptz, dieses boolean)
language sql stable security definer set search_path = '' as $$
  select g.id, g.name, g.typ, g.erstes_login, g.letzter_kontakt, (g.schluessel_hash is not null and g.schluessel_hash = public.apc_geraet_hash())
    from public.geraete g where g.user_id = (select auth.uid()) order by g.erstes_login;
$$;

-- ---- Umbenennen und Entfernen über die neutrale Nummer ----
create or replace function public.geraet_umbenennen_v2(p_id uuid, p_name text)
returns json language plpgsql security definer set search_path = '' as $$
begin
  update public.geraete set name = left(trim(coalesce(p_name, '')), 40) where user_id = auth.uid() and id = p_id;
  return json_build_object('ok', found);
end $$;

create or replace function public.geraet_entfernen_v2(p_id uuid)
returns json language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); zuletzt timestamptz;
begin
  if uid is null then return json_build_object('ok', false, 'grund', 'login'); end if;
  if exists (select 1 from public.geraete where user_id = uid and id = p_id and schluessel_hash = public.apc_geraet_hash()) then
    return json_build_object('ok', false, 'grund', 'selbst');
  end if;
  select f.geraet_entfernt_am into zuletzt from public.familien f where f.user_id = uid;
  if zuletzt is not null and zuletzt > now() - interval '30 days' then
    return json_build_object('ok', false, 'grund', 'frist', 'ab', zuletzt + interval '30 days');
  end if;
  delete from public.geraete where user_id = uid and id = p_id;
  if not found then return json_build_object('ok', false, 'grund', 'fehlt'); end if;
  update public.familien set geraet_entfernt_am = now() where user_id = uid;
  return json_build_object('ok', true);
end $$;

-- ---- Alte Funktionen aus 03 entfernen (arbeiteten mit der sichtbaren Kennung) ----
drop function if exists public.geraet_anmelden(text, text, text);
drop function if exists public.geraet_umbenennen(text, text);
drop function if exists public.geraet_entfernen(text);

revoke all on function public.apc_geraet_hash(), public.geraet_anmelden_v2(text, text, text), public.geraete_liste(),
  public.geraet_umbenennen_v2(uuid, text), public.geraet_entfernen_v2(uuid) from public, anon;
grant execute on function public.apc_geraet_hash(), public.geraet_anmelden_v2(text, text, text), public.geraete_liste(),
  public.geraet_umbenennen_v2(uuid, text), public.geraet_entfernen_v2(uuid) to authenticated;

-- ---- Die App liest die Tabelle nicht mehr direkt ----
revoke select on public.geraete from authenticated;

-- ---- Übersichten für den Betreiber (neu angelegt, mit Meldungen zu kopierten Schlüsseln) ----
drop view if exists public.geraete_uebersicht;
drop view if exists public.familien_geraete;
create view public.geraete_uebersicht with (security_invoker = on) as
  select f.vorname, f.nachname, f.email, g.name as geraet, g.typ, g.typ_erst, g.erstes_login, g.letzter_kontakt,
         (g.schluessel_hash is not null) as umgestellt, f.max_geraete, g.id, g.user_id
    from public.geraete g join public.familien f on f.user_id = g.user_id
   order by f.nachname, f.vorname, g.erstes_login;
create view public.familien_geraete with (security_invoker = on) as
  select f.vorname, f.nachname, f.email, f.status, f.max_geraete,
         (select count(*) from public.geraete g where g.user_id = f.user_id) as geraete,
         (select count(*) from public.geraete_versuche v where v.user_id = f.user_id and v.art = 'voll' and v.am > now() - interval '30 days') as abgewiesen_30_tage,
         (select count(*) from public.geraete_versuche v where v.user_id = f.user_id and v.art = 'anderes_geraet' and v.am > now() - interval '30 days') as schluessel_anderes_geraet_30_tage,
         (select max(g.letzter_kontakt) from public.geraete g where g.user_id = f.user_id) as letzter_kontakt,
         f.keine_weitergabe_am, f.user_id
    from public.familien f
   order by schluessel_anderes_geraet_30_tage desc, abgewiesen_30_tage desc, f.nachname, f.vorname;
revoke all on public.geraete_uebersicht, public.familien_geraete from anon, authenticated;
