#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extractor del Libro de Horarios de Referencia (.numbers) → módulos JS.

Uso:
    pip install numbers-parser
    python3 scripts/extraer-libro.py LIBRO_HORARIOS.numbers src/libro-horarios/constants

Genera en <destino>:
    lineas/lineaNN.js      una línea completa (todos los tipos de día y variantes)
    lineas/index.js        metadatos ligeros + cargarLinea(id) (carga bajo demanda)
    indiceSC.js            índice de códigos SC → línea / día / variante / orden / turno
    relevos.js             franja de relevo, paradas de relevo y relevos de domingo
    informe-extraccion.txt avisos (horas fuera de secuencia, nombres sin resolver…)

Cuando salga una edición nueva del libro: se vuelve a ejecutar y listo.
Las correcciones confirmadas de erratas del libro viven en CORRECCIONES (más abajo).
"""
import sys, re, json, datetime, unicodedata, collections, pathlib
from numbers_parser import Document

# ───────────────────────── configuración editable ─────────────────────────

# Hora límite para relevar: a las 15:05 empieza el turno de tarde. Confirmada en cuadrante (L-V) y fijada igual
# para todos los días por el Convenio (anexo VII del pliego 2023: «turnos de tarde, todos los días, de 15:05 a 23:30»).
LIMITE_RELEVO = "15:05"

# Nombres completos que el libro no da (solo los que son inequívocos).
NOMBRES_MANUALES = {
    "gvia": "Gran Vía", "gv": "Gran Vía",
    "pzesp": "Plaza España", "pzaespana": "Plaza España", "pespana": "Plaza España",
    # confirmados en servicio
    "pzma": "Plaza Madrid", "pros": "Prosperidad", "picass": "Picasso",
}

ORDEN_DIAS = ["L-V", "Sábados", "Dom/Fest"]
VERDE = (205, 232, 181)  # fondo verde del libro = inicio de servicio / reanudación

# Erratas del libro contrastadas (se aplican tras extraer).
def _corr_l1_o2(o):
    for b in o["bloques"]:
        for p in b.get("pasos", []):
            if p.get("parada") == "G. Vía" and p.get("hora") == "18:20":
                p["hora"] = "16:20"
                return True
    return False

def _corr_l1_o1_descanso(o):
    for b in o["bloques"]:
        if b["tipo"] == "descanso" and b["n"] == 1 and b["hasta"] == "10:10":
            b["hasta"] = "10:00"
            return True
    return False

def _corr_paso(parada, vieja, nueva):
    """Cambia la hora de un paso concreto de la orden (la primera coincidencia)."""
    def fn(o):
        for b in o["bloques"]:
            for p in b.get("pasos", []):
                if p.get("parada") == parada and p.get("hora") == vieja:
                    p["hora"] = nueva
                    p.pop("revisar", None)
                    return True
        return False
    return fn

CORRECCIONES = [
    (1, "L-V", "base", 2, "Línea 1 L-V orden 2: G. Vía 18:20 → 16:20", _corr_l1_o2),
    (1, "L-V", "base", 1, "Línea 1 L-V orden 1: 1º descanso hasta 10:10 → 10:00", _corr_l1_o1_descanso),
    (4, "Sábados", "base", 3, "Línea 4 Sábados orden 3: P.L. 20:45 → 22:45", _corr_paso("P.L.", "20:45", "22:45")),
    (4, "Dom/Fest", "base", 3, "Línea 4 Dom/Fest orden 3: Cem 22:50 → 20:50", _corr_paso("Cem", "22:50", "20:50")),
    (12, "Sábados", "base", 1, "Línea 12 Sábados orden 1: M. II 15:30 → 13:30", _corr_paso("M. II", "15:30", "13:30")),
    (4, "L-V", "6bus", 4, "Línea 4 L-V (6 autobuses) orden 4: Cem 21:27 → 22:27", _corr_paso("Cem", "21:27", "22:27")),
    (4, "Sábados", "6bus", 4, "Línea 4 Sábados (6 autobuses) orden 4: Cem 21:27 → 22:27", _corr_paso("Cem", "21:27", "22:27")),
]

# ───────────────────────── utilidades ─────────────────────────

RE_ORDEN = re.compile(r"^ORDEN\s+(\d+)", re.I)
RE_LINEA_COL = re.compile(r"^LINEA\s+\d+", re.I)
RE_DESC = re.compile(r"(\d+)\s*º?\s*DESCANSO\s*(\(\s*CON RELEVO\s*\))?\s*(\d{1,2}[:.]\d{2})\s*A\s*(\d{1,2}[:.]\d{2})\s*(.*)$", re.I | re.S)
RE_HORA = re.compile(r"^(\d{1,2})[:.](\d{2})$")
RE_MIN = re.compile(r"^(\d+)\s*Min\.?$", re.I)
RE_SC = re.compile(r"SC\s*(\d+)", re.I)
RE_BUSES = re.compile(r"(\d+)\s*AUTOBUSES", re.I)

informe = []  # avisos para revisar a mano


def aviso(msg):
    informe.append(msg)


def sin_acentos(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")


def letras(s):
    return re.sub(r"[^a-z]", "", sin_acentos(s).lower())


def limpiar(s):
    return re.sub(r"\s+", " ", s).strip()


def hora(v):
    if isinstance(v, datetime.datetime):
        return f"{v.hour:02d}:{v.minute:02d}"
    if isinstance(v, datetime.time):
        return f"{v.hour:02d}:{v.minute:02d}"
    if isinstance(v, float) and 0 < v < 1:
        m = round(v * 1440)
        return f"{m // 60:02d}:{m % 60:02d}"
    if isinstance(v, str):
        m = RE_HORA.match(v.strip())
        if m:
            return f"{int(m[1]):02d}:{m[2]}"
    return None


def a_min(h):
    a, b = h.split(":")
    return int(a) * 60 + int(b)


def es_verde(cell):
    bg = getattr(cell.style, "bg_color", None)
    return bool(bg) and (bg.r, bg.g, bg.b) == VERDE


def titulo_bonito(s):
    t = limpiar(s).title()
    for a, b in {"Via": "Vía", "Jardin": "Jardín", "Jose": "José", "Zurguen": "Zurguén",
                 "Julian": "Julián", "Ii": "II", "Por Hospitales": "por Hospitales",
                 "Por Hosp": "por Hospitales", "Hosp": "Hospitales", "Buho": "Búho", "Linea": "Línea",
                 "Mierc": "Mié"}.items():
        t = re.sub(rf"\b{a}\b", b, t)
    return t.replace("( ", "(").replace(" )", ")")


# ───────────────────────── nombre de las hojas ─────────────────────────

RE_HOJA = re.compile(r"^(\d+|N)(?:\s*\((\d+)\))?(?:-(\d+)C)?(?:-([SD]))?(?:-(\d+))?$")


def parsear_nombre_hoja(nombre):
    """'LINEA 4-6C-S-1' → dict(linea=4, buses=6, dia='S', cont=1). None si no es una hoja de línea."""
    n = nombre.strip()
    if not n.upper().startswith("LINEA "):
        return None
    m = RE_HOJA.match(n[6:].strip())
    if not m:
        return None
    linea = m[1] if m[1] == "N" else int(m[1])
    return {"linea": linea, "buses": int(m[2] or m[3]) if (m[2] or m[3]) else None,
            "dia": m[4], "cont": int(m[5]) if m[5] else None}


def clave_dia(sufijo):
    return {"S": "Sábados", "D": "Dom/Fest"}.get(sufijo, "L-V")


# ───────────────────────── parseo de una hoja ─────────────────────────

class Grupo:
    def __init__(self, inicio, ancho, numero, etiqueta, labels):
        self.inicio, self.ancho, self.numero, self.etiqueta = inicio, ancho, numero, etiqueta
        self.labels = list(labels)         # clave de parada por posición (cambia con las re-cabeceras)
        self.labels_iniciales = list(labels)
        self.bloques = []
        self.nota_pendiente = None


def parsear_hoja(sheet):
    t = sheet.tables[0]
    nf, nc = t.num_rows, t.num_cols

    def val(r, c):
        return t.cell(r, c).value

    # fila de cabecera de grupos
    hr, modo_buho = None, False
    for r in range(min(8, nf)):
        celdas = [val(r, c) for c in range(nc)]
        if any(isinstance(v, str) and RE_ORDEN.match(v.strip()) for v in celdas):
            hr = r
            break
        if any(isinstance(v, str) and RE_LINEA_COL.match(v.strip()) for v in celdas):
            hr, modo_buho = r, True
            break
    if hr is None:
        return None

    # textos de título (por encima de la cabecera)
    textos = []
    for r in range(hr):
        for c in range(nc):
            v = val(r, c)
            if isinstance(v, str) and v.strip():
                textos.append(limpiar(v))
    buses = None
    resto = []
    for x in textos:
        m = RE_BUSES.search(x)
        if m:
            buses = int(m[1])
        else:
            resto.append(x)
    dia_texto = resto[-1] if resto else ""
    titulo = resto[-2] if len(resto) >= 2 else ""
    extra = resto[:-2]

    # grupos (uno por orden)
    grupos = []
    if modo_buho:
        inicios = [c for c in range(nc) if isinstance(val(hr, c), str) and RE_LINEA_COL.match(val(hr, c).strip())]
        fila_paradas, fila_datos = hr + 2, hr + 3
        for i, c in enumerate(inicios):
            sub = limpiar(val(hr + 1, c) or "")
            parada = limpiar(val(fila_paradas, c) or "")
            etiqueta = f"{titulo_bonito(sub)} · {titulo_bonito(limpiar(val(hr, c)))}"
            grupos.append(Grupo(c, 1, i + 1, etiqueta, [parada]))
    else:
        inicios = [c for c in range(nc) if isinstance(val(hr, c), str) and RE_ORDEN.match(val(hr, c).strip())]
        fila_paradas, fila_datos = hr + 1, hr + 2
        for i, c in enumerate(inicios):
            fin = inicios[i + 1] if i + 1 < len(inicios) else nc
            num = int(RE_ORDEN.match(val(hr, c).strip())[1])
            labels = [limpiar(val(fila_paradas, k) or "") for k in range(c, fin)]
            grupos.append(Grupo(c, fin - c, num, None, labels))

    # cuerpo
    for r in range(fila_datos, nf):
        for g in grupos:
            celdas = [t.cell(r, g.inicio + k) for k in range(g.ancho)]
            vals = [c.value for c in celdas]
            if all(v in (None, "") for v in vals):
                continue

            # descanso
            hallado = next(((k, RE_DESC.search(v)) for k, v in enumerate(vals) if isinstance(v, str) and RE_DESC.search(v)), None)
            if hallado:
                k, m = hallado
                desde, hasta = hora(m[3]), hora(m[4])
                if g.nota_pendiente:
                    g.bloques.append({"tipo": "nota", "texto": g.nota_pendiente})
                    g.nota_pendiente = None
                d = {"tipo": "descanso", "n": int(m[1]), "desde": desde, "hasta": hasta, "parada": g.labels[k]}
                if m[2]:
                    d["conRelevo"] = True  # «(CON RELEVO)»: se descansa en un punto y se vuelve a coger el bus
                if limpiar(m[5]):
                    d["detalle"] = limpiar(m[5])  # indicaciones del libro: dónde descansa / dónde vuelve a coger el bus
                    del d["parada"]  # la parada de la columna no es el lugar del descanso: manda el detalle
                g.bloques.append(d)
                continue

            # clasificar celdas
            cls = []
            for k, (cel, v) in enumerate(zip(celdas, vals)):
                if v in (None, ""):
                    continue
                h = hora(v)
                if h:
                    cls.append(("hora", k, h, es_verde(cel)))
                elif isinstance(v, str):
                    s = limpiar(v)
                    m = RE_MIN.match(s)
                    if m:
                        cls.append(("dur", k, int(m[1])))
                    elif s.upper() == "C":
                        cls.append(("c", k))
                    else:
                        cls.append(("txt", k, s))
                # otros tipos de celda (números sueltos…) se ignoran

            solo_txt = [x for x in cls if x[0] == "txt"]
            otros = [x for x in cls if x[0] != "txt"]

            # nueva cabecera de paradas en mitad de la tabla (p. ej. «Sólo hasta S. J.»)
            if len(solo_txt) >= 2 and not otros:
                for _, k, s in solo_txt:
                    g.labels[k] = s
                texto = g.nota_pendiente or "Cambio de paradas"
                g.nota_pendiente = None
                g.bloques.append({"tipo": "nota", "texto": texto, "parada": g.labels[-1]})
                continue

            if g.nota_pendiente:
                g.bloques.append({"tipo": "nota", "texto": g.nota_pendiente})
                g.nota_pendiente = None
            for _, k, s in solo_txt:
                g.nota_pendiente = s

            horas = [x for x in cls if x[0] == "hora"]
            durs = [x for x in cls if x[0] == "dur"]
            if horas:
                pasos = []
                for x in sorted(horas + durs, key=lambda y: y[1]):
                    if x[0] == "hora":
                        p = {"parada": g.labels[x[1]], "hora": x[2]}
                        if x[3]:
                            p["inicio"] = True
                    else:
                        p = {"parada": g.labels[x[1]], "nota": f"{x[2]} min"}
                    pasos.append(p)
                g.bloques.append({"tipo": "viaje", "pasos": pasos})
            else:
                for x in durs:
                    g.bloques.append({"tipo": "trayecto", "min": x[2], "parada": g.labels[x[1]]})
            for x in cls:
                if x[0] == "c":
                    g.bloques.append({"tipo": "marca", "marca": "C", "parada": g.labels[x[1]]})
        # fin del bucle por grupos
    for g in grupos:
        if g.nota_pendiente:
            g.bloques.append({"tipo": "nota", "texto": g.nota_pendiente})
            g.nota_pendiente = None

    # códigos SC (Tabla 2: fila 0 mañana, fila 1 tarde; una columna por orden)
    sc = None
    for tb in sheet.tables:
        if tb.name.strip().startswith("Tabla 2"):
            sc = [[(RE_SC.search(str(tb.cell(r, c).value or "")) or [None, None])[1] for c in range(tb.num_cols)]
                  for r in range(min(2, tb.num_rows))]
            break

    ordenes = []
    for i, g in enumerate(grupos):
        o = {"numero": g.numero, "bloques": g.bloques}
        if g.etiqueta:
            o["etiqueta"] = g.etiqueta
        if sc and i < len(sc[0]):
            m = sc[0][i]
            tt = sc[1][i] if len(sc) > 1 else None
            o["servicios"] = {"manana": f"SC{m}" if m else None, "tarde": f"SC{tt}" if tt else None}
        ordenes.append((o, g.labels_iniciales))
    return {"titulo": titulo, "extra": extra, "dia_texto": dia_texto, "buses": buses, "ordenes": ordenes}


# ───────────────────────── resolución de nombres de parada ─────────────────────────

def es_nombre_completo(s):
    return "." not in s and len(letras(s)) >= 6


def subsecuencia(corta, larga):
    if not corta or not larga or corta[0] != larga[0]:
        return False
    it = iter(larga)
    return all(ch in it for ch in corta)


def resolver_nombre(clave, largos, partes_titulo):
    L = letras(clave)
    if L in NOMBRES_MANUALES:
        return NOMBRES_MANUALES[L]
    for lg in largos:
        if lg != clave and es_nombre_completo(lg):
            return lg
    for p in partes_titulo:
        pn = letras(p)
        if len(L) >= 2 and (pn.startswith(L) or subsecuencia(L, pn)):
            return p
    return None


# ───────────────────────── validaciones ─────────────────────────

def validar(linea, dia, var, o):
    """Busca horas «descolocadas» (valores atípicos respecto a sus vecinas) y descansos que no encajan.
    No corrige nada: marca `revisar` y lo anota en el informe para confirmarlo contra el libro en papel."""
    ref = f"Línea {linea} · {dia} · {var} · orden {o['numero']}"
    pasos = [p for b in o["bloques"] if b["tipo"] == "viaje" for p in b["pasos"] if "hora" in p]
    t = [a_min(p["hora"]) for p in pasos]
    for i, p in enumerate(pasos):
        sig = t[i + 1:i + 3]
        ant = t[max(0, i - 2):i]
        alto = bool(sig) and all(t[i] > x for x in sig) and (not ant or all(t[i] > x for x in ant) or True)
        bajo = bool(ant) and all(t[i] < x for x in ant)
        if (alto and sig and t[i] > sig[0]) or (bajo and ant and t[i] < ant[-1]):
            vecinas = ", ".join(pasos[j]["hora"] for j in range(max(0, i - 1), min(len(pasos), i + 2)) if j != i)
            aviso(f"{ref}: {p['parada']} {p['hora']} no encaja con sus vecinas ({vecinas})")
            p["revisar"] = "Hora fuera de secuencia en el libro: revisar"
    # red de seguridad: cualquier bajada de hora que no haya quedado marcada arriba
    for i in range(1, len(pasos)):
        if t[i] < t[i - 1] and not pasos[i].get("revisar") and not pasos[i - 1].get("revisar"):
            aviso(f"{ref}: {pasos[i]['parada']} {pasos[i]['hora']} es anterior a la hora previa {pasos[i - 1]['hora']}")
            pasos[i]["revisar"] = "Hora fuera de secuencia en el libro: revisar"
    for i, b in enumerate(o["bloques"]):
        if b["tipo"] != "descanso":
            continue
        d, h = a_min(b["desde"]), a_min(b["hasta"])
        if h < d:
            aviso(f"{ref}: {b['n']}º descanso termina antes de empezar")
        for b2 in o["bloques"][i + 1:]:
            if b2["tipo"] == "viaje":
                h2 = next((a_min(p["hora"]) for p in b2["pasos"] if "hora" in p), None)
                if h2 is not None and h2 < h:
                    aviso(f"{ref}: {b['n']}º descanso termina {b['hasta']} pero la siguiente hora es {h2 // 60}:{h2 % 60:02d}")
                    b["revisar"] = "El fin del descanso no encaja con la siguiente salida: revisar"
                break


# ───────────────────────── escritura JS ─────────────────────────

def js(obj, nivel=0):
    pad = "  " * nivel
    if isinstance(obj, dict) and "tipo" in obj:
        return json.dumps(obj, ensure_ascii=False)
    if isinstance(obj, dict):
        if not obj:
            return "{}"
        partes = [f"{pad}  {json.dumps(k, ensure_ascii=False)}: {js(v, nivel + 1)}" for k, v in obj.items()]
        return "{\n" + ",\n".join(partes) + f"\n{pad}}}"
    if isinstance(obj, list):
        if not obj:
            return "[]"
        if all(not isinstance(x, (dict, list)) for x in obj):
            return json.dumps(obj, ensure_ascii=False)
        partes = [f"{pad}  {js(x, nivel + 1)}" for x in obj]
        return "[\n" + ",\n".join(partes) + f"\n{pad}]"
    return json.dumps(obj, ensure_ascii=False)


CABECERA = "// GENERADO por scripts/extraer-libro.py a partir del libro .numbers. No editar a mano:\n// las correcciones de erratas se anotan en CORRECCIONES dentro del script.\n"


def nombre_fichero(linea):
    return f"linea{linea:02d}.js" if isinstance(linea, int) else f"linea{linea}.js"


# ───────────────────────── principal ─────────────────────────

def main(origen, destino):
    doc = Document(origen)
    destino = pathlib.Path(destino)
    (destino / "lineas").mkdir(parents=True, exist_ok=True)

    lineas = collections.OrderedDict()
    relevo_domingo, paradas_relevo = [], {}

    for sheet in doc.sheets:
        nombre = sheet.name.strip()
        if nombre == "RELEVO -D":
            relevo_domingo = parsear_relevo_domingo(sheet)
            continue
        if nombre == "PARADAS RELEVO":
            paradas_relevo = parsear_paradas_relevo(sheet)
            continue
        info = parsear_nombre_hoja(nombre)
        if not info or not sheet.tables:
            continue
        datos = parsear_hoja(sheet)
        if not datos:
            aviso(f"Hoja «{nombre}» no reconocida: se ignora")
            continue
        lid = info["linea"]
        L = lineas.setdefault(lid, {"hojas": [], "titulos": [], "largos": collections.defaultdict(set),
                                    "canon": None, "extra": []})
        buses = datos["buses"] or info["buses"]
        if lid == "N":
            dia = datos["dia_texto"]
        else:
            dia = clave_dia(info["dia"])
        L["hojas"].append((dia, buses, datos, nombre))
        if datos["titulo"]:
            L["titulos"].append(datos["titulo"])
        L["extra"] += datos["extra"]
        # etiquetas iniciales por posición (para unificar abreviaturas entre hojas)
        for _, labels in datos["ordenes"]:
            for k, lab in enumerate(labels):
                L["largos"][k].add(lab)
        if L["canon"] is None and datos["ordenes"]:
            L["canon"] = list(datos["ordenes"][0][1])

    salida_meta, indice_sc = [], []
    nombres_sin_resolver = []

    for lid, L in lineas.items():
        canon = L["canon"] or []
        # mapa etiqueta cruda → clave canónica (por posición)
        mapa = {}
        for _, _, datos, _ in L["hojas"]:
            for _, labels in datos["ordenes"]:
                for k, lab in enumerate(labels):
                    if k < len(canon) and lab and lab != canon[k]:
                        mapa[lab] = canon[k]

        def canon_de(lab):
            return mapa.get(lab, lab)

        titulo_base = L["titulos"][0] if L["titulos"] else f"Línea {lid}"
        partes_titulo = [titulo_bonito(re.sub(r"\(.*?\)", "", p)).strip()
                         for tt in dict.fromkeys(L["titulos"]) for p in tt.split(" - ") if p.strip()]

        # agrupar por (día, variante)
        grupos_dv = collections.OrderedDict()
        for dia, buses, datos, nom in L["hojas"]:
            vid = "base" if not datos["buses"] and not buses else f"{buses}bus"
            if datos["buses"] is None and buses is None:
                vid = "base"
            grupos_dv.setdefault((dia, vid), {"buses": buses, "ordenes": [], "dia_texto": datos["dia_texto"]})
            for o, _ in datos["ordenes"]:
                for b in o["bloques"]:
                    if "parada" in b:
                        b["parada"] = canon_de(b["parada"])
                    for p in b.get("pasos", []):
                        p["parada"] = canon_de(p["parada"])
                grupos_dv[(dia, vid)]["ordenes"].append(o)

        paradas_usadas = collections.OrderedDict()

        def registrar(clave):
            if clave not in paradas_usadas:
                paradas_usadas[clave] = None

        dias = collections.OrderedDict()
        for (dia, vid), g in grupos_dv.items():
            g["ordenes"].sort(key=lambda o: o["numero"])
            n = len(g["ordenes"])
            var = {"id": vid, "etiqueta": f"{n} autobuses" if n != 1 else "1 autobús", "autobuses": n, "ordenes": g["ordenes"]}
            d = dias.setdefault(dia, {"diaTexto": g["dia_texto"], "variantes": []})
            d["variantes"].append(var)
        for dia, d in dias.items():
            d["variantes"].sort(key=lambda v: (v["id"] != "base", -v["autobuses"]))
        if lid == "N":  # búhos: claves de día legibles
            bonitas = collections.OrderedDict()
            for k, d in dias.items():
                nk = "Dom, Fest, Lun, Mar, Mié" if "LUN" in k.upper() else "Jue, Vie, Sáb, Víspera de fest."
                d["diaTexto"] = nk
                bonitas[nk] = d
            dias = bonitas

        # correcciones confirmadas + validación + paradas + índice SC
        for dia, d in dias.items():
            for var in d["variantes"]:
                for o in var["ordenes"]:
                    for (cl, cd, cv, co, desc, fn) in CORRECCIONES:
                        if (cl, cd, cv, co) == (lid, dia, var["id"], o["numero"]):
                            if fn(o):
                                aviso(f"Corrección aplicada: {desc}")
                            else:
                                aviso(f"¡CORRECCIÓN NO APLICADA (no se encontró el dato): {desc}")
                    if lid != "N":
                        validar(lid, dia, var["id"], o)
                    for b in o["bloques"]:
                        if "parada" in b:
                            registrar(b["parada"])
                        for p in b.get("pasos", []):
                            registrar(p["parada"])
                    sv = o.get("servicios")
                    if sv:
                        for turno in ("manana", "tarde"):
                            if sv.get(turno):
                                indice_sc.append({"sc": sv[turno], "turno": turno, "linea": lid, "dia": dia,
                                                  "variante": var["id"], "orden": o["numero"]})

        # nombres de parada
        for clave in paradas_usadas:
            pos = canon.index(clave) if clave in canon else None
            largos = set()
            if pos is not None:
                largos |= L["largos"][pos]
            largos |= {lab for lab, c in mapa.items() if c == clave}
            nombre_p = resolver_nombre(clave, sorted(largos, key=len, reverse=True), partes_titulo)
            if not nombre_p:
                nombre_p = clave
                nombres_sin_resolver.append(f"Línea {lid}: «{clave}»")
            paradas_usadas[clave] = {"codigo": clave, "nombre": nombre_p}

        # nombre de la línea
        if lid == "N":
            nombre_linea = "Búhos (líneas 91 y 92)"
        elif lid == 97:
            nombre_linea = "Rastro · " + titulo_bonito(L["titulos"][0])
        else:
            nombre_linea = titulo_bonito(titulo_base)

        # metadatos del día (búhos: qué días de la semana cubre)
        for dia, d in dias.items():
            if lid == "N":
                tx = sin_acentos(d["diaTexto"]).upper()
                if "LUN" in tx:
                    d["semana"], d["festivo"] = [0, 1, 2, 3], True
                else:
                    d["semana"], d["festivo"] = [4, 5, 6], False

        # `cabecera` = primera parada de la línea (de ahí salen los buses que se regulan)
        contenido = {"id": lid, "nombre": nombre_linea, "cabecera": canon[0] if canon else None,
                     "paradas": paradas_usadas, "dias": dias}
        if lid == 97:
            contenido["nota"] = "Servicio del Rastro: solo domingos."
        (destino / "lineas" / nombre_fichero(lid)).write_text(
            CABECERA + "export default " + js(contenido) + ";\n", encoding="utf-8")

        # metadatos ligeros
        dias_meta = []
        for dia in sorted(dias, key=lambda x: ORDEN_DIAS.index(x) if x in ORDEN_DIAS else 99):
            d = dias[dia]
            m = {"clave": dia, "diaTexto": d["diaTexto"],
                 "variantes": [{"id": v["id"], "etiqueta": v["etiqueta"], "autobuses": v["autobuses"]} for v in d["variantes"]]}
            if "semana" in d:
                m["semana"], m["festivo"] = d["semana"], d["festivo"]
            dias_meta.append(m)
        meta = {"id": lid, "nombre": nombre_linea, "dias": dias_meta}
        if lid == 97:
            meta["nota"] = contenido["nota"]
        salida_meta.append(meta)

    # orden de líneas: números ascendentes, luego 'N'
    salida_meta.sort(key=lambda m: (isinstance(m["id"], str), m["id"] if isinstance(m["id"], int) else 0))

    # lineas/index.js
    cargadores = ",\n".join(
        f"  {json.dumps(m['id'])}: () => import('./{nombre_fichero(m['id'])}')" for m in salida_meta)
    (destino / "lineas" / "index.js").write_text(
        CABECERA + "\n// Metadatos ligeros (para pintar filtros sin descargar los horarios).\nexport const LINEAS_META = "
        + js(salida_meta) + ";\n\nconst CARGADORES = {\n" + cargadores + ",\n};\n\nconst cache = new Map();\n\n"
        "// Descarga una línea bajo demanda (un chunk por línea) y la guarda en memoria.\n"
        "export function cargarLinea(id) {\n  if (cache.has(id)) return cache.get(id);\n"
        "  const cargador = CARGADORES[id];\n  if (!cargador) return Promise.reject(new Error(`Línea ${id} sin datos`));\n"
        "  const p = cargador().then((m) => m.default);\n  cache.set(id, p);\n"
        "  p.catch(() => cache.delete(id));\n  return p;\n}\n", encoding="utf-8")

    # indiceSC.js
    filas = ",\n".join("  " + json.dumps(e, ensure_ascii=False) for e in indice_sc)
    (destino / "indiceSC.js").write_text(
        CABECERA + "\n// Los códigos SC se repiten entre tipos de día (p. ej. SC25 en L-V y en Dom/Fest):\n"
        "// por eso cada entrada lleva su día y su variante.\nexport const INDICE_SC = [\n" + filas + ",\n];\n", encoding="utf-8")

    # relevos.js
    (destino / "relevos.js").write_text(
        CABECERA + "\n// Hora límite para relevar: a partir de ella empieza el turno de tarde (todos los días).\n"
        "export const LIMITE_RELEVO = " + json.dumps(LIMITE_RELEVO) + ";\n\n"
        "// Paradas donde pueden hacerse los relevos (hoja «PARADAS RELEVO»), por línea y sentido.\n"
        "export const PARADAS_RELEVO = " + js(paradas_relevo) + ";\n\n"
        "// Relevos concretos de domingos y festivos (hoja «RELEVO -D»).\n"
        "export const RELEVOS_DOMINGO = [\n" + ",\n".join("  " + json.dumps(x, ensure_ascii=False) for x in relevo_domingo) + ",\n];\n",
        encoding="utf-8")

    # informe
    if nombres_sin_resolver:
        aviso("Paradas sin nombre completo en el libro (se muestra la abreviatura): " + "; ".join(nombres_sin_resolver))
    (destino / "informe-extraccion.txt").write_text("\n".join(informe) + "\n", encoding="utf-8")
    print(f"Líneas: {len(salida_meta)} · códigos SC: {len(indice_sc)} · avisos: {len(informe)}")
    for x in informe:
        print(" -", x)


def parsear_relevo_domingo(sheet):
    res = []
    for t in sheet.tables:
        for base in range(0, t.num_rows, 6):
            if base + 5 >= t.num_rows + 1:
                break
            tit = str(t.cell(base, 0).value or "")
            m = re.search(r"LINEA\s+(\d+)\s+Orden\s+(\d+)º\s*\(\s*SC\s*(\d+)\s*\)", tit, re.I)
            if not m:
                continue
            horas = []
            for r in (base + 2, base + 4):
                for c in range(t.num_cols):
                    h = hora(t.cell(r, c).value)
                    if h:
                        horas.append(h)
            res.append({
                "linea": int(m[1]), "orden": int(m[2]), "sc": f"SC{m[3]}",
                "paradas": [limpiar(str(t.cell(base + 1, c).value or "")) for c in range(t.num_cols)],
                "horaPaso": horas[0] if horas else None,
                "relevo": limpiar(str(t.cell(base + 3, 0).value or "")),
                "horaFin": horas[1] if len(horas) > 1 else None,
                "fin": limpiar(str(t.cell(base + 5, 0).value or "")),
            })
    return res


def parsear_paradas_relevo(sheet):
    """La hoja apila bloques «LINEA n Sentido X» dentro de cada columna; cada bloque llega hasta la siguiente cabecera."""
    t = sheet.tables[0]
    res = collections.OrderedDict()
    for c in range(t.num_cols):
        actual = None
        for r in range(t.num_rows):
            v = t.cell(r, c).value
            if not (isinstance(v, str) and v.strip()):
                continue
            m = re.match(r"LINEA\s+(\d+)\s+Sentido\s+(.+)", v.strip(), re.I)
            if m:
                actual = {"sentido": limpiar(m[2]), "paradas": []}
                res.setdefault(m[1], []).append(actual)
            elif actual is not None:
                actual["paradas"].append(limpiar(v))
    return collections.OrderedDict(sorted(res.items(), key=lambda kv: int(kv[0])))


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(1)
    main(sys.argv[1], sys.argv[2])
