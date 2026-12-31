<div align="center">
  <img src="docs/assets/logo.svg" width="96" alt="Logo de NegocioSmart" />
  <h1>NegocioSmart</h1>
  <p><b>Punto de venta e inventario de escritorio, offline y sin suscripción, para pequeños negocios.</b></p>
  <img src="https://img.shields.io/badge/estado-MVP-orange?style=for-the-badge" alt="Estado: MVP" />
  <img src="https://img.shields.io/badge/python-3.8%2B-blue?style=for-the-badge&logo=python&logoColor=white" alt="Python 3.8+" />
  <img src="https://img.shields.io/badge/customtkinter-%E2%89%A55.2-green?style=for-the-badge" alt="CustomTkinter 5.2+" />
  <img src="https://img.shields.io/badge/sqlite-3-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/tests-37%20pasan-brightgreen?style=for-the-badge" alt="37 tests pasan" />
  <img src="https://github.com/Luiss2080/NegocioSmart/actions/workflows/test.yml/badge.svg" alt="CI" />
  <img src="https://img.shields.io/badge/licencia-MIT%20%2B%20t%C3%A9rminos-red?style=for-the-badge" alt="Licencia MIT con términos adicionales" />
  <p>
    <a href="#-inicio-rápido">Inicio rápido</a> ·
    <a href="#-características">Características</a> ·
    <a href="#️-arquitectura">Arquitectura</a> ·
    <a href="#-pruebas">Pruebas</a> ·
    <a href="#-lo-que-todavía-no-existe">Limitaciones</a> ·
    <a href="#-contribuir">Contribuir</a>
  </p>
</div>

NegocioSmart es una aplicación de escritorio (Python + CustomTkinter + SQLite) para cobrar, controlar
stock y ver reportes básicos en una sola computadora, sin internet. Es un **MVP de un solo usuario**:
la venta atómica y la matemática de dinero están cubiertas por tests, pero no hay login activo,
facturación real ni exportación a PDF/Excel.

## 🌐 Panel web y página de venta (nuevo)

Además de la app de escritorio, NegocioSmart incluye una **API Flask** (`api/`) que reutiliza `database/` y
`services/`, y un **panel web** con la **página pública de venta** (`web/`, Vite + React + Tailwind).
Funciona sin internet: todo corre en tu computadora. Marca visual: ticket térmico (marino, naranja ticket, menta y amarillo etiqueta).

- **Panel:** caja registradora, historial de ventas con anulación, arqueo por billetes bolivianos, inventario, categorías,
  compras, clientes, proveedores, reportes de ganancia, usuarios con roles (Dueño, Cajero, Almacenero), ajustes y actividad.
- **Web pública:** hero, simulador de caja, calculadora de ganancia, planes en Bs, preguntas, mascota con chat y WhatsApp.
- Facturación y pagos (QR, tarjeta) son **simulados**; los datos de ejemplo son ficticios de Santa Cruz de la Sierra.

```bash
pip install -r requirements.txt
cp .env.example .env                    # define NEGOCIOSMART_DEV_* con usuario:clave (solo desarrollo)
python -m database.datos_ejemplo        # base de ejemplo en data/web.db
python -m api                           # API y panel en http://127.0.0.1:50425 (sirve web/dist)
cd web && npm install && npm run build  # o: npm run dev (puerto 50426, con proxy a la API)
```

Pruebas: `pytest` (núcleo y API) y `cd web && npm run lint && npm test`.
La app de escritorio sigue funcionando; para que ambas usen la misma base, apunta `NEGOCIOSMART_DB` a `data/erp.db`.

## 🎬 Vista rápida

Capturas reales de la aplicación en ejecución, tomadas en una pantalla virtual de Linux (Xvfb). El marco de la ventana y las fuentes pueden variar en Windows o macOS. Los datos son los de ejemplo que trae la app.

<table>
  <tr>
    <td align="center" valign="top" width="100%"><a href="docs/screenshots/dashboard.png"><img src="docs/screenshots/dashboard.png" width="100%" alt="Dashboard con ventas de hoy, productos, clientes e items vendidos, y el menú lateral" /></a><br /><sub>Dashboard con el resumen del día</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" valign="top" width="50%"><a href="docs/screenshots/catalogo.png"><img src="docs/screenshots/catalogo.png" width="100%" alt="Catálogo con cinco productos, precio, stock, estado y acciones" /></a><br /><sub>Catálogo: precio, stock y estado de cada producto</sub></td>
    <td align="center" valign="top" width="50%"><a href="docs/screenshots/punto-de-venta.png"><img src="docs/screenshots/punto-de-venta.png" width="100%" alt="Punto de venta con tres productos en el carrito y un total de 186.97" /></a><br /><sub>Caja/POS: carrito con el total calculado</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="50%"><a href="docs/screenshots/reportes.png"><img src="docs/screenshots/reportes.png" width="100%" alt="Centro de reportes con seis informes y botones Generar" /></a><br /><sub>Estadísticas: los seis reportes disponibles</sub></td>
    <td align="center" valign="top" width="50%"><a href="docs/screenshots/configuracion.png"><img src="docs/screenshots/configuracion.png" width="100%" alt="Configuración con nombre, tipo de negocio, moneda e interruptores" /></a><br /><sub>Configuración del negocio y del sistema</sub></td>
  </tr>
</table>

Flujo principal, tal como lo implementa `main.py` (imágenes en [Capturas](#-vista-rápida)):

```text
python main.py
 |
 |- 1ª vez: crea data/erp.db, siembra un catálogo de ejemplo
 |- Menú lateral: Dashboard | Catálogo | Caja/POS | Clientes | Estadísticas | Compras | Stock | Business Intel | Configuración | Ayuda | Salir
 `- Caja/POS: buscar producto -> carrito -> "Procesar Venta"
      -> una transacción SQLite descuenta stock y registra ventas + detalle_ventas
         (si una línea no tiene stock, no se aplica nada)
```

## ✨ Características

| Característica | Detalle |
|---|---|
| Punto de venta | Carrito con búsqueda de productos y totales. `services/ventas_service.py::procesar_venta_atomica` descuenta stock y registra venta y detalle en **una sola transacción**; el `UPDATE ... WHERE stock_actual >= cantidad` impide sobreventa. |
| Dinero exacto | Totales, descuentos e impuestos con `decimal.Decimal`, redondeo a centavos; los descuentos nunca superan el importe descontado. |
| Inventario | Alta/edición de productos y categorías, ajuste de stock (entrada, salida, cantidad exacta), validación de cantidades y precios, alertas de stock bajo. |
| Clientes y proveedores | Alta de clientes con historial de compras; módulo de proveedores en `modules/proveedores.py`. |
| Reportes | Resumen del día, historial y estadísticas; respaldo JSON/CSV en `data/backups/` (`utils/backup_manager.py`). |
| Configuración | Negocio, moneda, impuesto, umbral de stock bajo, etc. en `config.ini`. |
| Contraseñas | `usuarios.password_hash` con PBKDF2-HMAC-SHA256 y sal aleatoria (`utils/seguridad.py`). |
| Consultas SQL | `database/consultas.py` usa parámetros ligados (`?`). |

## 🏗️ Arquitectura

```mermaid
flowchart TD
    main["main.py<br/>NegocioSmartApp (POS)"] --> ui["ui/*<br/>dashboard, productos, clientes,<br/>reportes, configuración, usuarios"]
    main --> svc["services/ventas_service.py<br/>procesar_venta_atomica"]
    svc --> db["database/db_manager.py<br/>DatabaseManager"]
    ui --> db
    db --> sqlite[("SQLite data/erp.db<br/>categorias, productos, clientes,<br/>ventas, detalle_ventas, usuarios,<br/>configuracion, logs")]
    main --> util["utils/<br/>config_manager, backup_manager,<br/>seguridad, validadores, logger"]
    util --> cfg["config.ini"]
    util --> bk["data/backups/ JSON y CSV"]
```

## 🚀 Inicio rápido

| Requisito | Detalle |
|---|---|
| Python | 3.8 o superior (CI: 3.8 a 3.12 en Linux, Windows y macOS) |
| Base de datos | SQLite, incluida en la librería estándar |
| Dependencias | `requirements.txt` (customtkinter, matplotlib, pandas, Pillow, etc.) |

```bash
git clone https://github.com/Luiss2080/NegocioSmart.git
cd NegocioSmart
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python verificar_entorno.py    # opcional: comprueba que el entorno esté completo
python main.py
```

> La aplicación gráfica se abrió y se recorrió en Linux con Python 3.12 y CustomTkinter 5.2.2 y 6.0.0.
> Los tests se ejecutaron en una revisión anterior.

<details>
<summary>Estructura de carpetas</summary>

```text
main.py                 Aplicación principal (POS y ventanas)
ui/                     dashboard, productos, ventas, clientes, reportes, configuración, usuarios
modules/                inventario, proveedores, reportes (avanzado, con datos demo)
services/               ventas_service (venta atómica)
database/               db_manager, consultas, migraciones, modelos, seeders
utils/                  config_manager, backup_manager, seguridad, validadores, logger, constantes
tests/                  test_money_math, test_ventas_service, test_consultas_sql, test_seguridad, test_validadores
config.ini              Configuración del negocio (moneda MXN, impuesto 0.16 por defecto)
docs/, INSTALACION.md, CONTRIBUTING.md, SECURITY.md, CHANGELOG.md
```

</details>

<details>
<summary>Configuración (config.ini)</summary>

Secciones presentes: `DATABASE`, `APPLICATION`, `BUSINESS`, `INVOICE`, `REPORTS`, `SECURITY`,
`INVENTORY`, `POS`, `LOGGING`, `UI`, `NOTIFICATIONS`, `BACKUP`, `DEVELOPMENT`. Los valores por
defecto son de ejemplo (`Mi Negocio`, `MXN`, `tax_rate = 0.16`); no todas las claves tienen efecto
en el código. No pongas credenciales reales en `config.ini` (la sección `NOTIFICATIONS` trae campos
de correo vacíos).

</details>

## 🧪 Pruebas

```bash
pip install -r requirements.txt -r requirements-dev.txt
pytest -v
```

**37 tests** (verificado: 37 passed) sobre las zonas de mayor riesgo: matemática de dinero
(descuentos del 100 %, mayores al importe, cantidades negativas o cero), venta atómica (sobreventa,
carritos mixtos con una línea sin stock, ventas seguidas), consultas SQL parametrizadas, hashing de
contraseñas y validadores. Los tests de base de datos usan un SQLite real temporal. La CI
(`.github/workflows/test.yml`) corre la suite en Linux, Windows y macOS con Python 3.9 a 3.12 (matplotlib>=3.9 exige 3.9+), más
flake8 y comprobaciones de seguridad (bandit y pip-audit; `safety check` se retiró porque exige login
desde safety 3.x, y bandit y la salida JSON de pip-audit no bloquean).

## 🔒 Seguridad

- Consultas parametrizadas y contraseñas con PBKDF2-HMAC-SHA256 y sal.
- `enable_login = false` por defecto: **la interfaz no pide credenciales** aunque exista la tabla
  `usuarios`.
- `data/erp.db` no está cifrada; en un equipo compartido protégela a nivel de sistema operativo.
- Política de reporte de vulnerabilidades en [`SECURITY.md`](SECURITY.md).

## 🚧 Lo que todavía no existe

- **El botón "Procesar Venta" no se ve en Caja/POS**: existe en `main.py`, pero queda recortado por debajo
  de "Limpiar" incluso al agrandar la ventana (comprobado en Linux con CustomTkinter 5.2.2 y 6.0.0), así que
  desde esa pantalla no se pudo cerrar una venta. `procesar_venta_atomica` sí está cubierta por los tests.
- El botón **"+ Nuevo Producto" del Catálogo** solo muestra un aviso de "en desarrollo"; el formulario de alta
  está, según el código, en las acciones rápidas del Dashboard.
- **Cifras de demostración fijas en el código**: las ventas iniciales del Dashboard, las órdenes de Compras y
  los indicadores de Business Intel no salen de la base de datos.
- Pantalla de login y control de acceso por rol en la interfaz.
- Exportación real a PDF y Excel: `reportlab` y `openpyxl` están declaradas, pero sin uso. El módulo
  `modules/reportes.py` trabaja con datos de demostración y su PDF está simulado; sí funciona el
  respaldo JSON/CSV.
- Gráficos activos: `matplotlib` se importa en el módulo de reportes avanzado, pero no dibuja
  gráficos reales.
- Multiusuario o multi-equipo: es una sola app sobre un archivo SQLite local.
- Facturación fiscal, impresión de tickets y lector de códigos de barras: hay claves en
  `config.ini` (`INVOICE`, `POS`), sin funcionalidad completa que las respalde.
- `main.py` es un archivo monolítico de casi 4000 líneas; la lógica separada en `services/`,
  `database/` y `utils/` es la parte con tests.

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Para errores o ideas, abre un [issue](../../issues/new). Para cambios de código, haz un fork, crea una rama y envía un pull request explicando qué cambia y cómo lo probaste.

## 📄 Licencia

MIT con términos adicionales para uso comercial (atribución sugerida, sin garantía sobre cálculos,
redistribución con la licencia). Por eso GitHub puede mostrarla como "Other". Texto completo en
[`LICENSE`](LICENSE).

<div align="center"><sub>Hecho por Luiss2080 · Python + CustomTkinter + SQLite</sub></div>
