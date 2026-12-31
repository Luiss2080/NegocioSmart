"""Servicio de compras: registra la compra y suma el stock en una sola transacción."""

from datetime import datetime
from decimal import Decimal
from typing import Any, Dict, List, Optional

from services.ventas_service import VentaServiceError


class CompraError(VentaServiceError):
    """Error al registrar una compra."""


def registrar_compra(db, proveedor_id: int, items: List[Dict[str, Any]],
                     usuario_id: Optional[int] = None, nota: str = "") -> Dict[str, Any]:
    """Registra una compra recibida: ingresa stock y actualiza el costo del producto."""
    lineas = []
    for it in items:
        cantidad = int(it.get("cantidad", 0) or 0)
        costo = Decimal(str(it.get("costo_unitario", "0")))
        if cantidad <= 0 or costo < 0:
            continue
        lineas.append((int(it["producto_id"]), cantidad, costo))
    if not lineas:
        raise CompraError("La compra no tiene productos con cantidad válida")

    con = db.connection
    total = sum((c * q for _, q, c in lineas), Decimal("0"))
    folio = f"C-{datetime.now().strftime('%Y%m%d%H%M%S%f')}"
    try:
        if not con.execute("SELECT 1 FROM proveedores WHERE id = ? AND activo = 1",
                           (proveedor_id,)).fetchone():
            raise CompraError("El proveedor no existe o está inactivo")
        cur = con.execute(
            "INSERT INTO compras (folio, proveedor_id, total, nota, usuario_id) VALUES (?,?,?,?,?)",
            (folio, proveedor_id, str(total.quantize(Decimal("0.01"))), nota, usuario_id),
        )
        compra_id = cur.lastrowid
        for producto_id, cantidad, costo in lineas:
            r = con.execute(
                "UPDATE productos SET stock_actual = stock_actual + ?, precio_compra = ?, "
                "fecha_modificacion = CURRENT_TIMESTAMP WHERE id = ?",
                (cantidad, str(costo), producto_id),
            )
            if r.rowcount != 1:
                raise CompraError(f"El producto #{producto_id} no existe")
            con.execute(
                "INSERT INTO detalle_compras (compra_id, producto_id, cantidad, costo_unitario, subtotal)"
                " VALUES (?,?,?,?,?)",
                (compra_id, producto_id, cantidad, str(costo), str((costo * cantidad).quantize(Decimal("0.01")))),
            )
        con.commit()
    except CompraError:
        con.rollback()
        raise
    except Exception as exc:  # noqa: BLE001
        con.rollback()
        raise CompraError(f"No se pudo registrar la compra: {exc}") from exc
    return {"id": compra_id, "folio": folio, "total": str(total.quantize(Decimal("0.01")))}


def anular_compra(db, compra_id: int) -> None:
    """Anula una compra y descuenta el stock ingresado (si aún alcanza)."""
    con = db.connection
    try:
        fila = con.execute("SELECT estado FROM compras WHERE id = ?", (compra_id,)).fetchone()
        if not fila:
            raise CompraError("La compra no existe")
        if fila["estado"] == "anulada":
            raise CompraError("La compra ya estaba anulada")
        for d in con.execute("SELECT producto_id, cantidad FROM detalle_compras WHERE compra_id = ?",
                             (compra_id,)).fetchall():
            r = con.execute(
                "UPDATE productos SET stock_actual = stock_actual - ? WHERE id = ? AND stock_actual >= ?",
                (d["cantidad"], d["producto_id"], d["cantidad"]),
            )
            if r.rowcount != 1:
                raise CompraError("No se puede anular: parte de esa mercadería ya se vendió")
        con.execute("UPDATE compras SET estado = 'anulada' WHERE id = ?", (compra_id,))
        con.commit()
    except CompraError:
        con.rollback()
        raise
