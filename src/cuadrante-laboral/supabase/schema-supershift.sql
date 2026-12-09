-- ─────────────────────────────────────────────────────────
-- Añadir icono a los turnos personalizados (turnos_plantilla ya existe en tu schema.sql;
-- los turnos del convenio como M/T/N/D/V/B/CAP siguen viviendo en código, no en esta tabla)
-- ─────────────────────────────────────────────────────────
alter table turnos_plantilla add column if not exists icono text default '⚙️';

-- ─────────────────────────────────────────────────────────
-- Rotaciones guardadas (pestaña "Rotar")
-- ─────────────────────────────────────────────────────────
create table if not exists rotaciones (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  nombre text not null,
  patron jsonb not null,
  fecha_inicio date not null,
  fecha_fin date not null,
  created_at timestamptz not null default now()
);
alter table rotaciones enable row level security;
create policy "rotaciones_select_own" on rotaciones for select using (auth.uid() = user_id);
create policy "rotaciones_insert_own" on rotaciones for insert with check (auth.uid() = user_id);
create policy "rotaciones_delete_own" on rotaciones for delete using (auth.uid() = user_id);

-- ─────────────────────────────────────────────────────────
-- Alarmas por tipo de turno (pestaña "Alarmas")
-- plantilla_id es texto libre (id del catálogo: 'M','T','N'... o el id de un turno
-- personalizado) y NO lleva FK a turnos_plantilla, porque los turnos del convenio no
-- son filas de esa tabla (viven en código, en convenioHorarios.js / turnosDefault.js).
-- ─────────────────────────────────────────────────────────
create table if not exists alarmas_turno (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plantilla_id text not null,
  minutos_antes integer not null default 60,
  activa boolean not null default true
);
alter table alarmas_turno enable row level security;
create policy "alarmas_select_own" on alarmas_turno for select using (auth.uid() = user_id);
create policy "alarmas_upsert_own" on alarmas_turno for all using (auth.uid() = user_id);
