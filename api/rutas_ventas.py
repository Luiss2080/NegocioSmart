"""Punto de venta, historial de ventas, anulaciones y ticket."""

from decimal import Decimal

from flask import Blueprint, jsonify, request

from api.auth import requiere, usuario_actual
from api.listas import listar_sql
from api.nucleo import ErrorApi, a_bolivia, db, registrar_actividad
from services.anulacion_service import anular_venta
from services.caja_service import cerrar_caja, resumen_del_dia
from services.ventas_service import VentaServiceError, procesar_venta_atomica

bp = Blueprint("ventas", __name__)

SELECT_VENTAS = ("SELECT v.id, v.folio, v.total, v.subtotal, v.descuento, v.metodo_pago, v.estado, "
                 "v.fecha_venta, COALESCE(c.nombre,'Cliente General') cliente, "
                 "(SELECT COALESCE(SUM(cantidad),0) FROM detalle_ventas d WHERE d.venta_id = v.id) unidades "
                 "FROM ventas v LEFT JOIN clientes c ON c.id = v.cliente_id")


def _tasa() -> Decimal:
    f = db().connection.execute("SELECT valor FROM configuracion WHERE clave='tasa_impuesto'").fetchone()
    return Decimal(f["valor"] or "0") if f else Decimal("0")


@bp.get("/ventas")
@requiere("ventas")
def listar():
    return listar_sql(
        SELECT_VENTAS, ["t.folio", "t.cliente"],
        {"fecha": "t.fecha_venta", "total": "t.total", "folio": "t.folio", "cliente": "t.cliente"},
        {"metodo_pago": "t.metodo_pago"}, fechas=("fecha_venta",), col_fecha="t.fecha_venta",
        resumen="COUNT(*) n, ROUND(COALESCE(SUM(CASE WHEN t.estado='completada' THEN t.total END),0),2) total, "
                "COALESCE(SUM(t.estado='anulada'),0) anuladas, COALESCE(SUM(t.metodo_pago='qr'),0) qr")


def _detalle(id_):
    v = db().connection.execute(f"SELECT * FROM ({SELECT_VENTAS}) WHERE id = ?", (id_,)).fetchone()
    if not v:
        raise ErrorApi("La venta no existe", 404)
    d = dict(v)
    d["fecha_venta"] = a_bolivia(d["fecha_venta"])
    d["lineas"] = [dict(r) for r in db().connection.execute(
        "SELECT d.cantidad, d.precio_unitario, d.subtotal_linea, p.nombre, p.codigo "
        "FROM detalle_ventas d JOIN productos p ON p.id = d.producto_id WHERE d.venta_id = ?", (id_,))]
    return d


@bp.get("/ventas/<int:id_>")
@requiere("ventas")
def ver(id_):
    return jsonify(_detalle(id_))


@bp.post("/ventas")
@requiere("caja", "w")
def cobrar():
    d = request.get_json(silent=True) or {}
    items = [{"producto_id": i["producto_id"], "cantidad": i["cantidad"],
              "precio_unitario": db().connection.execute(
                  "SELECT precio_venta FROM productos WHERE id = ?", (i["producto_id"],)).fetchone()[0]}
             for i in d.get("items", []) if db().connection.execute(
                 "SELECT 1 FROM productos WHERE id = ?", (i.get("producto_id"),)).fetchone()]
    metodo = d.get("metodo_pago", "efectivo")
    if metodo not in ("efectivo", "qr", "tarjeta"):
        raise ErrorApi("Método de pago no válido")
    try:
        r = procesar_venta_atomica(db(), items, d.get("cliente_id"), metodo,
                                   Decimal(str(d.get("descuento", 0) or 0)), _tasa())
    except VentaServiceError as exc:
        raise ErrorApi(str(exc), 409) from exc
    registrar_actividad(usuario_actual(), "venta", "venta", r.folio)
    return jsonify(_detalle(r.venta_id)), 201


@bp.delete("/ventas/<int:id_>")
@requiere("ventas", "w")
def anular(id_):
    try:
        anular_venta(db(), id_)
    except VentaServiceError as exc:
        raise ErrorApi(str(exc), 409) from exc
    registrar_actividad(usuario_actual(), "anular", "venta", f"#{id_}")
    return jsonify({"ok": True})


@bp.get("/caja/resumen")
@requiere("cierres")
def resumen():
    return jsonify(resumen_del_dia(db()))


@bp.post("/caja/cierre")
@requiere("cierres", "w")
def cierre():
    d = request.get_json(silent=True) or {}
    r = cerrar_caja(db(), d.get("conteo", {}), usuario_actual()["id"], d.get("nota", ""))
    registrar_actividad(usuario_actual(), "cierre", "caja", f"Diferencia {r['diferencia']}")
    return jsonify(r), 201


@bp.get("/caja/cierres")
@requiere("cierres")
def cierres():
    return listar_sql(
        "SELECT c.*, COALESCE(u.nombre,'—') cajero, "
        "CASE WHEN c.diferencia = 0 THEN 'cuadrado' WHEN c.diferencia > 0 THEN 'sobrante' "
        "ELSE 'faltante' END estado FROM cierres_caja c LEFT JOIN usuarios u ON u.id = c.usuario_id",
        ["t.cajero"], {"fecha": "t.fecha_cierre", "diferencia": "t.diferencia"},
        fechas=("fecha_cierre",),
        resumen="COUNT(*) n, COALESCE(SUM(t.estado='cuadrado'),0) cuadrados, ROUND(COALESCE(SUM(t.diferencia),0),2) diferencia, ROUND(COALESCE(SUM(t.contado_efectivo),0),2) contado")
