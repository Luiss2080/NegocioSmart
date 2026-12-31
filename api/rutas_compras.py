"""Compras a proveedores con ingreso de stock."""

from flask import Blueprint, jsonify, request

from api.auth import requiere, usuario_actual
from api.listas import listar_sql
from api.nucleo import ErrorApi, a_bolivia, db, registrar_actividad
from services.compras_service import CompraError, anular_compra, registrar_compra

bp = Blueprint("compras", __name__)

SELECT = ("SELECT c.id, c.folio, c.total, c.estado, c.nota, c.fecha_compra, c.proveedor_id, "
          "p.nombre proveedor, (SELECT COALESCE(SUM(cantidad),0) FROM detalle_compras d "
          "WHERE d.compra_id = c.id) unidades FROM compras c JOIN proveedores p ON p.id = c.proveedor_id")


@bp.get("/compras")
@requiere("compras")
def listar():
    return listar_sql(SELECT, ["t.folio", "t.proveedor"],
                      {"fecha": "t.fecha_compra", "total": "t.total", "proveedor": "t.proveedor",
                       "folio": "t.folio"}, {"proveedor_id": "t.proveedor_id"},
                      fechas=("fecha_compra",), col_fecha="t.fecha_compra",
                      resumen="COUNT(*) n, ROUND(COALESCE(SUM(CASE WHEN t.estado='recibida' THEN t.total END),0),2) total, COALESCE(SUM(t.unidades),0) unidades, COALESCE(SUM(t.estado='anulada'),0) anuladas")


@bp.get("/compras/<int:id_>")
@requiere("compras")
def ver(id_):
    c = db().connection.execute(f"SELECT * FROM ({SELECT}) WHERE id = ?", (id_,)).fetchone()
    if not c:
        raise ErrorApi("La compra no existe", 404)
    d = dict(c)
    d["fecha_compra"] = a_bolivia(d["fecha_compra"])
    d["lineas"] = [dict(r) for r in db().connection.execute(
        "SELECT d.cantidad, d.costo_unitario, d.subtotal, p.nombre, p.codigo FROM detalle_compras d "
        "JOIN productos p ON p.id = d.producto_id WHERE d.compra_id = ?", (id_,))]
    return jsonify(d)


@bp.post("/compras")
@requiere("compras", "w")
def crear():
    d = request.get_json(silent=True) or {}
    try:
        r = registrar_compra(db(), int(d.get("proveedor_id", 0) or 0), d.get("items", []),
                             usuario_actual()["id"], d.get("nota", ""))
    except CompraError as exc:
        raise ErrorApi(str(exc), 409) from exc
    registrar_actividad(usuario_actual(), "compra", "compra", r["folio"])
    return jsonify(r), 201


@bp.delete("/compras/<int:id_>")
@requiere("compras", "w")
def anular(id_):
    try:
        anular_compra(db(), id_)
    except CompraError as exc:
        raise ErrorApi(str(exc), 409) from exc
    registrar_actividad(usuario_actual(), "anular", "compra", f"#{id_}")
    return jsonify({"ok": True})
