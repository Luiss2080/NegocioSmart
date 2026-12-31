"""Anulación de ventas: devuelve el stock y marca la venta como anulada, en una transacción."""

from services.ventas_service import VentaServiceError


def anular_venta(db, venta_id: int) -> None:
    """Anula una venta completada y repone el stock de sus productos."""
    con = db.connection
    try:
        fila = con.execute("SELECT estado FROM ventas WHERE id = ?", (venta_id,)).fetchone()
        if not fila:
            raise VentaServiceError("La venta no existe")
        if fila["estado"] == "anulada":
            raise VentaServiceError("La venta ya estaba anulada")
        for d in con.execute("SELECT producto_id, cantidad FROM detalle_ventas WHERE venta_id = ?",
                             (venta_id,)).fetchall():
            con.execute(
                "UPDATE productos SET stock_actual = stock_actual + ?, "
                "fecha_modificacion = CURRENT_TIMESTAMP WHERE id = ?",
                (d["cantidad"], d["producto_id"]),
            )
        con.execute("UPDATE ventas SET estado = 'anulada' WHERE id = ?", (venta_id,))
        con.commit()
    except VentaServiceError:
        con.rollback()
        raise
