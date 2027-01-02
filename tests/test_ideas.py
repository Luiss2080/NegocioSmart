"""Libreta de fiado y pedido sugerido."""

from tests.test_api import cliente, entrar  # noqa: F401  (fixture compartida)


def _cliente_sin_fiado(c, h):
    deudores = {i["cliente_id"] for i in c.get("/api/fiados", headers=h).get_json()["items"]}
    todos = c.get("/api/clientes?por_pagina=100", headers=h).get_json()["items"]
    return next(x["id"] for x in todos if x["id"] not in deudores)


def test_fiado_cargo_y_abono_exactos(cliente):  # noqa: F811
    h = entrar(cliente, "vendedor")
    cid = _cliente_sin_fiado(cliente, h)
    for _ in range(3):
        r = cliente.post("/api/fiados", json={"cliente_id": cid, "tipo": "cargo", "monto": 0.1}, headers=h)
    assert r.get_json()["saldo"] == 0.3
    r = cliente.post("/api/fiados", json={"cliente_id": cid, "tipo": "abono", "monto": "0.30"}, headers=h)
    assert r.status_code == 201 and r.get_json()["saldo"] == 0
    assert len(cliente.get(f"/api/fiados/{cid}", headers=h).get_json()["movimientos"]) == 4


def test_fiado_rechaza_montos_y_abonos_de_mas(cliente):  # noqa: F811
    h = entrar(cliente)
    cid = _cliente_sin_fiado(cliente, h)
    for cuerpo in ({"tipo": "cargo", "monto": -5}, {"tipo": "cargo", "monto": "abc"},
                   {"tipo": "cargo", "monto": "NaN"}, {"tipo": "abono", "monto": 1}, {"tipo": "otro", "monto": 1}):
        r = cliente.post("/api/fiados", json={"cliente_id": cid, **cuerpo}, headers=h)
        assert r.status_code == 400, cuerpo


def test_fiado_respeta_permisos(cliente):  # noqa: F811
    assert cliente.get("/api/fiados", headers=entrar(cliente, "almacen")).status_code == 403


def test_reposicion_agrupa_y_suma(cliente):  # noqa: F811
    h = entrar(cliente, "almacen")
    r = cliente.get("/api/reposicion?cobertura=14", headers=h).get_json()
    assert r["productos"] > 0
    assert r["total"] == round(sum(g["total"] for g in r["grupos"]), 2)
    assert all(i["pedir"] > 0 for g in r["grupos"] for i in g["items"])
    mas = cliente.get("/api/reposicion?cobertura=30", headers=h).get_json()
    assert mas["total"] >= r["total"]
    assert cliente.get("/api/reposicion", headers=entrar(cliente, "vendedor")).status_code == 403
