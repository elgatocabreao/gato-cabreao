-- ─────────────────────────────────────────────────────────
-- Catálogo de plantillas de turno (pestaña "Turnos")
-- ─────────────────────────────────────────────────────────
create table if not exists turnos_plantilla (
  id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  sigla text not null,
  nombre text not null,
  color_hex text not null default '#5B8DEF',
  todo_el_dia boolean not null default false,
  hora_inicio time null,
  hora_fin time null,
  duracion_minutos integer not null default 0,
  categoria_id text null,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

alter table turnos_plantilla enable row level security;

create policy "turnos_plantilla_select_own" on turnos_plantilla
  for select using (auth.uid() = user_id);
create policy "turnos_plantilla_insert_own" on turnos_plantilla
  for insert with check (auth.uid() = user_id);
create policy "turnos_plantilla_update_own" on turnos_plantilla
  for update using (auth.uid() = user_id);
create policy "turnos_plantilla_delete_own" on turnos_plantilla
  for delete using (auth.uid() = user_id);

-- ─────────────────────────────────────────────────────────
-- Cuadrante diario (pestaña "Calendario")
-- turno_oficial_id = SIEMPRE usado en Informes
-- turno_real_id    = solo informativo (permutas), nunca entra en el cómputo
-- ─────────────────────────────────────────────────────────
create table if not exists turnos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  fecha date not null,
  turno_oficial_id text not null,
  turno_real_id text null,
  hora_inicio_manual time null,
  hora_fin_manual time null,
  duracion_manual_minutos integer null,
  notas text null,
  origen text not null default 'manual' check (origen in ('manual', 'ocr', 'importado')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, fecha),
  foreign key (user_id, turno_oficial_id) references turnos_plantilla(user_id, id),
  foreign key (user_id, turno_real_id) references turnos_plantilla(user_id, id)
);

create index if not exists idx_turnos_user_fecha on turnos (user_id, fecha);

alter table turnos enable row level security;

create policy "turnos_select_own" on turnos
  for select using (auth.uid() = user_id);
create policy "turnos_insert_own" on turnos
  for insert with check (auth.uid() = user_id);
create policy "turnos_update_own" on turnos
  for update using (auth.uid() = user_id);
create policy "turnos_delete_own" on turnos
  for delete using (auth.uid() = user_id);

-- ─────────────────────────────────────────────────────────
-- Preferencias de UI + categoría activa (pestaña "Más")
-- ─────────────────────────────────────────────────────────
create table if not exists preferencias_cuadrante (
  user_id uuid primary key references auth.users(id) on delete cascade,
  tema text not null default 'vibrante' check (tema in ('vibrante', 'pastel')),
  celda_linea1 text not null default 'titulo',
  celda_linea2 text not null default 'ninguno',
  destacado_hoy text not null default 'grande' check (destacado_hoy in ('grande', 'pequeno')),
  categoria_activa_id text null,
  updated_at timestamptz not null default now()
);

alter table preferencias_cuadrante enable row level security;

create policy "preferencias_select_own" on preferencias_cuadrante
  for select using (auth.uid() = user_id);
create policy "preferencias_upsert_own" on preferencias_cuadrante
  for insert with check (auth.uid() = user_id);
create policy "preferencias_update_own" on preferencias_cuadrante
  for update using (auth.uid() = user_id);
