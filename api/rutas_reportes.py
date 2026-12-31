"""Dashboard y reportes calculados siempre con datos reales de la base."""

from datetime import timedelta

from flask import Blueprint, jsonify, request

from api.auth import requiere
from api.nucleo import ahora_bolivia, db

bp = Blueprint("reportes", __name__)
LOCAL = "date(v.fecha_venta, '-4 hours')"


def _rango():
    hoy = ahora_bolivia().date()
    hasta = request.args.get("hasta") or hoy.isoformat()
    desde = request.args.get("desde") or (hoy - timedelta(days=29)).isoformat()
    return desde, hasta


def _uno(sql, par=()):
    return db().connection.execute(sql, par).fetchone()


def _todos(sql, par=()):
    return [dict(r) for r in db().connection.execute(sql, par).fetchall()]


def calcular(desde, hasta):
    p = (desde, hasta)
    base = f"FROM ventas v WHERE v.estado='completada' AND {LOCAL} BETWEEN ? AND ?"
    r = _uno(f"SELECT COUNT(*) n, COALESCE(ROUND(SUM(v.total),2),0) total {base}", p)
    gan = _uno(
        f"SELECT COALESCE(ROUND(SUM((d.precio_unitario - pr.precio_compra) * d.cantidad),2),0) g "
        f"FROM detalle_ventas d JOIN ventas v ON v.id=d.venta_id JOIN productos pr ON pr.id=d.producto_id "
        f"WHERE v.estado='completada' AND {LOCAL} BETWEEN ? AND ?", p)["g"]
    return {
        "desde": desde, "hasta": hasta, "ventas": r["n"], "total": r["total"], "ganancia": gan,
        "ticket_promedio": round(r["total"] / r["n"], 2) if r["n"] else 0,
        "serie": _todos(f"SELECT {LOCAL} dia, COUNT(*) ventas, ROUND(SUM(v.total),2) total {base} "
                        "GROUP BY dia ORDER BY dia", p),
        "metodos": _todos(f"SELECT v.metodo_pago metodo, COUNT(*) ventas, ROUND(SUM(v.total),2) total "
                          f"{base} GROUP BY v.metodo_pago ORDER BY total DESC", p),
        "top": _todos(
            f"SELECT pr.nombre, SUM(d.cantidad) unidades, ROUND(SUM(d.subtotal_linea),2) total "
            f"FROM detalle_ventas d JOIN ventas v ON v.id=d.venta_id JOIN productos pr ON pr.id=d.producto_id "
            f"WHERE v.estado='completada' AND {LOCAL} BETWEEN ? AND ? GROUP BY pr.id "
            "ORDER BY unidades DESC LIMIT 8", p),
        "categorias": _todos(
            f"SELECT COALESCE(c.nombre,'Sin categoría') nombre, ROUND(SUM(d.subtotal_linea),2) total "
            f"FROM detalle_ventas d JOIN ventas v ON v.id=d.venta_id JOIN productos pr ON pr.id=d.producto_id "
            f"LEFT JOIN categorias c ON c.id=pr.categoria_id WHERE v.estado='completada' "
            f"AND {LOCAL} BETWEEN ? AND ? GROUP BY c.id ORDER BY total DESC", p),
        "horas": _todos(f"SELECT strftime('%H', v.fecha_venta, '-4 hours') hora, COUNT(*) ventas {base} "
                        "GROUP BY hora ORDER BY hora", p),
    }


@bp.get("/reportes/resumen")
@requiere("reportes")
def resumen():
    desde, hasta = _rango()
    return jsonify(calcular(desde, hasta))


@bp.get("/dashboard")
@requiere("dashboard")
def dashboard():
    hoy = ahora_bolivia().date()
    ayer = hoy - timedelta(days=1)
    h, a = calcular(hoy.isoformat(), hoy.isoformat()), calcular(ayer.isoformat(), ayer.isoformat())
    s = calcular((hoy - timedelta(days=13)).isoformat(), hoy.isoformat())
    stock = _uno("SELECT COUNT(*) c, COALESCE(SUM(stock_actual*precio_compra),0) valor FROM productos "
                 "WHERE activo=1")
    bajos = _todos("SELECT id, nombre, stock_actual, stock_minimo FROM productos WHERE activo=1 "
                   "AND stock_actual <= stock_minimo ORDER BY stock_actual LIMIT 6")
    n_bajos = _uno("SELECT COUNT(*) c FROM productos WHERE activo=1 AND stock_actual <= stock_minimo")["c"]
    return jsonify({
        "hoy": h, "ayer_total": a["total"], "serie": s["serie"], "top": s["top"], "metodos": h["metodos"],
        "productos": stock["c"], "valor_inventario": round(stock["valor"], 2),
        "stock_bajo": n_bajos, "alertas": bajos,
        "clientes": _uno("SELECT COUNT(*) c FROM clientes WHERE activo=1 AND codigo IS NOT 'GENERAL'")["c"],
        "compras_mes": _uno("SELECT COALESCE(ROUND(SUM(total),2),0) t FROM compras WHERE estado='recibida' "
                            "AND date(fecha_compra,'-4 hours') >= ?",
                            ((hoy - timedelta(days=29)).isoformat(),))["t"],
    })


@bp.get("/contadores")
@requiere("dashboard")
def contadores():
    """Números para los contadores del menú lateral."""
    def n(sql):
        return _uno(sql)["c"]
    return jsonify({
        "productos": n("SELECT COUNT(*) c FROM productos WHERE activo=1"),
        "categorias": n("SELECT COUNT(*) c FROM categorias WHERE activa=1"),
        "clientes": n("SELECT COUNT(*) c FROM clientes WHERE activo=1 AND codigo IS NOT 'GENERAL'"),
        "proveedores": n("SELECT COUNT(*) c FROM proveedores WHERE activo=1"),
        "compras": n("SELECT COUNT(*) c FROM compras WHERE estado='recibida'"),
        "ventas": n("SELECT COUNT(*) c FROM ventas WHERE estado='completada' AND "
                    "date(fecha_venta,'-4 hours') = date('now','-4 hours')"),
        "cierres": n("SELECT COUNT(*) c FROM cierres_caja"),
        "usuarios": n("SELECT COUNT(*) c FROM usuarios WHERE activo=1"),
        "actividad": n("SELECT COUNT(*) c FROM actividad"),
    })
