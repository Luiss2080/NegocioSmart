"""Pruebas de la API web: sesión, permisos, inventario, caja, compras y reportes."""

import pytest

from api.app import create_app
from api.nucleo import abrir_db
from database.datos_ejemplo import sembrar

CUENTAS = {"admin": ("dueno_t", "clave-dueno-1"), "vendedor": ("cajero_t", "clave-cajero-1"),
           "almacen": ("almacen_t", "clave-almacen-1")}


@pytest.fixture()
def cliente(tmp_path, monkeypatch):
    for rol, (u, c) in CUENTAS.items():
        monkeypatch.setenv(f"NEGOCIOSMART_DEV_{rol.upper()}", f"{u}:{c}")
    ruta = str(tmp_path / "api.db")
    m = abrir_db(ruta)
    sembrar(m, CUENTAS, dias=20)
    m.desconectar()
    app = create_app(ruta, "desarrollo")
    return app.test_client()


def entrar(cliente, rol="admin"):
    u, c = CUENTAS[rol]
    r = cliente.post("/api/auth/login", json={"usuario": u, "clave": c})
    assert r.status_code == 200
    return {"Authorization": "Bearer " + r.get_json()["token"]}


def test_login_incorrecto(cliente):
    r = cliente.post("/api/auth/login", json={"usuario": "dueno_t", "clave": "mala"})
    assert r.status_code == 401


def test_acceso_rapido_solo_desarrollo(tmp_path, monkeypatch):
    monkeypatch.setenv("NEGOCIOSMART_DEV_ADMIN", "x:y")
    app = create_app(str(tmp_path / "p.db"), "produccion")
    assert app.test_client().get("/api/auth/rapidos").get_json() == []


def test_acceso_rapido_en_desarrollo(cliente):
    roles = {r["rol"] for r in cliente.get("/api/auth/rapidos").get_json()}
    assert roles == {"admin", "vendedor", "almacen"}
    assert cliente.post("/api/auth/rapido", json={"rol": "vendedor"}).status_code == 200


def test_sin_sesion_no_hay_datos(cliente):
    assert cliente.get("/api/productos").status_code == 401


def test_rol_vendedor_no_edita_productos_ni_ve_usuarios(cliente):
    h = entrar(cliente, "vendedor")
    assert cliente.get("/api/productos", headers=h).status_code == 200
    assert cliente.post("/api/productos", json={}, headers=h).status_code == 403
    assert cliente.get("/api/usuarios", headers=h).status_code == 403


def test_orden_real_sobre_toda_la_lista(cliente):
    h = entrar(cliente)
    r = cliente.get("/api/productos?orden=precio&dir=desc&por_pagina=5", headers=h).get_json()
    assert r["total"] == 40
    precios = [p["precio_venta"] for p in r["items"]]
    assert precios == sorted(precios, reverse=True)
    assert precios[0] == 30.0  # el más caro de todo el catálogo, no de la página


def test_crud_producto_y_desactivar(cliente):
    h = entrar(cliente)
    r = cliente.post("/api/productos", headers=h, json={
        "codigo": "NUE-1", "nombre": "Producto nuevo", "precio_compra": 2, "precio_venta": 3,
        "stock_actual": 5, "stock_minimo": 1})
    assert r.status_code == 201
    pid = r.get_json()["id"]
    assert cliente.put(f"/api/productos/{pid}", headers=h, json={"precio_venta": 4}).get_json()["precio_venta"] == 4
    dup = cliente.post("/api/productos", headers=h, json={"codigo": "NUE-1", "nombre": "x", "precio_venta": 1})
    assert dup.status_code == 400
    assert cliente.delete(f"/api/productos/{pid}", headers=h).status_code == 200
    inactivos = cliente.get("/api/productos?estado=inactivos", headers=h).get_json()
    assert inactivos["total"] == 1 and inactivos["conteos"]["activos"] == 40


def _stock(cliente, h, pid):
    return cliente.get(f"/api/productos/{pid}", headers=h).get_json()["stock_actual"]


def test_venta_descuenta_stock_y_anular_repone(cliente):
    h = entrar(cliente, "vendedor")
    antes = _stock(cliente, h, 1)
    r = cliente.post("/api/ventas", headers=h, json={"items": [{"producto_id": 1, "cantidad": 3}],
                                                     "metodo_pago": "qr"})
    assert r.status_code == 201
    venta = r.get_json()
    assert venta["total"] == 31.5 and _stock(cliente, h, 1) == antes - 3
    ha = entrar(cliente)
    assert cliente.delete(f"/api/ventas/{venta['id']}", headers=ha).status_code == 200
    assert _stock(cliente, h, 1) == antes
    assert cliente.delete(f"/api/ventas/{venta['id']}", headers=ha).status_code == 409


def test_venta_sin_stock_no_cambia_nada(cliente):
    h = entrar(cliente, "vendedor")
    antes = _stock(cliente, h, 1)
    r = cliente.post("/api/ventas", headers=h, json={"items": [
        {"producto_id": 1, "cantidad": 2}, {"producto_id": 8, "cantidad": 999}]})
    assert r.status_code == 409 and _stock(cliente, h, 1) == antes


def test_compra_suma_stock(cliente):
    h = entrar(cliente)
    antes = _stock(cliente, h, 8)
    r = cliente.post("/api/compras", headers=h, json={"proveedor_id": 1, "items": [
        {"producto_id": 8, "cantidad": 10, "costo_unitario": 10.5}]})
    assert r.status_code == 201 and _stock(cliente, h, 8) == antes + 10
    cid = r.get_json()["id"]
    assert cliente.delete(f"/api/compras/{cid}", headers=h).status_code == 200
    assert _stock(cliente, h, 8) == antes


def test_cierre_de_caja_con_diferencia(cliente):
    h = entrar(cliente, "vendedor")
    cliente.post("/api/ventas", headers=h, json={"items": [{"producto_id": 1, "cantidad": 2}]})
    esperado = cliente.get("/api/caja/resumen", headers=h).get_json()["efectivo"]["total"]
    assert esperado >= 21
    r = cliente.post("/api/caja/cierre", headers=h, json={"conteo": {"200": 1}}).get_json()
    assert r["contado"] == 200 and round(r["diferencia"], 2) == round(200 - esperado, 2)


def test_dashboard_coincide_con_reportes(cliente):
    h = entrar(cliente)
    d = cliente.get("/api/dashboard", headers=h).get_json()
    hoy = d["hoy"]["desde"]
    r = cliente.get(f"/api/reportes/resumen?desde={hoy}&hasta={hoy}", headers=h).get_json()
    assert r["total"] == d["hoy"]["total"] and r["ventas"] == d["hoy"]["ventas"]


def test_no_hay_ventas_en_el_futuro(cliente):
    h = entrar(cliente)
    r = cliente.get("/api/ventas?orden=fecha&dir=desc&por_pagina=1", headers=h).get_json()
    from api.nucleo import ahora_bolivia
    assert r["items"][0]["fecha_venta"] <= ahora_bolivia().strftime("%Y-%m-%dT%H:%M:%S")


def test_usuarios_no_puede_desactivarse_a_si_mismo(cliente):
    h = entrar(cliente)
    yo = cliente.get("/api/auth/yo", headers=h).get_json()["id"]
    assert cliente.delete(f"/api/usuarios/{yo}", headers=h).status_code == 400


def test_chat_y_demo_publicos(cliente):
    assert "Bs" in cliente.post("/api/publico/chat", json={"mensaje": "¿cuánto cuesta?"}).get_json()["respuesta"]
    assert cliente.post("/api/publico/demo", json={"nombre": "A", "telefono": "x"}).status_code == 400
    ok = cliente.post("/api/publico/demo", json={"nombre": "Rosa", "telefono": "+591 70000001"})
    assert ok.status_code == 201


def test_resumenes_y_contadores_son_reales(cliente):
    h = entrar(cliente)
    c = cliente.get("/api/contadores", headers=h).get_json()
    assert c["productos"] == 40 and c["clientes"] == 24 and c["proveedores"] == 7
    for ruta in ("productos", "categorias", "clientes", "proveedores", "usuarios", "ventas", "compras",
                 "caja/cierres", "actividad"):
        r = cliente.get(f"/api/{ruta}", headers=h).get_json()
        assert r["resumen"] and r["resumen"]["n"] >= 0, ruta
    assert cliente.get("/api/productos", headers=h).get_json()["resumen"]["n"] == 40
