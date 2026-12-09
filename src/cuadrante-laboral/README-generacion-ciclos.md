# Generación de Ciclos y Rotaciones por Categoría en `app-sindical`

Este documento describe el funcionamiento técnico y matemático del motor de ciclos (`src/cuadrante-laboral/utils/rotaciones.js`) y las reglas de rotación horaria según el **Reglamento de la Organización de los Servicios de Salamanca de Transportes S.A.** (vigente 2026/2027).

---

## 1. Arquitectura y Motor Matemático Global

Todas las rotaciones cíclicas de la aplicación comparten un mismo motor determinista en la función `generarRotacion(...)`:

### 1.1. La Semana Ancla Global
Para evitar desajustes o desfases al cambiar de un año a otro, el sistema fija una **semana ancla universal**:
- **Fecha ancla:** Lunes de la semana que contiene el 1 de enero de 2027: **Lunes, 28 de diciembre de 2026**.
- En esa semana, el índice de desfase es `bloque = 0`.

### 1.2. Proyección temporal matemática
Para calcular el turno de cualquier día de cualquier año:
1. Se localiza el lunes de la semana a la que pertenece ese día (`lunesDeLaSemana(cursor)`).
2. Se calcula la diferencia exacta en semanas respecto a la semana ancla:
   $$\text{bloque} = \text{semanasEntre}(\text{ancla}, \text{lunesDeEstaSemana})$$
   - Si la fecha es posterior a 2027, $\text{bloque} > 0$.
   - Si la fecha es anterior (ej. 2026), $\text{bloque} < 0$.
3. Se obtiene el ciclo GL correspondiente a esa semana dentro de la cadena circular:
   $$\text{índiceBloque} = ((\text{índiceInicial} + \text{bloque}) \pmod n + n) \pmod n$$
   $$\text{cicloDelBloque} = \text{orden}[\text{índiceBloque}]$$
   *(Donde $n$ es la longitud total de la rueda de ciclos de esa categoría).*
4. Se busca en la matriz del ciclo el día de la semana (`0 = Lunes, 1 = Martes, ..., 6 = Domingo`).
5. **Tratamiento de vacaciones:** Si el día cae dentro de los rangos de vacaciones del trabajador, se sustituye automáticamente la sigla calculada por `'V'` (Vacaciones).

---

## 2. Agentes Únicos/as Oficial Primera (`agente-unico-oficial-primera`)

*Categoría en base de datos:* `agente-unico`

### 2.1. Rueda de Rotación (32 semanas)
La rotación completa dura 32 semanas y avanza en el siguiente orden circular:

```text
14 → 15 → 16 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 11 → 12 → 13 → 30 → 31 → 32 → 17 → 18 → 19 → 20 → 21 → 22 → 23 → 24 → 25 → 26 → 27 → 28 → 29 → (vuelve a 14)
```

### 2.2. Compensación inicial de 2026 (`inicioGL2026`)
Dado que el ancla universal está fijada en el cambio de año a 2027, para que al elegir un GL en 2026 cuadre exactamente con el cuadrante real de Salamanca de Transportes (verificado contra el GL 13 real de 2026), se aplica la tabla de compensación:

| GL Elegido en 2026 | Ciclo base equivalente en el ancla | GL Elegido en 2026 | Ciclo base equivalente en el ancla |
|:---:|:---:|:---:|:---:|
| **1** | 21 | **17** | 5 |
| **2** | 22 | **18** | 6 |
| **3** | 23 | **19** | 7 |
| **4** | 24 | **20** | 8 |
| **5** | 25 | **21** | 9 |
| **6** | 26 | **22** | 10 |
| **7** | 27 | **23** | 11 |
| **8** | 28 | **24** | 12 |
| **9** | 29 | **25** | 13 |
| **10** | 14 | **26** | 30 |
| **11** | 15 | **27** | 31 |
| **12** | 16 | **28** | 32 |
| **13** | 1 | **29** | 17 |
| **14** | 18 | **30** | 2 |
| **15** | 19 | **31** | 3 |
| **16** | 20 | **32** | 4 |

### 2.3. Matriz Semanal de Turnos (Lunes a Domingo)
*(Incluye los descansos adicionales reglamentarios por ajuste de cómputo anual en los ciclos 12, 13, 28 y 29).*

| GL | Lun | Mar | Mié | Jue | Vie | Sáb | Dom |
|:--:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **1** | T | D | M | M | M | M | D |
| **2** | D | T | T | T | T | D | D |
| **3** | M | M | M | M | D | D | D |
| **4** | T | T | D | D | M | M | M |
| **5** | M | D | T | T | T | T | D |
| **6** | D | M | M | M | M | D | D |
| **7** | T | T | T | T | D | M | M |
| **8** | M | M | D | D | T | T | T |
| **9** | T | D | M | M | M | M | D |
| **10** | D | T | T | T | T | D | D |
| **11** | M | M | M | M | D | D | D |
| **12** | T | T | D | D | M | M | **D** |
| **13** | M | D | T | T | T | **D** | **D** |
| **14** | D | M | M | M | M | D | D |
| **15** | T | T | T | T | D | M | M |
| **16** | M | M | D | D | T | T | T |
| **17** | M | D | T | T | T | T | D |
| **18** | D | M | M | M | M | D | D |
| **19** | T | T | T | T | D | M | M |
| **20** | M | M | D | D | T | T | T |
| **21** | T | D | M | M | M | M | D |
| **22** | D | T | T | T | T | D | D |
| **23** | M | M | M | M | D | D | D |
| **24** | T | T | D | D | M | M | M |
| **25** | M | D | T | T | T | T | D |
| **26** | D | M | M | M | M | D | D |
| **27** | T | T | T | T | D | M | M |
| **28** | M | M | D | D | T | T | **D** |
| **29** | T | D | M | M | M | **D** | **D** |
| **30** | D | T | T | T | T | D | D |
| **31** | M | M | M | M | D | D | D |
| **32** | T | T | D | D | M | M | M |

---

## 3. Oficial de Talleres (`oficial-talleres`)

*Categoría en base de datos:* `personal-taller`

### 3.1. Rueda de Rotación (9 semanas)
Secuencia circular consecutiva:
```text
1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → (vuelve a 1)
```

### 3.2. Mapeo inicial 2027 (`inicioGL2027`)
Ajuste para coincidir exactamente con el cuadrante real de inicio de 2027:
- `1 → 8`, `2 → 9`, `3 → 1`, `4 → 2`, `5 → 3`, `6 → 4`, `7 → 5`, `8 → 6`, `9 → 7`.

### 3.3. Matriz Semanal de Turnos (Lunes a Domingo)

| GL | Lun | Mar | Mié | Jue | Vie | Sáb | Dom |
|:--:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **1** | M | M | M | M | D | D | D |
| **2** | T | T | T | D | M | M | M |
| **3** | M | D | D | T | T | T | T |
| **4** | D | D | M | M | M | D | D |
| **5** | T | T | T | T | D | D | D |
| **6** | M | M | M | D | T | T | T |
| **7** | T | D | D | M | M | M | M |
| **8** | D | T | T | T | T | D | D |
| **9** | M | M | M | M | D | D | D |

---

## 4. Agentes de Movilidad y Control (`movilidad-control`)

*Categoría en base de datos:* `movilidad-control`

### 4.1. Características del colectivo
- No eligen línea ni tienen turnos con número de coche.
- Eligen vacaciones acordándolas entre ellos.
- En la aplicación, seleccionan su **Código de empleado** (`Nº 66`, `Nº 67`...) en un solo paso, sin necesidad de elegir GL manualmente.

### 4.2. Rueda de Rotación Real (7 semanas)
Verificada semana a semana contra el cuadrante oficial de enero 2026:

$$\mathbf{1 \longrightarrow 5 \longrightarrow 6 \longrightarrow 7 \longrightarrow 4 \longrightarrow 2 \longrightarrow 3 \longrightarrow 1}$$

### 4.3. Matriz Semanal de Turnos (Lunes a Domingo)

| GL | Lun | Mar | Mié | Jue | Vie | Sáb | Dom |
|:--:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **1** | D | M | M | M | M | D | D |
| **2** | T | T | T | D | D | M | M |
| **3** | M | D | D | T | T | T | D |
| **4** | D | M | M | M | M | D | D |
| **5** | T | T | T | T | D | D | D |
| **6** | M | M | D | D | T | T | T |
| **7** | D | D | M | M | M | M | M |

### 4.4. Asignación de Agentes y Ciclo Invariante 2027

| Código Empleado | Ciclo en Semana 1 de 2026 | **Ciclo Ancla 2027 (`ciclo2027`)** | Ciclo en Semana 1 de 2028 |
|:---:|:---:|:---:|:---:|
| **Nº 66** | GL 1 | **GL 6** | GL 4 |
| **Nº 67** | GL 5 | **GL 7** | GL 2 |
| **Nº 68** | GL 6 | **GL 4** | GL 3 |
| **Nº 72** | GL 2 | **GL 1** | GL 6 |
| **Nº 153** | GL 3 | **GL 5** | GL 7 |
| **Nº 173** | GL 4 | **GL 3** | GL 1 |
| **Nº 222** | GL 7 | **GL 2** | GL 5 |

*Cálculo dinámico:* la función `calcularCicloAgenteMovilidad(agenteId, anio)` proyecta la semana exacta de inicio para cualquier año consultado.

---

## 5. Auxiliar de Ventas — Local Ininterrumpido (`auxiliar-venta-ininterrumpido`)

*Categoría en base de datos:* `auxiliar-venta-ininterrumpido`  
*Horario del local:* 8:00h a 21:00h.

### 5.1. Rueda de Rotación (2 semanas alternas)
```text
1 → 2 → (vuelve a 1)
```

### 5.2. Matriz Semanal de Turnos

| GL | Lun | Mar | Mié | Jue | Vie | Sáb | Dom |
|:--:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **1 (Mañanas)** | M | M | M | M | M | M | D |
| **2 (Tardes)** | T | T | T | T | T | D | D |

*(En julio y agosto, los turnos de mañana de lunes a sábado computan con el horario especial de verano `M_VERANO`).*

---

## 6. Agente Único Fines de Semana y Festivos (`agente-unico-finde-festivo`)

*Categoría en base de datos:* `agente-unico-finde-festivo`

### 6.1. Rueda de Rotación (Fija 1 semana)
No rota entre semanas; repite siempre la misma pauta:

| GL | Lun | Mar | Mié | Jue | Vie | Sáb | Dom |
|:--:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **1** | D | D | D | D | D | T | T |

*(Trabajan todos los sábados y domingos de tarde, más los días festivos intersemanales según convenio).*

---

## 7. Categorías de Horario Fijo (Sin ciclo rotativo)

No utilizan la pestaña **Ciclo GL**; aplican su horario desde el componente `AplicarHorarioFijo.jsx`:

1. **Oficina / Administrativo/a (`oficina`):**
   - Lunes a Viernes: Turno `M` (Mañana).
   - Sábados y Domingos: Turno `D` (Descanso).
2. **Auxiliar de Ventas — Local Interrumpido (`auxiliar-venta-interrumpido`):**
   - Lunes a Viernes: Turno `J` (Jornada partida).
   - Sábados y Domingos: Turno `D` (Descanso).

---

## 8. Ciclo Personalizado (`custom`)

Cualquier usuario puede definir libremente una secuencia propia de 7 días (Lunes a Domingo) combinando cualquiera de las siglas oficiales (`M`, `T`, `N`, `GC`, `J`, `D`, etc.). Esta secuencia se repite todas las semanas del año respetando las vacaciones configuradas.
