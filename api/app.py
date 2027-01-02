"""Fábrica de la aplicación Flask de NegocioSmart."""

import os

from flask import Flask, jsonify, send_from_directory

from api import auth, rutas_admin, rutas_catalogo, rutas_compras, rutas_ideas, rutas_publico, rutas_reportes, rutas_ventas
from api.nucleo import abrir_db, cerrar_db, registrar_errores

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def create_app(ruta_db=None, entorno=None):
    app = Flask(__name__, static_folder=None)
    app.config["RUTA_DB"] = ruta_db or os.environ.get("NEGOCIOSMART_DB") or os.path.join(RAIZ, "data", "web.db")
    app.config["ENTORNO"] = entorno or os.environ.get("NEGOCIOSMART_ENTORNO", "produccion")
    abrir_db(app.config["RUTA_DB"]).desconectar()
    app.teardown_appcontext(cerrar_db)
    registrar_errores(app)
    for modulo in (auth, rutas_catalogo, rutas_ventas, rutas_compras, rutas_reportes, rutas_admin,
                   rutas_publico, rutas_ideas):
        app.register_blueprint(modulo.bp, url_prefix="/api")

    @app.get("/api/salud")
    def salud():
        return jsonify({"ok": True})

    dist = os.path.join(RAIZ, "web", "dist")

    @app.get("/", defaults={"ruta": ""})
    @app.get("/<path:ruta>")
    def interfaz(ruta):
        if ruta.startswith("api/"):
            return jsonify({"error": "No encontramos lo que buscas"}), 404
        archivo = os.path.join(dist, ruta)
        if ruta and os.path.isfile(archivo):
            return send_from_directory(dist, ruta)
        return send_from_directory(dist, "index.html")

    return app
