"""Productos, categorías, clientes y proveedores (CRUD con búsqueda y orden real)."""

from flask import Blueprint

from api.crud import Recurso

bp = Blueprint("catalogo", __name__)

PRODUCTOS = Recurso(
    "productos", "productos", "productos",
    ["codigo", "nombre", "descripcion", "categoria_id", "precio_compra", "precio_venta",
     "stock_actual", "stock_minimo", "unidad_medida", "activo"],
    ["t.nombre", "t.codigo", "t.categoria"],
    {"nombre": "t.nombre", "codigo": "t.codigo", "precio": "t.precio_venta", "stock": "t.stock_actual",
     "margen": "t.margen", "categoria": "t.categoria"},
    select=("SELECT p.*, COALESCE(c.nombre,'Sin categoría') categoria, "
            "ROUND(p.precio_venta - p.precio_compra, 2) margen, "
            "CASE WHEN p.stock_actual <= 0 THEN 'agotado' WHEN p.stock_actual <= p.stock_minimo "
            "THEN 'bajo' ELSE 'normal' END nivel "
            "FROM productos p LEFT JOIN categorias c ON c.id = p.categoria_id"),
    filtros={"categoria_id": "t.categoria_id", "nivel": "t.nivel"},
    requeridos=("codigo", "nombre", "precio_venta"), etiqueta="producto",
    resumen=("COUNT(*) n, ROUND(COALESCE(SUM(t.stock_actual*t.precio_compra),0),2) valor, "
             "COALESCE(SUM(t.nivel != 'normal'),0) criticos, COALESCE(SUM(t.nivel='agotado'),0) agotados, "
             "ROUND(COALESCE(AVG((t.precio_venta-t.precio_compra)*100.0/NULLIF(t.precio_venta,0)),0),1) margen"))

CATEGORIAS = Recurso(
    "categorias", "categorias", "categorias", ["nombre", "descripcion", "activo"],
    ["t.nombre", "t.descripcion"], {"nombre": "t.nombre", "productos": "t.productos"},
    select=("SELECT c.id, c.nombre, c.descripcion, c.activa activo, "
            "(SELECT COUNT(*) FROM productos p WHERE p.categoria_id = c.id AND p.activo = 1) productos "
            "FROM categorias c"), requeridos=("nombre",), etiqueta="categoría", col_activo="activa",
    resumen="COUNT(*) n, COALESCE(SUM(t.productos),0) productos, COALESCE(SUM(t.productos=0),0) vacias, COALESCE(MAX(t.productos),0) mayor")

CLIENTES = Recurso(
    "clientes", "clientes", "clientes",
    ["codigo", "nombre", "apellidos", "email", "telefono", "direccion", "rfc", "activo"],
    ["t.nombre", "t.apellidos", "t.telefono", "t.rfc"],
    {"nombre": "t.nombre", "compras": "t.compras", "gastado": "t.gastado", "ultima": "t.ultima"},
    select=("SELECT c.*, COALESCE(v.n,0) compras, COALESCE(v.s,0) gastado, v.u ultima FROM clientes c "
            "LEFT JOIN (SELECT cliente_id, COUNT(*) n, ROUND(SUM(total),2) s, MAX(fecha_venta) u "
            "FROM ventas WHERE estado='completada' GROUP BY cliente_id) v ON v.cliente_id = c.id "
            "WHERE c.codigo IS NOT 'GENERAL'"),
    requeridos=("nombre",), fechas=("ultima",), etiqueta="cliente",
    resumen="COUNT(*) n, COALESCE(SUM(t.compras>0),0) activos, ROUND(COALESCE(SUM(t.gastado),0),2) gastado, COALESCE(SUM(t.compras),0) compras")

PROVEEDORES = Recurso(
    "proveedores", "proveedores", "proveedores",
    ["nombre", "contacto", "telefono", "email", "direccion", "nit", "rubro", "activo"],
    ["t.nombre", "t.contacto", "t.rubro", "t.nit"],
    {"nombre": "t.nombre", "compras": "t.compras", "invertido": "t.invertido"},
    select=("SELECT p.*, COALESCE(c.n,0) compras, COALESCE(c.s,0) invertido FROM proveedores p "
            "LEFT JOIN (SELECT proveedor_id, COUNT(*) n, ROUND(SUM(total),2) s FROM compras "
            "WHERE estado='recibida' GROUP BY proveedor_id) c ON c.proveedor_id = p.id"),
    filtros={"rubro": "t.rubro"}, requeridos=("nombre",), etiqueta="proveedor",
    resumen="COUNT(*) n, COALESCE(SUM(t.compras),0) compras, ROUND(COALESCE(SUM(t.invertido),0),2) invertido, COUNT(DISTINCT t.rubro) rubros")

for recurso in (PRODUCTOS, CATEGORIAS, CLIENTES, PROVEEDORES):
    recurso.registrar(bp)
