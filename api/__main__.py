"""Arranque: python -m api  (puerto 50425 por defecto, configurable con NEGOCIOSMART_PUERTO)."""

import os

from api.app import RAIZ, create_app


def cargar_env(ruta=os.path.join(RAIZ, ".env")):
    """Lee .env sin dependencias externas; no pisa variables ya definidas."""
    if not os.path.isfile(ruta):
        return
    with open(ruta, encoding="utf-8") as f:
        for linea in f:
            linea = linea.strip()
            if linea and not linea.startswith("#") and "=" in linea:
                clave, valor = linea.split("=", 1)
                os.environ.setdefault(clave.strip(), valor.strip())


if __name__ == "__main__":
    cargar_env()
    puerto = int(os.environ.get("NEGOCIOSMART_PUERTO", "50425"))
    create_app().run(host="127.0.0.1", port=puerto, debug=False)
