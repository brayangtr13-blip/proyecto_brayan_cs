// src/config/menu.js
// CONFIGURACIÓN del menú lateral (como el Figma: grupos PRINCIPAL, OPERACIÓN y ADMINISTRACIÓN).
// Cada opción dice a dónde lleva, qué icono usa y qué roles la ven (los permisos de rol_permiso).
// Sidebar solo recorre esta lista: para agregar una opción se cambia aquí, no en el componente.
import { LayoutDashboard, ShoppingCart, Receipt, Wallet, Package, Truck, Bike, ChartColumn, Users, ShieldCheck } from 'lucide-react'
import { ROUTES } from './routes'
import { USER_ROLES } from './constants'

const { ADMIN, CAJERO, DOMICILIARIO } = USER_ROLES

export const MENU = [
  {
    grupo: 'PRINCIPAL',
    opciones: [
      // roles: null = cualquier usuario con sesión (también los roles que aún no tienen módulos)
      { texto: 'Tablero', ruta: ROUTES.DASHBOARD, icono: LayoutDashboard, roles: null, exacta: true }
    ]
  },
  {
    grupo: 'OPERACIÓN',
    opciones: [
      { texto: 'Vender', ruta: ROUTES.POS, icono: ShoppingCart, roles: [ADMIN, CAJERO] },
      { texto: 'Ventas', ruta: ROUTES.SALES, icono: Receipt, roles: [ADMIN, CAJERO] },
      { texto: 'Caja', ruta: ROUTES.CASH_CLOSE, icono: Wallet, roles: [ADMIN] },
      { texto: 'Inventario', ruta: ROUTES.PRODUCTS, icono: Package, roles: [ADMIN, CAJERO] },
      { texto: 'Domicilios', ruta: ROUTES.DELIVERIES, icono: Truck, roles: [ADMIN] },
      { texto: 'Mis pedidos', ruta: ROUTES.MY_DELIVERIES, icono: Bike, roles: [DOMICILIARIO] }
    ]
  },
  {
    grupo: 'ADMINISTRACIÓN',
    opciones: [
      { texto: 'Reportes', ruta: ROUTES.REPORTS, icono: ChartColumn, roles: [ADMIN, CAJERO] },
      { texto: 'Usuarios', ruta: ROUTES.USERS, icono: Users, roles: [ADMIN] },
      { texto: 'Auditoría', ruta: ROUTES.AUDIT, icono: ShieldCheck, roles: [ADMIN] }
    ]
  }
]

// Pantallas que no están en el menú pero necesitan título en la barra superior
const OTROS_TITULOS = [{ ruta: ROUTES.PROFILE, texto: 'Mi perfil' }]

// Título de la pantalla actual para Topbar: la opción cuya ruta coincide con la dirección.
// Gana la ruta más larga: /dashboard/reportes/ventas → "Reportes" (y no "Tablero", que es /dashboard).
export const tituloDeRuta = (pathname) => {
  const candidatas = [...MENU.flatMap((g) => g.opciones), ...OTROS_TITULOS]
    .filter((o) => pathname === o.ruta || (!o.exacta && pathname.startsWith(`${o.ruta}/`)))
    .sort((a, b) => b.ruta.length - a.ruta.length)
  return candidatas[0]?.texto ?? 'Control Store'
}

// El menú que le toca a un rol: solo sus opciones, y sin grupos que queden vacíos
export const menuDelRol = (rol) =>
  MENU.map((g) => ({ ...g, opciones: g.opciones.filter((o) => !o.roles || o.roles.includes(rol)) }))
    .filter((g) => g.opciones.length > 0)
