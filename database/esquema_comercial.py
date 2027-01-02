"""
Esquema comercial - NegocioSmart
================================

Tablas que completan el núcleo para una tienda de barrio: proveedores,
compras (con ingreso de stock), cierres de caja con arqueo por
billetes y auditoría de acciones del panel. Es idempotente: se puede
llamar en cada arranque sin perder datos.
"""

import sqlite3

_TABLAS = [
    """
    CREATE TABLE IF NOT EXISTS proveedores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre VARCHAR(200) NOT NULL,
        contacto VARCHAR(150),
        telefono VARCHAR(30),
        email VARCHAR(100),
        direccion TEXT,
        nit VARCHAR(30),
        rubro VARCHAR(80),
        activo BOOLEAN DEFAULT 1,
        fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS compras (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        folio VARCHAR(50) UNIQUE NOT NULL,
        proveedor_id INTEGER NOT NULL,
        total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
        estado VARCHAR(20) DEFAULT 'recibida',
        nota TEXT,
        usuario_id INTEGER,
        fecha_compra TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (proveedor_id) REFERENCES proveedores (id)
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS detalle_compras (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        compra_id INTEGER NOT NULL,
        producto_id INTEGER NOT NULL,
        cantidad INTEGER NOT NULL,
        costo_unitario DECIMAL(10,2) NOT NULL,
        subtotal DECIMAL(10,2) NOT NULL,
        FOREIGN KEY (compra_id) REFERENCES compras (id) ON DELETE CASCADE,
        FOREIGN KEY (producto_id) REFERENCES productos (id)
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS cierres_caja (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        fecha_cierre TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        usuario_id INTEGER,
        esperado_efectivo DECIMAL(10,2) NOT NULL DEFAULT 0.00,
        contado_efectivo DECIMAL(10,2) NOT NULL DEFAULT 0.00,
        diferencia DECIMAL(10,2) NOT NULL DEFAULT 0.00,
        ventas_qr DECIMAL(10,2) NOT NULL DEFAULT 0.00,
        ventas_tarjeta DECIMAL(10,2) NOT NULL DEFAULT 0.00,
        cantidad_ventas INTEGER NOT NULL DEFAULT 0,
        conteo TEXT,
        nota TEXT
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS actividad (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER,
        usuario VARCHAR(50),
        accion VARCHAR(40) NOT NULL,
        entidad VARCHAR(40),
        detalle TEXT,
        fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS fiados (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cliente_id INTEGER NOT NULL,
        tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('cargo', 'abono')),
        monto DECIMAL(10,2) NOT NULL CHECK (monto > 0),
        detalle TEXT,
        usuario_id INTEGER,
        fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (cliente_id) REFERENCES clientes (id)
    )
    """,
    "CREATE INDEX IF NOT EXISTS idx_fiados_cliente ON fiados (cliente_id)",
    "CREATE INDEX IF NOT EXISTS idx_compras_fecha ON compras (fecha_compra)",
    "CREATE INDEX IF NOT EXISTS idx_detalle_compras ON detalle_compras (compra_id)",
    "CREATE INDEX IF NOT EXISTS idx_actividad_fecha ON actividad (fecha)",
]

AJUSTES_INICIALES = {
    "negocio_nombre": "Mi Tienda de Barrio",
    "negocio_direccion": "Av. Santos Dumont 4to anillo, Santa Cruz de la Sierra",
    "negocio_telefono": "+591 70000000",
    "negocio_nit": "",
    "moneda": "Bs",
    "tasa_impuesto": "0",
    "stock_critico_aviso": "1",
    "ticket_pie": "Gracias por su compra, vecino",
}


def crear_esquema_comercial(connection: sqlite3.Connection) -> None:
    """Crea las tablas comerciales y los ajustes por defecto."""
    for sql in _TABLAS:
        connection.execute(sql)
    for clave, valor in AJUSTES_INICIALES.items():
        connection.execute(
            "INSERT OR IGNORE INTO configuracion (clave, valor, tipo) VALUES (?, ?, 'string')",
            (clave, valor),
        )
    connection.commit()
