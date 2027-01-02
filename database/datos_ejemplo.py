"""
Datos de EJEMPLO ficticios de una tienda de barrio de Santa Cruz de la Sierra.

Todo (personas, CI, teléfonos +591 7000xxxx, proveedores) es inventado y se
usa solo para demostrar el sistema. Las fechas llegan hasta ahora, nunca al
futuro, en hora de Bolivia (UTC-4). Uso:  python -m database.datos_ejemplo
"""

import os
import random
from datetime import datetime, timedelta, timezone

from utils.seguridad import hash_password

CATEGORIAS = ["Abarrotes", "Bebidas", "Lácteos y huevos", "Panadería", "Limpieza del hogar",
              "Snacks y golosinas", "Higiene personal"]

# (código, nombre, categoría, compra, venta, stock, mínimo, unidad)
PRODUCTOS = [
    ("ARR-001", "Arroz grano de oro 1 kg", 0, 8.0, 10.5, 60, 15, "kg"),
    ("AZU-001", "Azúcar blanca 1 kg", 0, 6.2, 7.5, 70, 20, "kg"),
    ("ACE-001", "Aceite de girasol 900 ml", 0, 16.5, 20.0, 34, 10, "pza"),
    ("FID-001", "Fideo tallarín 400 g", 0, 4.0, 5.5, 55, 15, "pza"),
    ("HAR-001", "Harina de trigo 1 kg", 0, 5.8, 7.0, 40, 12, "kg"),
    ("SAL-001", "Sal yodada 1 kg", 0, 2.0, 3.0, 45, 10, "kg"),
    ("LEN-001", "Lenteja 500 g", 0, 6.5, 8.5, 22, 8, "pza"),
    ("ATU-001", "Atún en aceite lata 170 g", 0, 11.0, 14.0, 4, 8, "pza"),
    ("CAF-001", "Café molido 200 g", 0, 17.0, 22.0, 18, 6, "pza"),
    ("COC-001", "Gaseosa cola 2 litros", 1, 9.5, 12.0, 48, 12, "pza"),
    ("COC-002", "Gaseosa cola 500 ml", 1, 3.8, 5.0, 72, 24, "pza"),
    ("AGU-001", "Agua mineral sin gas 2 litros", 1, 5.0, 7.0, 36, 12, "pza"),
    ("JUG-001", "Jugo de durazno 1 litro", 1, 8.0, 10.0, 28, 10, "pza"),
    ("CER-001", "Cerveza pacueña 620 ml", 1, 12.0, 15.0, 5, 12, "pza"),
    ("ENE-001", "Bebida energizante 250 ml", 1, 7.0, 9.0, 24, 8, "pza"),
    ("MAT-001", "Mate de coca caja x 25", 1, 6.0, 8.0, 20, 6, "pza"),
    ("LEC-001", "Leche entera 1 litro", 2, 7.5, 9.0, 80, 24, "pza"),
    ("LEC-002", "Leche deslactosada 1 litro", 2, 9.0, 11.0, 18, 8, "pza"),
    ("YOG-001", "Yogur frutilla 1 litro", 2, 11.0, 14.0, 26, 8, "pza"),
    ("QUE-001", "Queso criollo 250 g", 2, 14.0, 18.0, 15, 5, "pza"),
    ("HUE-001", "Maple de huevos x 30", 2, 24.0, 30.0, 12, 4, "pza"),
    ("MAN-001", "Mantequilla 200 g", 2, 9.5, 12.0, 20, 6, "pza"),
    ("PAN-001", "Pan de batalla (unidad)", 3, 0.4, 0.6, 250, 80, "pza"),
    ("PAN-002", "Marraqueta (unidad)", 3, 0.4, 0.6, 180, 60, "pza"),
    ("PAN-003", "Cuñapé x 10", 3, 8.0, 12.0, 14, 5, "pza"),
    ("GAL-001", "Galleta de agua paquete", 3, 3.0, 4.5, 40, 12, "pza"),
    ("DET-001", "Detergente en polvo 800 g", 4, 15.0, 19.0, 30, 8, "pza"),
    ("LAV-001", "Lavandina 1 litro", 4, 4.5, 6.0, 33, 10, "pza"),
    ("JAB-001", "Jabón de lavar barra", 4, 2.5, 3.5, 60, 15, "pza"),
    ("PAP-001", "Papel higiénico x 4", 4, 10.0, 13.0, 42, 12, "pza"),
    ("ESC-001", "Esponja de cocina x 3", 4, 3.0, 4.5, 3, 8, "pza"),
    ("PAPA-01", "Papas fritas bolsa 150 g", 5, 7.0, 9.5, 38, 12, "pza"),
    ("CHO-001", "Chocolate en barra 40 g", 5, 3.5, 5.0, 64, 20, "pza"),
    ("CHI-001", "Chicle caja x 20", 5, 5.0, 7.0, 26, 8, "pza"),
    ("MAN-002", "Maní salado 100 g", 5, 4.0, 6.0, 30, 10, "pza"),
    ("CARA-01", "Caramelos surtidos bolsa", 5, 5.5, 8.0, 22, 8, "pza"),
    ("JAB-002", "Jabón de tocador", 6, 3.0, 4.5, 50, 15, "pza"),
    ("SHA-001", "Shampoo 400 ml", 6, 15.0, 20.0, 16, 5, "pza"),
    ("PAS-001", "Pasta dental 90 g", 6, 8.0, 11.0, 24, 8, "pza"),
    ("DES-001", "Desodorante en barra", 6, 12.0, 16.0, 2, 5, "pza"),
]

NOMBRES = ["Rosa Mendoza Peña", "Carlos Justiniano Roca", "María Eugenia Vaca", "Juan Pablo Suárez",
           "Lucía Cuéllar Egüez", "Pedro Antelo Soliz", "Ana Belén Chávez", "Gustavo Rivero Parada",
           "Sandra Montaño Ribera", "Edgar Salvatierra", "Patricia Lijerón", "Marcelo Barba Añez",
           "Daniela Cabrera Oni", "Rodrigo Melgar Sosa", "Verónica Terceros", "Hugo Zambrana Rojas",
           "Nelly Cortéz Lara", "Fabián Moreno Ortiz", "Silvia Arce Gutiérrez", "Óscar Peredo Franco",
           "Carla Rojas Ibáñez", "Limbert Flores Medina", "Elena Paz Saucedo", "Tito Banzer Vargas"]

PROVEEDORES = [
    ("Distribuidora El Trébol", "Wálter Aguilera", "Abarrotes", "Av. Cristo Redentor 2do anillo"),
    ("Bebidas del Oriente", "Karina Soliz", "Bebidas", "Parque industrial, Santa Cruz"),
    ("Lácteos La Pampa", "Remberto Hurtado", "Lácteos", "Carretera a Cotoca km 5"),
    ("Panificadora San Martín", "Alicia Parada", "Panadería", "Barrio Equipetrol Norte"),
    ("Limpieza Total SCZ", "Iván Roca", "Limpieza", "Av. Banzer 6to anillo"),
    ("Golosinas Dulce Valle", "Mónica Saavedra", "Snacks", "Mercado Los Pozos, local 14"),
    ("Higiene y Hogar Bolivia", "Fernando Cuéllar", "Higiene", "Av. Grigotá 3er anillo"),
]

CALLES = ["Av. Santos Dumont", "Calle Libertad", "Av. Banzer", "Barrio Hamacas", "Av. Beni",
          "Barrio Sirari", "Calle Sucre", "Villa 1ro de Mayo", "Barrio Urbarí", "Av. Roca y Coronado"]


def _utc(dt_bolivia: datetime) -> str:
    return (dt_bolivia + timedelta(hours=4)).strftime("%Y-%m-%d %H:%M:%S")


def sembrar(db, cuentas_dev=None, semilla=2026, dias=60) -> dict:
    """Llena la base con datos de ejemplo. cuentas_dev: {rol: (usuario, clave)}."""
    rnd = random.Random(semilla)
    con = db.connection
    ahora = datetime.now(timezone(timedelta(hours=-4))).replace(tzinfo=None)

    ids_cat = []
    for nombre in CATEGORIAS:
        con.execute("INSERT OR IGNORE INTO categorias (nombre, descripcion) VALUES (?, ?)",
                    (nombre, f"{nombre} (de ejemplo)"))
        ids_cat.append(con.execute("SELECT id FROM categorias WHERE nombre=?", (nombre,)).fetchone()[0])
    ids_prod = []
    for cod, nom, cat, comp, ven, stock, minimo, uni in PRODUCTOS:
        con.execute(
            "INSERT OR IGNORE INTO productos (codigo, nombre, categoria_id, precio_compra, precio_venta,"
            " stock_actual, stock_minimo, unidad_medida) VALUES (?,?,?,?,?,?,?,?)",
            (cod, nom, ids_cat[cat], comp, ven, stock, minimo, uni))
        ids_prod.append(con.execute("SELECT id FROM productos WHERE codigo=?", (cod,)).fetchone()[0])
    ids_cli = []
    for i, nombre in enumerate(NOMBRES):
        n, ap = nombre.split(" ", 1)
        con.execute(
            "INSERT OR IGNORE INTO clientes (codigo, nombre, apellidos, telefono, direccion, rfc)"
            " VALUES (?,?,?,?,?,?)",
            (f"CL-{i + 1:03d}", n, ap, f"+591 7000{i + 10:04d}", f"{CALLES[i % len(CALLES)]} #{100 + i * 7}",
             f"{4000000 + rnd.randint(100000, 899999)} SC"))
        ids_cli.append(con.execute("SELECT id FROM clientes WHERE codigo=?", (f"CL-{i + 1:03d}",)).fetchone()[0])
    ids_prov = []
    for i, (nom, cont, rubro, dire) in enumerate(PROVEEDORES):
        con.execute(
            "INSERT INTO proveedores (nombre, contacto, telefono, email, direccion, nit, rubro)"
            " VALUES (?,?,?,?,?,?,?)",
            (nom, cont, f"+591 7000{i + 60:04d}", f"ventas@ejemplo-{i + 1}.bo", dire,
             f"{1020300000 + i * 137}", rubro))
        ids_prov.append(con.execute("SELECT last_insert_rowid()").fetchone()[0])

    cuentas = cuentas_dev or {}
    nombres_rol = {"admin": ("Rosa Mendoza", "admin"), "vendedor": ("Daniel Cuéllar", "vendedor"),
                   "almacen": ("Mario Antelo", "almacen")}
    for rol, (usuario, clave) in cuentas.items():
        con.execute(
            "INSERT OR REPLACE INTO usuarios (id, usuario, password_hash, nombre, email, rol)"
            " VALUES ((SELECT id FROM usuarios WHERE usuario=?),?,?,?,?,?)",
            (usuario, usuario, hash_password(clave), nombres_rol[rol][0], f"{usuario}@ejemplo.bo", rol))

    precios = {pid: p for pid, p in zip(ids_prod, PRODUCTOS)}
    n_ventas = 0
    for atras in range(dias, -1, -1):
        dia = (ahora - timedelta(days=atras)).replace(hour=0, minute=0, second=0, microsecond=0)
        cantidad = rnd.randint(9, 20) + (6 if dia.weekday() in (4, 5) else 0)
        for _ in range(cantidad):
            hora = rnd.choice([7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 19, 20, 21])
            momento = dia.replace(hour=hora, minute=rnd.randint(0, 59), second=rnd.randint(0, 59))
            if momento > ahora:
                continue
            lineas = rnd.sample(ids_prod, rnd.randint(1, 5))
            sub, det = 0.0, []
            for pid in lineas:
                cant = rnd.choice([1, 1, 1, 2, 2, 3, 4])
                precio = precios[pid][4]
                det.append((pid, cant, precio, round(cant * precio, 2)))
                sub += cant * precio
            sub = round(sub, 2)
            metodo = rnd.choices(["efectivo", "qr", "tarjeta"], [62, 30, 8])[0]
            cliente = rnd.choice(ids_cli) if rnd.random() < 0.45 else None
            estado = "anulada" if rnd.random() < 0.02 else "completada"
            n_ventas += 1
            cur = con.execute(
                "INSERT INTO ventas (folio, cliente_id, subtotal, descuento, impuestos, total, metodo_pago,"
                " estado, fecha_venta) VALUES (?,?,?,0,0,?,?,?,?)",
                (f"V-{momento:%Y%m%d%H%M%S}{n_ventas:04d}", cliente, sub, sub, metodo, estado, _utc(momento)))
            for pid, cant, precio, st in det:
                con.execute(
                    "INSERT INTO detalle_ventas (venta_id, producto_id, cantidad, precio_unitario,"
                    " subtotal_linea) VALUES (?,?,?,?,?)", (cur.lastrowid, pid, cant, precio, st))
    for i in range(18):
        momento = ahora - timedelta(days=rnd.randint(1, dias), hours=rnd.randint(0, 5))
        prov = rnd.choice(ids_prov)
        pids = rnd.sample(ids_prod, rnd.randint(3, 7))
        lin = [(pid, rnd.randint(10, 40), precios[pid][3]) for pid in pids]
        total = round(sum(c * k for _, c, k in lin), 2)
        cur = con.execute(
            "INSERT INTO compras (folio, proveedor_id, total, fecha_compra) VALUES (?,?,?,?)",
            (f"C-{momento:%Y%m%d%H%M%S}{i:02d}", prov, total, _utc(momento)))
        for pid, c, k in lin:
            con.execute("INSERT INTO detalle_compras (compra_id, producto_id, cantidad, costo_unitario,"
                        " subtotal) VALUES (?,?,?,?,?)", (cur.lastrowid, pid, c, k, round(c * k, 2)))
    if not con.execute("SELECT COUNT(*) FROM fiados").fetchone()[0]:
        anotados = [(0, 86.5, 20.0, "Abarrotes de la semana", 9), (3, 42.0, 0, "Leche y pan", 4),
                    (7, 128.0, 50.0, "Canasta del mes", 21), (11, 18.5, 0, "Gaseosa y galletas", 1),
                    (15, 64.0, 64.0, "Detergente y aceite", 12)]
        for pos, cargo, abono, detalle, atras in anotados:
            fecha = _utc(ahora - timedelta(days=atras))
            for tipo, monto, texto in (("cargo", cargo, detalle), ("abono", abono, "Pago en efectivo")):
                if monto:
                    con.execute("INSERT INTO fiados (cliente_id, tipo, monto, detalle, fecha) VALUES (?,?,?,?,?)",
                                (ids_cli[pos], tipo, monto, texto, fecha))
    con.commit()
    return {"productos": len(ids_prod), "clientes": len(ids_cli), "ventas": n_ventas}


def cuentas_desde_entorno() -> dict:
    cuentas = {}
    for rol in ("admin", "vendedor", "almacen"):
        v = os.environ.get(f"NEGOCIOSMART_DEV_{rol.upper()}", "")
        if ":" in v:
            cuentas[rol] = tuple(v.split(":", 1))
    return cuentas


if __name__ == "__main__":
    from api.__main__ import cargar_env
    from api.nucleo import abrir_db
    cargar_env()
    ruta = os.environ.get("NEGOCIOSMART_DB", "data/web.db")
    manager = abrir_db(ruta)
    print(sembrar(manager, cuentas_desde_entorno()))
    manager.desconectar()
