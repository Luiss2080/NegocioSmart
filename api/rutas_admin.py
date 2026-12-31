"""Usuarios, ajustes del negocio y registro de actividad."""

from flask import Blueprint, jsonify, request

from api.auth import PERMISOS, requiere, usuario_actual
from api.crud import Recurso
from api.listas import listar_sql
from api.nucleo import ErrorApi, db, registrar_actividad
from utils.seguridad import hash_password

bp = Blueprint("admin", __name__)

USUARIOS = Recurso(
    "usuarios", "usuarios", "usuarios", ["usuario", "nombre", "email", "rol", "activo"],
    ["t.usuario", "t.nombre", "t.email"], {"nombre": "t.nombre", "rol": "t.rol", "acceso": "t.ultimo_acceso"},
    select="SELECT id, usuario, nombre, email, rol, activo, ultimo_acceso, fecha_creacion FROM usuarios",
    filtros={"rol": "t.rol"}, requeridos=("usuario", "nombre", "rol"),
    fechas=("ultimo_acceso", "fecha_creacion"), etiqueta="usuario",
    resumen="COUNT(*) n, COALESCE(SUM(t.rol='admin'),0) duenos, COALESCE(SUM(t.rol='vendedor'),0) cajeros, COALESCE(SUM(t.rol='almacen'),0) almaceneros")
_crear, _editar, _borrar = USUARIOS.crear, USUARIOS.editar, USUARIOS.borrar


def _rol_valido(datos):
    if datos.get("rol") and datos["rol"] not in PERMISOS:
        raise ErrorApi("Ese rol no existe")


def crear_usuario():
    d = request.get_json(silent=True) or {}
    _rol_valido(d)
    clave = str(d.get("clave", ""))
    if len(clave) < 6:
        raise ErrorApi("La contraseña debe tener al menos 6 caracteres")
    cur_args = db().connection
    if cur_args.execute("SELECT 1 FROM usuarios WHERE usuario = ?", (d.get("usuario", ""),)).fetchone():
        raise ErrorApi("Ya existe un usuario con ese nombre de acceso")
    cur_args.execute("INSERT INTO usuarios (usuario, password_hash, nombre, email, rol) VALUES (?,?,?,?,?)",
                     (d["usuario"].strip(), hash_password(clave), d.get("nombre", "").strip(),
                      d.get("email"), d["rol"]))
    cur_args.commit()
    registrar_actividad(usuario_actual(), "crear", "usuario", d["usuario"])
    fila = cur_args.execute("SELECT id FROM usuarios WHERE usuario = ?", (d["usuario"].strip(),)).fetchone()
    return jsonify(USUARIOS._uno(fila["id"])), 201


def editar_usuario(id_):
    d = request.get_json(silent=True) or {}
    _rol_valido(d)
    if d.get("clave"):
        if len(d["clave"]) < 6:
            raise ErrorApi("La contraseña debe tener al menos 6 caracteres")
        db().connection.execute("UPDATE usuarios SET password_hash=? WHERE id=?",
                                (hash_password(d["clave"]), id_))
        db().connection.commit()
    if id_ == usuario_actual()["id"] and (d.get("activo") in (0, False) or
                                         d.get("rol", "admin") != "admin"):
        raise ErrorApi("No puedes quitarte tu propio acceso de dueño")
    return _editar(id_) if any(k in d for k in USUARIOS.campos) else jsonify(USUARIOS._uno(id_))


def borrar_usuario(id_):
    if id_ == usuario_actual()["id"]:
        raise ErrorApi("No puedes desactivar tu propia cuenta")
    return _borrar(id_)


@bp.get("/usuarios")
@requiere("usuarios")
def listar_usuarios():
    return USUARIOS.listar()


@bp.get("/usuarios/<int:id_>")
@requiere("usuarios")
def ver_usuario(id_):
    return jsonify(USUARIOS._uno(id_))


bp.add_url_rule("/usuarios", "usuarios_c", requiere("usuarios", "w")(crear_usuario), methods=["POST"])
bp.add_url_rule("/usuarios/<int:id_>", "usuarios_e", requiere("usuarios", "w")(editar_usuario),
                methods=["PUT"])
bp.add_url_rule("/usuarios/<int:id_>", "usuarios_b", requiere("usuarios", "w")(borrar_usuario),
                methods=["DELETE"])


@bp.get("/ajustes")
@requiere("dashboard")
def ver_ajustes():
    return jsonify({f["clave"]: f["valor"] for f in db().connection.execute(
        "SELECT clave, valor FROM configuracion WHERE clave IN "
        "('negocio_nombre','negocio_direccion','negocio_telefono','negocio_nit','moneda',"
        "'tasa_impuesto','stock_critico_aviso','ticket_pie')")})


@bp.put("/ajustes")
@requiere("ajustes", "w")
def guardar_ajustes():
    d = request.get_json(silent=True) or {}
    permitidas = ("negocio_nombre", "negocio_direccion", "negocio_telefono", "negocio_nit",
                  "tasa_impuesto", "stock_critico_aviso", "ticket_pie")
    try:
        if not 0 <= float(d.get("tasa_impuesto", 0) or 0) <= 1:
            raise ValueError
    except ValueError as exc:
        raise ErrorApi("La tasa de impuesto debe estar entre 0 y 1 (por ejemplo 0.13)") from exc
    for k in permitidas:
        if k in d:
            db().connection.execute(
                "INSERT INTO configuracion (clave, valor) VALUES (?,?) "
                "ON CONFLICT(clave) DO UPDATE SET valor=excluded.valor", (k, str(d[k])))
    db().connection.commit()
    registrar_actividad(usuario_actual(), "editar", "ajustes", "Datos del negocio")
    return ver_ajustes()


@bp.get("/actividad")
@requiere("ajustes")
def actividad():
    return listar_sql("SELECT id, usuario, accion, entidad, detalle, fecha, accion estado FROM actividad",
                      ["t.usuario", "t.detalle", "t.entidad"], {"fecha": "t.fecha"}, fechas=("fecha",),
                      resumen="COUNT(*) n, COALESCE(SUM(t.accion='venta'),0) ventas, COALESCE(SUM(t.accion='anular'),0) anulaciones, COUNT(DISTINCT t.usuario) personas")
