"""Arranque: python -m api  (puerto 50425 por defecto, configurable con NEGOCIOSMART_PUERTO)."""

import os

from api.app import create_app

if __name__ == "__main__":
    puerto = int(os.environ.get("NEGOCIOSMART_PUERTO", "50425"))
    create_app().run(host="127.0.0.1", port=puerto, debug=False)
