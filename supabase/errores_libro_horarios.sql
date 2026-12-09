-- supabase/errores_libro_horarios.sql
-- Avisos de errores del Libro de Horarios enviados por los compañeros («Avisar de un error»).
-- Ejecutar en el SQL Editor de Supabase. Es idempotente: se puede volver a lanzar sin romper nada.

create table if not exists public.errores_libro_horarios (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  ocurrido_en     timestamptz,                 -- cuándo lo escribió el usuario (si se envió sin cobertura, antes que created_at)
  user_id         uuid not null default auth.uid() references auth.users (id) on delete cascade,
  -- dónde estaba mirando
  linea           text,                        -- '1'…'15', '91', '92', '94'…'99'
  dia             text,                        -- 'L-V' | 'Sábados' | 'Dom/Fest' (o grupo de días de los búhos)
  servicio        text,                        -- p. ej. '8 autobuses'
  orden           int,
  vista           text check (vista in ('horarios', 'recorrido', 'especial')),
  sc              text,                        -- código SC si venía de la búsqueda
  -- qué ha visto
  tipo            text not null check (tipo in ('hora', 'parada', 'falta', 'otro')),
  dato            text check (dato is null or char_length(dato) <= 120),   -- hora o parada afectada
  mensaje         text not null check (char_length(mensaje) between 5 and 1000),
  -- metadatos
  version_app     text,
  enviado_offline boolean not null default false,
  -- gestión
  estado          text not null default 'nuevo' check (estado in ('nuevo', 'revisado', 'corregido', 'descartado')),
  nota_admin      text
);

create index if not exists errores_libro_horarios_estado_idx
  on public.errores_libro_horarios (estado, created_at desc);

-- ── seguridad (RLS) ───────────────────────────────────────────────
alter table public.errores_libro_horarios enable row level security;

drop policy if exists "errores_libro: insertar los propios" on public.errores_libro_horarios;
create policy "errores_libro: insertar los propios"
  on public.errores_libro_horarios for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists "errores_libro: ver los propios" on public.errores_libro_horarios;
create policy "errores_libro: ver los propios"
  on public.errores_libro_horarios for select to authenticated
  using (user_id = auth.uid());

drop policy if exists "errores_libro: admin ve todo" on public.errores_libro_horarios;
create policy "errores_libro: admin ve todo"
  on public.errores_libro_horarios for select to authenticated
  using (exists (select 1 from public.perfiles p where p.id = auth.uid() and p.es_admin));

drop policy if exists "errores_libro: admin gestiona" on public.errores_libro_horarios;
create policy "errores_libro: admin gestiona"
  on public.errores_libro_horarios for update to authenticated
  using (exists (select 1 from public.perfiles p where p.id = auth.uid() and p.es_admin))
  with check (exists (select 1 from public.perfiles p where p.id = auth.uid() and p.es_admin));

-- ── permisos explícitos (las tablas nuevas ya no se exponen solas a la API) ─────
grant select, insert, update on public.errores_libro_horarios to authenticated;
grant all on public.errores_libro_horarios to service_role;
revoke all on public.errores_libro_horarios from anon;

-- ── freno anti-abuso: máximo 20 avisos por persona y día ─────────────────────
create or replace function public.limitar_errores_libro_horarios()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (select count(*) from public.errores_libro_horarios
       where user_id = new.user_id and created_at > now() - interval '1 day') >= 20 then
    raise exception 'Demasiados avisos hoy: inténtalo mañana' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

drop trigger if exists limitar_errores_libro_horarios on public.errores_libro_horarios;
create trigger limitar_errores_libro_horarios
  before insert on public.errores_libro_horarios
  for each row execute function public.limitar_errores_libro_horarios();
