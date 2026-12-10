# 05 · Frontend web — Control Store

Frontend en **React 19 + Vite** con arquitectura **MVC** (config → services → models → controllers →
hooks → views), estilos con Tailwind y una **API falsa** con **JSON Server + json-server-auth**
(JWT guardado en `localStorage`, contraseñas con bcrypt, permisos en `routes.json`).

> El código **no se copia aquí** para no tener dos versiones que se desactualicen.
> Está en su lugar:
> - Frontend: [`frontend_web/react_json_server/`](../../../frontend_web/react_json_server/) (ver su README)
> - API falsa: [`backend/jsonserver/`](../../../backend/jsonserver/)
>
> En `api_falsa/` hay una **copia** de `db.json`, `routes.json` y `package.json` como evidencia de los datos
> y permisos con que se entrega. Prototipo en Figma: ver
> [`_docs_/trim02/02_wireframes_mockpus/enlace_prototipo_figma.txt`](../../trim02/02_wireframes_mockpus/enlace_prototipo_figma.txt).

## Cómo se ejecuta
```bash
# Terminal 1 · API falsa (puerto 3001)
cd backend/jsonserver
npm install
npm start

# Terminal 2 · Frontend (puerto 5173)
cd frontend_web/react_json_server
npm install
npm run dev
```
Cuentas de prueba (contraseña `ayuelal2026`): `admin@controlstore.com` (administrador),
`sandra.ortiz@controlstore.com` (cajera), `luis.p@controlstore.com` (domiciliario).

## Módulos
| Módulo | Qué hace | Captura |
|---|---|---|
| Acceso | Login con JWT, registro, recuperar contraseña, sesión que vence | `01_login.png` |
| Tablero | Indicadores por rol, últimas ventas y productos por agotarse | `02_tablero_admin.png` |
| Usuarios | CRUD con roles, activar/inactivar, no se borra a quien tiene historial | `03_usuarios.png` |
| Inventario | Productos, kárdex con saldos, entradas y ajustes, alertas de stock | `04`, `05`, `06` |
| Ventas y caja | Punto de venta, crédito tienda, anulación con motivo, cierre de caja | `07`, `08`, `09`, `15` |
| Domicilios | Pedidos con estados (patrón State), asignación, chatbot simulado | `10`, `11`, `16` |
| Reportes | 7 reportes con gráficos, impresión y exportación a CSV | `12_reportes.png` |
| Auditoría | Log de acciones (RNF04) con filtros e impresión | `13_auditoria.png` |
| Perfil | Datos del usuario y cambio de contraseña | `14_perfil.png` |

## Capturas
![Login](capturas/01_login.png)
![Tablero del administrador](capturas/02_tablero_admin.png)
![Usuarios](capturas/03_usuarios.png)
![Inventario](capturas/04_inventario.png)
![Ficha de producto con kárdex](capturas/05_ficha_producto_kardex.png)
![Alertas de stock](capturas/06_alertas_stock.png)
![Ventas](capturas/07_ventas.png)
![Detalle de una venta anulada](capturas/08_detalle_venta_anulada.png)
![Cierre de caja](capturas/09_cierre_caja.png)
![Domicilios](capturas/10_domicilios.png)
![Detalle de un domicilio](capturas/11_detalle_domicilio.png)
![Reportes](capturas/12_reportes.png)
![Auditoría](capturas/13_auditoria.png)
![Perfil](capturas/14_perfil.png)
![Punto de venta a crédito](capturas/15_punto_de_venta_credito.png)
![Domiciliario: mis pedidos](capturas/16_domiciliario_mis_pedidos.png)
