"""Libreta de fiado y pedido sugerido a proveedores."""

from datetime import date

from flask import Blueprint, jsonify, request

from api.auth import requiere, usuario_actual
from api.nucleo import ErrorApi, a_bolivia, ahora_bolivia, db, registrar_actividad
from services.fiado_service import SALDO_SQL, FiadoError, anotar, saldo
from services.reposicion_service import sugerir

bp = Blueprint("ideas", __name__)


def _dias_desde(iso):
    if not iso:
        return 0
    return max((ahora_bolivia().date() - date.fromisoformat(iso[:10])).days, 0)


@bp.get("/fiados")
@requiere("clientes")
def libreta():
    filas = db().connection.execute(
        f"SELECT c.id cliente_id, c.codigo, c.nombre, c.apellidos, c.telefono, {SALDO_SQL} saldo, "
        "MAX(f.fecha) ultimo, MIN(CASE WHEN f.tipo='cargo' THEN f.fecha END) desde "
        "FROM fiados f JOIN clientes c ON c.id = f.cliente_id GROUP BY c.id ORDER BY saldo DESC, c.nombre"
    ).fetchall()
    items = []
    for f in filas:
        d = dict(f)
        d["ultimo"] = a_bolivia(d["ultimo"])
        d["dias"] = _dias_desde(a_bolivia(d.pop("desde"))) if d["saldo"] > 0 else 0
        items.append(d)
    deben = [i for i in items if i["saldo"] > 0]
    return jsonify({"items": items, "deudores": len(deben),
                    "por_cobrar": round(sum(i["saldo"] for i in deben), 2)})


@bp.get("/fiados/<int:cliente_id>")
@requiere("clientes")
def historial(cliente_id):
    filas = db().connection.execute(
        "SELECT id, tipo, monto, detalle, fecha FROM fiados WHERE cliente_id = ? ORDER BY id DESC LIMIT 50",
        (cliente_id,)).fetchall()
    movimientos = [{**dict(f), "fecha": a_bolivia(f["fecha"])} for f in filas]
    return jsonify({"saldo": float(saldo(db().connection, cliente_id)), "movimientos": movimientos})


@bp.post("/fiados")
@requiere("clientes", "w")
def nuevo():
    d = request.get_json(silent=True) or {}
    try:
        queda = anotar(db().connection, int(d.get("cliente_id") or 0), d.get("tipo"), d.get("monto"),
                       d.get("detalle", ""), usuario_actual()["id"])
    except (FiadoError, TypeError, ValueError) as exc:
        raise ErrorApi(str(exc) if isinstance(exc, FiadoError) else "Elige un cliente") from exc
    registrar_actividad(usuario_actual(), "fiado", "libreta", f"{d.get('tipo')} #{d.get('cliente_id')}")
    return jsonify({"saldo": float(queda)}), 201


@bp.get("/reposicion")
@requiere("compras")
def reposicion():
    try:
        cobertura = int(request.args.get("cobertura", 14))
    except ValueError:
        cobertura = 14
    return jsonify(sugerir(db().connection, min(max(cobertura, 3), 60)))
