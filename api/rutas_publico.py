"""Rutas públicas: contacto de la web de venta y respuestas de la mascota."""

import re

from flask import Blueprint, jsonify, request

from api.nucleo import ErrorApi, db

bp = Blueprint("publico", __name__)

RESPUESTAS = [
    (r"precio|cuesta|plan|licencia|pagar", "El plan Barrio cuesta Bs 149 al mes y el plan Esquina Bs 249. "
     "Son precios de ejemplo; escríbenos por WhatsApp para una cotización real."),
    (r"offline|internet|sin conexi", "NegocioSmart funciona sin internet: la base vive en tu computadora "
     "y se respalda sola."),
    (r"qr|tarjeta|pago", "Cobras en efectivo, QR o tarjeta. Los pagos en esta demo son simulados."),
    (r"factura|sin|impuesto", "La facturación es simulada en esta versión; el sistema guarda tasa de "
     "impuesto configurable."),
    (r"inventario|stock", "Cada venta descuenta stock y te avisa cuando un producto llega al mínimo."),
    (r"caja|arqueo|cierre", "El cierre de caja cuenta tus billetes de Bs 200 a monedas de 50 centavos "
     "y te dice si sobra o falta."),
    (r"fiado|fiar|deb|libreta", "La libreta de fiado anota cargos y abonos de cada vecino y arma el "
     "recordatorio por WhatsApp."),
    (r"pedido|pedir|reponer|proveedor", "El pedido sugerido calcula qué reponer según tus ventas y lo separa "
     "por proveedor."),
    (r"demo|probar|prueba", "Puedes pedir una demo gratis desde el formulario de la web."),
]


@bp.post("/publico/chat")
def chat():
    texto = str((request.get_json(silent=True) or {}).get("mensaje", "")).lower()[:300]
    for patron, resp in RESPUESTAS:
        if re.search(patron, texto):
            return jsonify({"respuesta": resp})
    return jsonify({"respuesta": "Puedo contarte de precios, caja, inventario o la demo. "
                    "También te atendemos por WhatsApp."})


@bp.post("/publico/demo")
def pedir_demo():
    d = request.get_json(silent=True) or {}
    nombre, tel = str(d.get("nombre", "")).strip(), str(d.get("telefono", "")).strip()
    if len(nombre) < 2 or not re.fullmatch(r"\+?[0-9 ]{7,15}", tel):
        raise ErrorApi("Escribe tu nombre y un teléfono válido")
    db().connection.execute(
        "INSERT INTO actividad (usuario, accion, entidad, detalle) VALUES (?,?,?,?)",
        ("web", "demo", "solicitud", f"{nombre} · {tel} · {str(d.get('tienda', ''))[:80]}"))
    db().connection.commit()
    return jsonify({"ok": True, "mensaje": "Recibimos tu pedido, te escribimos pronto"}), 201
