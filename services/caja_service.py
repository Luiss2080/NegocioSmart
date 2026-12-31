"""Cierre de caja con arqueo por billetes y monedas bolivianos."""

import json
from decimal import Decimal
from typing import Any, Dict, Optional

DENOMINACIONES = ["200", "100", "50", "20", "10", "5", "2", "1", "0.5"]
HORA_BOLIVIA = "-4 hours"


def resumen_del_dia(db, fecha: Optional[str] = None) -> Dict[str, Any]:
    """Totales por método de pago de un día boliviano (por defecto, hoy)."""
    filtro = f"date(fecha_venta, '{HORA_BOLIVIA}') = " + (
        "?" if fecha else f"date('now', '{HORA_BOLIVIA}')")
    params = (fecha,) if fecha else ()
    filas = db.connection.execute(
        f"SELECT metodo_pago, COUNT(*) n, COALESCE(SUM(CAST(total AS REAL)),0) t "
        f"FROM ventas WHERE estado = 'completada' AND {filtro} GROUP BY metodo_pago", params
    ).fetchall()
    por = {f["metodo_pago"]: {"cantidad": f["n"], "total": round(f["t"], 2)} for f in filas}
    ultimo = db.connection.execute(
        "SELECT fecha_cierre FROM cierres_caja ORDER BY id DESC LIMIT 1").fetchone()
    return {
        "efectivo": por.get("efectivo", {"cantidad": 0, "total": 0.0}),
        "qr": por.get("qr", {"cantidad": 0, "total": 0.0}),
        "tarjeta": por.get("tarjeta", {"cantidad": 0, "total": 0.0}),
        "cantidad_ventas": sum(v["cantidad"] for v in por.values()),
        "total": round(sum(v["total"] for v in por.values()), 2),
        "ultimo_cierre": ultimo["fecha_cierre"] if ultimo else None,
    }


def total_conteo(conteo: Dict[str, int]) -> Decimal:
    """Suma billetes y monedas contados; ignora denominaciones inválidas."""
    total = Decimal("0")
    for den, cant in conteo.items():
        if den in DENOMINACIONES:
            total += Decimal(den) * max(int(cant or 0), 0)
    return total


def cerrar_caja(db, conteo: Dict[str, int], usuario_id: Optional[int], nota: str = "") -> Dict[str, Any]:
    """Registra el cierre: compara el efectivo contado contra lo que dice el sistema."""
    res = resumen_del_dia(db)
    esperado = Decimal(str(res["efectivo"]["total"]))
    contado = total_conteo(conteo)
    diferencia = contado - esperado
    cur = db.connection.execute(
        "INSERT INTO cierres_caja (usuario_id, esperado_efectivo, contado_efectivo, diferencia,"
        " ventas_qr, ventas_tarjeta, cantidad_ventas, conteo, nota) VALUES (?,?,?,?,?,?,?,?,?)",
        (usuario_id, str(esperado), str(contado), str(diferencia), str(res["qr"]["total"]),
         str(res["tarjeta"]["total"]), res["cantidad_ventas"], json.dumps(conteo), nota),
    )
    db.connection.commit()
    return {"id": cur.lastrowid, "esperado": float(esperado), "contado": float(contado),
            "diferencia": float(diferencia)}
