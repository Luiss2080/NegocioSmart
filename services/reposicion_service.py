"""Pedido sugerido: cuánto reponer según lo que de verdad se vende, agrupado por proveedor."""

from math import ceil

VENDIDO = """
SELECT d.producto_id, SUM(d.cantidad) unidades FROM detalle_ventas d
JOIN ventas v ON v.id = d.venta_id
WHERE v.estado = 'completada' AND v.fecha_venta >= datetime('now', ?)
GROUP BY d.producto_id
"""

ULTIMO_PROVEEDOR = """
SELECT p.id, p.nombre, p.contacto, p.telefono FROM detalle_compras d
JOIN compras c ON c.id = d.compra_id JOIN proveedores p ON p.id = c.proveedor_id
WHERE d.producto_id = ? AND c.estado = 'recibida' AND p.activo = 1
ORDER BY c.fecha_compra DESC LIMIT 1
"""


def sugerir(connection, cobertura: int = 14, ventana: int = 30) -> dict:
    """Productos que no alcanzan para `cobertura` días según la venta de los últimos `ventana`."""
    vendidos = {f["producto_id"]: f["unidades"]
                for f in connection.execute(VENDIDO, (f"-{int(ventana)} days",))}
    grupos = {}
    for p in connection.execute(
            "SELECT id, codigo, nombre, stock_actual, stock_minimo, precio_compra FROM productos "
            "WHERE activo = 1 ORDER BY nombre"):
        ritmo = vendidos.get(p["id"], 0) / ventana
        dias = p["stock_actual"] / ritmo if ritmo else None
        corto = p["stock_actual"] <= p["stock_minimo"] or (dias is not None and dias < cobertura)
        pedir = ceil(ritmo * cobertura + p["stock_minimo"] - p["stock_actual"]) if corto else 0
        if pedir <= 0:
            continue
        prov = connection.execute(ULTIMO_PROVEEDOR, (p["id"],)).fetchone()
        clave = prov["id"] if prov else 0
        grupo = grupos.setdefault(clave, {
            "proveedor_id": clave or None,
            "proveedor": prov["nombre"] if prov else "Sin proveedor todavía",
            "contacto": prov["contacto"] if prov else None,
            "telefono": prov["telefono"] if prov else None,
            "items": [], "total": 0.0})
        costo = round(pedir * float(p["precio_compra"]), 2)
        grupo["items"].append({
            "id": p["id"], "codigo": p["codigo"], "nombre": p["nombre"], "stock": p["stock_actual"],
            "dias": None if dias is None else int(dias), "pedir": pedir, "costo": costo})
        grupo["total"] = round(grupo["total"] + costo, 2)
    lista = sorted(grupos.values(), key=lambda g: -g["total"])
    for g in lista:
        g["items"].sort(key=lambda i: (i["dias"] is None, i["dias"] or 0))
    return {"cobertura": cobertura, "grupos": lista,
            "total": round(sum(g["total"] for g in lista), 2),
            "productos": sum(len(g["items"]) for g in lista)}
