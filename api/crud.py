"""CRUD genérico con búsqueda, filtros, orden real sobre toda la lista y paginación."""

from flask import jsonify, request

from api.auth import requiere
from api.nucleo import ErrorApi, a_bolivia, db, registrar_actividad
from api.auth import usuario_actual


class Recurso:
    """Describe una tabla y registra sus rutas REST en un blueprint."""

    def __init__(self, nombre, tabla, modulo, campos, busqueda, orden, select=None,
                 filtros=None, requeridos=(), fechas=(), etiqueta=None, col_activo="activo", resumen=None):
        self.resumen = resumen
        self.col_activo = col_activo
        self.nombre, self.tabla, self.modulo = nombre, tabla, modulo
        self.campos, self.busqueda, self.orden = campos, busqueda, orden
        self.select = select or f"SELECT t.* FROM {tabla} t"
        self.filtros, self.requeridos, self.fechas = filtros or {}, requeridos, fechas
        self.etiqueta = etiqueta or nombre

    def _fila(self, fila):
        d = dict(fila)
        for f in self.fechas:
            d[f] = a_bolivia(d.get(f))
        return d

    def _where(self):
        cond, par = [], []
        q = request.args.get("q", "").strip()
        if q:
            cond.append("(" + " OR ".join(f"{c} LIKE ?" for c in self.busqueda) + ")")
            par += [f"%{q}%"] * len(self.busqueda)
        for param, col in self.filtros.items():
            v = request.args.get(param)
            if v not in (None, "", "todos"):
                cond.append(f"{col} = ?")
                par.append(v)
        return cond, par

    def listar(self):
        cond, par = self._where()
        estado = request.args.get("estado", "activos")
        conteos = {}
        for k, v in (("activos", 1), ("inactivos", 0)):
            conteos[k] = db().connection.execute(
                f"SELECT COUNT(*) c FROM ({self.select}) AS t WHERE t.activo = {v}"
                + (" AND " + " AND ".join(cond) if cond else ""), par
            ).fetchone()["c"]
        conteos["todos"] = conteos["activos"] + conteos["inactivos"]
        if estado in ("activos", "inactivos"):
            cond.append("t.activo = ?")
            par.append(1 if estado == "activos" else 0)
        orden = request.args.get("orden", next(iter(self.orden)))
        col = self.orden.get(orden, next(iter(self.orden.values())))
        sentido = "DESC" if request.args.get("dir") == "desc" else "ASC"
        donde = (" WHERE " + " AND ".join(cond)) if cond else ""
        sql = f"SELECT * FROM ({self.select}) AS t{donde}"
        total = db().connection.execute(f"SELECT COUNT(*) c FROM ({sql})", par).fetchone()["c"]
        pagina = max(int(request.args.get("pagina", 1) or 1), 1)
        por = min(max(int(request.args.get("por_pagina", 10) or 10), 1), 100)
        filas = db().connection.execute(
            f"{sql} ORDER BY {col} {sentido}, id DESC LIMIT ? OFFSET ?", par + [por, (pagina - 1) * por]
        ).fetchall()
        resumen = None
        if self.resumen:
            resumen = dict(db().connection.execute(
                f"SELECT {self.resumen} FROM ({self.select}) AS t WHERE t.activo = 1").fetchone())
        return jsonify({"items": [self._fila(f) for f in filas], "total": total, "pagina": pagina,
                        "por_pagina": por, "conteos": conteos, "resumen": resumen})

    def _validar(self, datos, parcial=False):
        limpio = {}
        for c in self.campos:
            if c in datos:
                v = datos[c]
                limpio[self.col_activo if c == "activo" else c] = v.strip() if isinstance(v, str) else v
        for c in self.requeridos:
            if (not parcial or c in limpio) and limpio.get(c) in (None, ""):
                raise ErrorApi(f"Falta completar: {c.replace('_', ' ')}")
        return limpio

    def _uno(self, id_):
        fila = db().connection.execute(f"SELECT * FROM ({self.select}) AS t WHERE t.id = ?", (id_,)).fetchone()
        if not fila:
            raise ErrorApi("No encontramos ese registro", 404)
        return self._fila(fila)

    def crear(self):
        datos = self._validar(request.get_json(silent=True) or {})
        for c in self.requeridos:
            datos.setdefault(c, None)
        cols = list(datos)
        try:
            cur = db().connection.execute(
                f"INSERT INTO {self.tabla} ({','.join(cols)}) VALUES ({','.join('?' * len(cols))})",
                [datos[c] for c in cols])
            db().connection.commit()
        except Exception as exc:  # noqa: BLE001
            db().connection.rollback()
            raise ErrorApi(self._mensaje_integridad(exc)) from exc
        registrar_actividad(usuario_actual(), "crear", self.etiqueta, f"#{cur.lastrowid}")
        return jsonify(self._uno(cur.lastrowid)), 201

    def editar(self, id_):
        self._uno(id_)
        datos = self._validar(request.get_json(silent=True) or {}, parcial=True)
        if not datos:
            raise ErrorApi("No hay cambios para guardar")
        try:
            db().connection.execute(
                f"UPDATE {self.tabla} SET {','.join(f'{c}=?' for c in datos)} WHERE id = ?",
                list(datos.values()) + [id_])
            db().connection.commit()
        except Exception as exc:  # noqa: BLE001
            db().connection.rollback()
            raise ErrorApi(self._mensaje_integridad(exc)) from exc
        registrar_actividad(usuario_actual(), "editar", self.etiqueta, f"#{id_}")
        return jsonify(self._uno(id_))

    def borrar(self, id_):
        self._uno(id_)
        db().connection.execute(f"UPDATE {self.tabla} SET {self.col_activo} = 0 WHERE id = ?", (id_,))
        db().connection.commit()
        registrar_actividad(usuario_actual(), "desactivar", self.etiqueta, f"#{id_}")
        return jsonify({"ok": True})

    @staticmethod
    def _mensaje_integridad(exc):
        t = str(exc)
        if "UNIQUE" in t:
            return "Ya existe un registro con ese código o nombre"
        if "NOT NULL" in t:
            return "Faltan datos obligatorios"
        return "No se pudo guardar, revisa los datos"

    def registrar(self, bp):
        m, n = self.modulo, self.nombre
        bp.add_url_rule(f"/{n}", f"{n}_l", requiere(m)(self.listar), methods=["GET"])
        bp.add_url_rule(f"/{n}/<int:id_>", f"{n}_v",
                        requiere(m)(lambda id_: jsonify(self._uno(id_))), methods=["GET"])
        bp.add_url_rule(f"/{n}", f"{n}_c", requiere(m, "w")(self.crear), methods=["POST"])
        bp.add_url_rule(f"/{n}/<int:id_>", f"{n}_e", requiere(m, "w")(self.editar), methods=["PUT"])
        bp.add_url_rule(f"/{n}/<int:id_>", f"{n}_b", requiere(m, "w")(self.borrar), methods=["DELETE"])
