"""Listas de solo lectura con pestañas por estado, orden real y paginación."""

from flask import jsonify, request

from api.nucleo import a_bolivia, db


def listar_sql(select, busqueda, orden, filtros=None, col_estado="estado", fechas=(),
               col_fecha=None, resumen=None):
    """Aplica búsqueda, filtros, rango de fechas, pestaña, orden y página sobre `select`."""
    cond, par = [], []
    q = request.args.get("q", "").strip()
    if q:
        cond.append("(" + " OR ".join(f"{c} LIKE ?" for c in busqueda) + ")")
        par += [f"%{q}%"] * len(busqueda)
    for param, col in (filtros or {}).items():
        v = request.args.get(param)
        if v not in (None, "", "todos"):
            cond.append(f"{col} = ?")
            par.append(v)
    if col_fecha:
        for param, op in (("desde", ">="), ("hasta", "<=")):
            v = request.args.get(param)
            if v:
                cond.append(f"date({col_fecha}, '-4 hours') {op} ?")
                par.append(v)
    con = db().connection
    donde = (" WHERE " + " AND ".join(cond)) if cond else ""
    conteos = {"todos": con.execute(f"SELECT COUNT(*) c FROM ({select}) t{donde}", par).fetchone()["c"]}
    for f in con.execute(
            f"SELECT {col_estado} e, COUNT(*) c FROM ({select}) t{donde} GROUP BY {col_estado}", par):
        conteos[f["e"]] = f["c"]
    estado = request.args.get("estado", "todos")
    if estado != "todos":
        cond.append(f"{col_estado} = ?")
        par.append(estado)
        donde = " WHERE " + " AND ".join(cond)
    col = orden.get(request.args.get("orden", ""), next(iter(orden.values())))
    sentido = "ASC" if request.args.get("dir") == "asc" else "DESC"
    total = con.execute(f"SELECT COUNT(*) c FROM ({select}) t{donde}", par).fetchone()["c"]
    pagina = max(int(request.args.get("pagina", 1) or 1), 1)
    por = min(max(int(request.args.get("por_pagina", 10) or 10), 1), 100)
    filas = con.execute(f"SELECT * FROM ({select}) t{donde} ORDER BY {col} {sentido}, id DESC "
                        "LIMIT ? OFFSET ?", par + [por, (pagina - 1) * por]).fetchall()
    items = []
    for f in filas:
        d = dict(f)
        for k in fechas:
            d[k] = a_bolivia(d.get(k))
        items.append(d)
    resumen_datos = None
    if resumen:
        resumen_datos = dict(con.execute(f"SELECT {resumen} FROM ({select}) t").fetchone())
    return jsonify({"items": items, "total": total, "pagina": pagina, "por_pagina": por,
                    "conteos": conteos, "resumen": resumen_datos})
