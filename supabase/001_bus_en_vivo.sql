-- Bus en vivo: caché compartida + limitador global de consultas a la fuente.
-- Solo la Edge Function (service_role) toca estas tablas. Los usuarios llaman a la función.

create table if not exists public.bus_fuente_estado (
  id int primary key default 1 check (id = 1),
  ultima_consulta timestamptz not null default 'epoch',
  bloqueado_hasta timestamptz not null default 'epoch'
);

insert into public.bus_fuente_estado (id) values (1) on conflict (id) do nothing;

create table if not exists public.bus_paradas_cache (
  parada text primary key,
  payload jsonb not null,
  fetched_at timestamptz not null default now()
);

-- RLS activado y SIN políticas: anon/authenticated no pueden leer ni escribir.
alter table public.bus_fuente_estado enable row level security;
alter table public.bus_paradas_cache enable row level security;

-- Grants explícitos (obligatorios en tablas nuevas desde el 30-oct-2026).
grant select, insert, update, delete on public.bus_fuente_estado to service_role;
grant select, insert, update, delete on public.bus_paradas_cache to service_role;

-- Reserva atómica de una consulta a la fuente: devuelve true si se puede consultar ahora.
-- Garantiza como mucho 1 consulta cada p_espera_ms en TODA la app, haya los usuarios que haya.
create or replace function public.bus_reservar_consulta(p_espera_ms int default 2000)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  ok boolean;
begin
  update public.bus_fuente_estado
     set ultima_consulta = clock_timestamp()
   where id = 1
     and bloqueado_hasta <= clock_timestamp()
     and ultima_consulta <= clock_timestamp() - make_interval(secs => p_espera_ms / 1000.0)
  returning true into ok;

  return coalesce(ok, false);
end;
$$;

revoke all on function public.bus_reservar_consulta(int) from public, anon, authenticated;
grant execute on function public.bus_reservar_consulta(int) to service_role;
