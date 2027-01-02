"""Libreta de fiado: lo que cada vecino debe, con cargos y abonos en dinero exacto."""

from decimal import Decimal, InvalidOperation, ROUND_HALF_UP

CENTAVO = Decimal("0.01")
SALDO_SQL = ("ROUND(COALESCE(SUM(CASE WHEN f.tipo='cargo' THEN f.monto ELSE -f.monto END),0),2)")


class FiadoError(Exception):
    """Movimiento de fiado que no se puede anotar."""


def _monto(valor) -> Decimal:
    try:
        monto = Decimal(str(valor)).quantize(CENTAVO, rounding=ROUND_HALF_UP)
    except (InvalidOperation, ValueError) as exc:
        raise FiadoError("Escribe un monto válido") from exc
    if not monto.is_finite() or monto <= 0 or monto > Decimal("100000"):
        raise FiadoError("El monto debe ser mayor a cero y razonable")
    return monto


def saldo(connection, cliente_id: int) -> Decimal:
    fila = connection.execute(
        f"SELECT {SALDO_SQL} s FROM fiados f WHERE f.cliente_id = ?", (cliente_id,)).fetchone()
    return Decimal(str(fila[0] or 0)).quantize(CENTAVO)


def anotar(connection, cliente_id: int, tipo: str, monto, detalle="", usuario_id=None) -> Decimal:
    """Anota un cargo o un abono y devuelve el saldo que queda."""
    if tipo not in ("cargo", "abono"):
        raise FiadoError("El movimiento debe ser un cargo o un abono")
    cantidad = _monto(monto)
    cliente = connection.execute(
        "SELECT id FROM clientes WHERE id = ? AND activo = 1", (cliente_id,)).fetchone()
    if not cliente:
        raise FiadoError("Elige un cliente activo")
    debe = saldo(connection, cliente_id)
    if tipo == "abono" and cantidad > debe:
        raise FiadoError(f"El abono supera la deuda de Bs {debe}")
    connection.execute(
        "INSERT INTO fiados (cliente_id, tipo, monto, detalle, usuario_id) VALUES (?,?,?,?,?)",
        (cliente_id, tipo, float(cantidad), str(detalle or "").strip()[:120], usuario_id))
    connection.commit()
    return saldo(connection, cliente_id)
