"""Piezas comunes de la API: conexión por petición, errores y hora de Bolivia."""

import os
from datetime import datetime, timedelta, timezone

from flask import current_app, g, jsonify

from database.db_manager import DatabaseManager
from database.esquema_comercial import crear_esquema_comercial

BOLIVIA = timezone(timedelta(hours=-4))


class ErrorApi(Exception):
    """Error de negocio con código HTTP y mensaje legible."""

    def __init__(self, mensaje, codigo=400):
        super().__init__(mensaje)
        self.mensaje = mensaje
        self.codigo = codigo


def ahora_bolivia() -> datetime:
    return datetime.now(BOLIVIA)


def abrir_db(ruta: str) -> DatabaseManager:
    """Abre (y prepara si hace falta) la base de datos indicada."""
    os.makedirs(os.path.dirname(os.path.abspath(ruta)), exist_ok=True)
    db = DatabaseManager()
    db.db_path = ruta
    if not db.inicializar_db():
        raise RuntimeError("No se pudo preparar la base de datos")
    crear_esquema_comercial(db.connection)
    return db


def db() -> DatabaseManager:
    """Conexión de la petición actual (se cierra al terminar)."""
    if "db" not in g:
        manager = DatabaseManager()
        manager.db_path = current_app.config["RUTA_DB"]
        manager.conectar()
        g.db = manager
    return g.db


def cerrar_db(_exc=None):
    manager = g.pop("db", None)
    if manager is not None:
        manager.desconectar()


def a_bolivia(valor):
    """Convierte un timestamp UTC de SQLite a texto ISO con hora de Bolivia."""
    if not valor:
        return None
    try:
        dt = datetime.strptime(str(valor)[:19], "%Y-%m-%d %H:%M:%S").replace(tzinfo=timezone.utc)
    except ValueError:
        return str(valor)
    return dt.astimezone(BOLIVIA).strftime("%Y-%m-%dT%H:%M:%S")


def registrar_actividad(usuario, accion, entidad="", detalle=""):
    uid = usuario.get("id") if usuario else None
    nombre = usuario.get("usuario") if usuario else None
    db().connection.execute(
        "INSERT INTO actividad (usuario_id, usuario, accion, entidad, detalle) VALUES (?,?,?,?,?)",
        (uid, nombre, accion, entidad, detalle))
    db().connection.commit()


def registrar_errores(app):
    @app.errorhandler(ErrorApi)
    def _api(e):
        return jsonify({"error": e.mensaje}), e.codigo

    @app.errorhandler(404)
    def _no(_e):
        return jsonify({"error": "No encontramos lo que buscas"}), 404

    @app.errorhandler(500)
    def _fallo(_e):
        return jsonify({"error": "Ocurrió un problema en el servidor"}), 500
