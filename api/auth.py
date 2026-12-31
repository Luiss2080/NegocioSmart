"""Autenticación por token firmado (HMAC) y permisos por rol."""

import base64
import hashlib
import hmac
import json
import os
import secrets
import time
from functools import wraps

from flask import Blueprint, current_app, g, jsonify, request

from api.nucleo import ErrorApi, db, registrar_actividad
from utils.seguridad import verificar_password

bp = Blueprint("auth", __name__)

DURACION = 60 * 60 * 12
_SECRETO_PROCESO = secrets.token_hex(32)

# r = solo ver, w = ver y modificar
PERMISOS = {
    "admin": {"dashboard": "w", "caja": "w", "ventas": "w", "productos": "w", "categorias": "w",
              "clientes": "w", "proveedores": "w", "compras": "w", "reportes": "w",
              "usuarios": "w", "ajustes": "w", "cierres": "w"},
    "vendedor": {"dashboard": "r", "caja": "w", "ventas": "w", "productos": "r", "categorias": "r",
                 "clientes": "w", "cierres": "w"},
    "almacen": {"dashboard": "r", "productos": "w", "categorias": "w", "proveedores": "w",
                "compras": "w", "reportes": "r"},
}
ETIQUETAS_ROL = {"admin": "Dueño", "vendedor": "Cajero", "almacen": "Almacenero"}


def _secreto() -> bytes:
    return (os.environ.get("NEGOCIOSMART_SECRETO") or _SECRETO_PROCESO).encode()


def emitir_token(usuario: dict) -> str:
    carga = {"id": usuario["id"], "usuario": usuario["usuario"], "rol": usuario["rol"],
             "exp": int(time.time()) + DURACION}
    cuerpo = base64.urlsafe_b64encode(json.dumps(carga).encode()).decode().rstrip("=")
    firma = hmac.new(_secreto(), cuerpo.encode(), hashlib.sha256).hexdigest()
    return f"{cuerpo}.{firma}"


def leer_token(token: str):
    try:
        cuerpo, firma = token.split(".")
        esperada = hmac.new(_secreto(), cuerpo.encode(), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(firma, esperada):
            return None
        carga = json.loads(base64.urlsafe_b64decode(cuerpo + "=" * (-len(cuerpo) % 4)))
        return carga if carga["exp"] > time.time() else None
    except (ValueError, KeyError, TypeError):
        return None


def usuario_actual() -> dict:
    encabezado = request.headers.get("Authorization", "")
    carga = leer_token(encabezado[7:]) if encabezado.startswith("Bearer ") else None
    if not carga:
        raise ErrorApi("Inicia sesión para continuar", 401)
    fila = db().connection.execute(
        "SELECT id, usuario, nombre, rol, activo FROM usuarios WHERE id = ?", (carga["id"],)).fetchone()
    if not fila or not fila["activo"]:
        raise ErrorApi("Tu cuenta está desactivada", 401)
    g.usuario = dict(fila)
    return g.usuario


def requiere(modulo: str, nivel: str = "r"):
    """Exige sesión y permiso sobre el módulo. nivel 'w' = puede modificar."""
    def deco(fn):
        @wraps(fn)
        def interior(*a, **kw):
            u = usuario_actual()
            permiso = PERMISOS.get(u["rol"], {}).get(modulo)
            if not permiso or (nivel == "w" and permiso != "w"):
                raise ErrorApi("Tu rol no tiene permiso para esta acción", 403)
            return fn(*a, **kw)
        return interior
    return deco


def _datos_publicos(u) -> dict:
    return {"id": u["id"], "usuario": u["usuario"], "nombre": u["nombre"], "rol": u["rol"],
            "rol_etiqueta": ETIQUETAS_ROL.get(u["rol"], u["rol"]),
            "permisos": PERMISOS.get(u["rol"], {})}


def _iniciar(usuario: str, clave: str):
    fila = db().connection.execute(
        "SELECT * FROM usuarios WHERE usuario = ? AND activo = 1", (usuario,)).fetchone()
    if not fila or not verificar_password(clave, fila["password_hash"]):
        raise ErrorApi("Usuario o contraseña incorrectos", 401)
    db().connection.execute(
        "UPDATE usuarios SET ultimo_acceso = CURRENT_TIMESTAMP WHERE id = ?", (fila["id"],))
    db().connection.commit()
    registrar_actividad(dict(fila), "ingreso", "sesión", "Inicio de sesión")
    return jsonify({"token": emitir_token(fila), "usuario": _datos_publicos(fila)})


@bp.post("/auth/login")
def login():
    d = request.get_json(silent=True) or {}
    return _iniciar(str(d.get("usuario", "")).strip(), str(d.get("clave", "")))


def cuentas_rapidas() -> dict:
    """Cuentas de acceso rápido: solo en desarrollo y desde variables de entorno."""
    if current_app.config.get("ENTORNO") != "desarrollo":
        return {}
    cuentas = {}
    for rol in PERMISOS:
        valor = os.environ.get(f"NEGOCIOSMART_DEV_{rol.upper()}", "")
        if ":" in valor:
            usuario, clave = valor.split(":", 1)
            cuentas[rol] = (usuario, clave)
    return cuentas


@bp.get("/auth/rapidos")
def rapidos():
    lista = []
    for rol, (usuario, _c) in cuentas_rapidas().items():
        fila = db().connection.execute(
            "SELECT nombre FROM usuarios WHERE usuario = ? AND activo = 1", (usuario,)).fetchone()
        if fila:
            lista.append({"rol": rol, "etiqueta": ETIQUETAS_ROL[rol], "nombre": fila["nombre"]})
    return jsonify(lista)


@bp.post("/auth/rapido")
def rapido():
    rol = (request.get_json(silent=True) or {}).get("rol")
    cuenta = cuentas_rapidas().get(rol)
    if not cuenta:
        raise ErrorApi("El acceso rápido no está disponible", 404)
    return _iniciar(*cuenta)


@bp.get("/auth/yo")
def yo():
    return jsonify(_datos_publicos(usuario_actual()))
