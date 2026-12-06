# Evidencias de control de versiones · Control Store

Criterio de la entrega: *"En el proyecto se evidencia el uso de sistemas de control de versiones que demuestre
capturas del repositorio, historial de commits y ramas."*

Repositorio: [brayangtr13-blip/proyecto_brayan_cs](https://github.com/brayangtr13-blip/proyecto_brayan_cs)
(público). Capturas tomadas el 29 de noviembre de 2026.

## Cómo trabajamos con Git (Git Flow)

- **`main`**: lo que se entrega. **`develop`**: donde se integra el trabajo terminado.
- **`feature/*`**: una rama por tarea, creada desde `develop` (por ejemplo `feature/frontend-domicilios`).
- Cada rama vuelve a `develop` con un **Pull Request**; al fusionarlo, la rama se borra.
- Mensajes de commit con el formato `tipo(ámbito): qué cambia` (`feat`, `fix`, `refactor`, `style`, `docs`, `chore`).
- `brayan02` y `david01` son las ramas personales de los integrantes.

## Capturas

| # | Archivo | Qué muestra |
|---|---|---|
| 1 | `01_repositorio_rama_develop.png` | El repositorio en la rama `develop`: carpetas del proyecto, 4 ramas y 255 commits |
| 2 | `02_ramas_del_repositorio.png` | Las ramas: `main` (por defecto), `develop`, `david01` y `brayan02`, con cuántos commits van adelante o atrás |
| 3 | `03_historial_de_commits.png` | Historial de commits de `develop`, con autor, fecha y hash de cada uno |
| 4 | `04_pull_requests_cerrados.png` | Los 73 Pull Requests cerrados del proyecto |
| 5 | `05_grafo_de_ramas_git_log.png` | `git log --graph`: cada rama `feature/*` sale de `develop` y vuelve con su PR (#60 a #73) |
| 6–20 | `06_pr_59.png` … `20_pr_73.png` | Cada PR del frontend fusionado en `develop`, con sus commits y la rama borrada al terminar |

## Pull Requests del frontend (PR #59 a #73)

| PR | Rama | Qué agrega |
|---|---|---|
| #59 | `feature/frontend-jsonserver` | Sesión con JSON Server y JWT en localStorage + módulo de Inventario |
| #60 | `feature/frontend-ventas` | Ventas y caja |
| #61 | `feature/frontend-domicilios` | Domicilios |
| #62 | `feature/frontend-reportes` | Reportes |
| #63 | `feature/frontend-auditoria-perfil` | Log de auditoría, cambiar y recuperar contraseña |
| #64 | `feature/frontend-auth-context` | Sesión compartida con AuthContext (II.9) |
| #65 | `feature/frontend-hooks-memo-ref` | useMemo y useRef (II.10) |
| #66 | `feature/frontend-componentes-props` | Componentes con props por defecto (II.3) |
| #67 | `feature/frontend-protected-route` | ProtectedRoute y PublicRoute en su archivo (III.8) |
| #68 | `feature/frontend-http-timeout-401` | Timeout, cierre de sesión ante 401 y traducción (III.3) |
| #69 | `feature/estructura-como-profe` | Estructura de carpetas como el proyecto modelo del instructor |
| #70 | `chore/ignorar-cache-vite` | Ignorar el caché de Vite |
| #71 | `feature/frontend-layout-sidebar` | Barra lateral y barra superior como el Figma |
| #72 | `feature/frontend-login-figma` | Login de dos paneles como el Figma |
| #73 | `feature/frontend-detalles-figma` | Colores y fuente de números del Figma |

## Actualización del 6 de diciembre de 2026 (PR #74 a #81)

| # | Archivo | Qué muestra |
|---|---|---|
| 21–28 | `21_pr_74.png` … `28_pr_81.png` | Cada PR fusionado en `develop`, con su descripción, archivos y pruebas |
| 29 | `29_grafo_pr_74_a_81.png` | `git log --graph` desde el PR #74: cada rama sale de `develop` y vuelve con su PR |

| PR | Rama | Qué agrega |
|---|---|---|
| #74 | `docs/evidencias-control-versiones` | Esta carpeta de evidencias |
| #75 | `feature/frontend-tablero-figma` | Tablero como el Figma: indicadores, últimas ventas y productos por agotarse |
| #76 | `feature/frontend-inventario-existencias` | Existencias, campana de avisos y buscador general |
| #77 | `feature/frontend-tope-base-caja` | Tope de $ 5.000.000 para la base al abrir caja |
| #78 | `fix/revision-antigravity-rapidos` | Arreglos de una revisión externa del código (tanda 1) |
| #79 | `fix/revision-antigravity-tanda2` | Roles sin módulos, auditoría de usuarios e inventario y borrado seguro |
| #80 | `feature/frontend-credito-tienda` | Crédito tienda: venta pendiente con cliente y registrar pago |
| #81 | `docs/enlace-figma-v2` | Enlace al prototipo de Figma vigente |
