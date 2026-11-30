// src/controllers/SearchController.js
// CONTROLADOR: buscador general de la barra superior (Figma: "Buscar productos, ventas, usuarios…").
// No pide datos por su cuenta: usa los controladores de cada módulo, que ya revisan rol_permiso.
// Así un cajero nunca ve usuarios y un domiciliario solo encuentra sus propios pedidos.
import ProductController from './ProductController'
import SaleController from './SaleController'
import UserController from './UserController'
import DeliveryController from './DeliveryController'
import AuthController from './AuthController'
import { USER_ROLES } from '../config/constants'
import { ROUTES } from '../config/routes'
import { formatoPesos } from '../utils/helpers'

const { ADMIN, CAJERO, DOMICILIARIO } = USER_ROLES
const MAXIMO = 4 // resultados por grupo: el buscador es para saltar rápido, no para listar todo

// Sin tildes y en minúscula: "Café" se encuentra escribiendo "cafe"
const normalizar = (texto) => String(texto ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const contiene = (valores, texto) => valores.some((v) => normalizar(v).includes(texto))
// "#13" o "13" buscan el número exacto de venta o pedido
const numero = (texto) => (/^#?\d+$/.test(texto) ? Number(texto.replace('#', '')) : null)

class SearchController {
  static usaBuscador() {
    return AuthController.hasAnyRole([ADMIN, CAJERO, DOMICILIARIO])
  }

  // Trae una sola vez lo que este rol puede ver (se llama al abrir el buscador)
  static async cargar() {
    const puede = (roles) => AuthController.hasAnyRole(roles)
    const vacio = Promise.resolve({ success: true, data: [] })
    const [productos, ventas, usuarios, pedidos] = await Promise.all([
      puede([ADMIN, CAJERO]) ? ProductController.getProducts({ estado: 'todos' }) : vacio,
      puede([ADMIN, CAJERO]) ? SaleController.getSales() : vacio,
      puede([ADMIN]) ? UserController.getUsers() : vacio,
      puede([ADMIN, DOMICILIARIO]) ? DeliveryController.getDeliveries() : vacio
    ])
    // Si un módulo falla, el buscador sigue con los demás (ese grupo queda vacío)
    const datos = (r) => (r.success ? r.data : [])
    return { productos: datos(productos), ventas: datos(ventas), usuarios: datos(usuarios), pedidos: datos(pedidos) }
  }

  // Devuelve grupos { titulo, resultados: [{ id, texto, detalle, ruta }] }, sin grupos vacíos
  static buscar(texto, datos) {
    const q = normalizar(texto.trim())
    if (q.length < 2 || !datos) return []
    const n = numero(q)

    const grupos = [
      {
        titulo: 'Productos',
        resultados: datos.productos
          .filter((p) => contiene([p.nombre, p.codigo, p.categoria], q))
          .map((p) => ({ id: `p${p.codigo}`, texto: p.nombre, detalle: `${p.codigo} · ${p.stockActual} uds`, ruta: ROUTES.PRODUCT_DETAIL(p.codigo) }))
      },
      {
        titulo: 'Ventas',
        resultados: datos.ventas
          .filter((v) => (n !== null ? v.id === n : contiene([v.cliente ?? '', v.cajero], q)))
          .map((v) => ({ id: `v${v.id}`, texto: `Venta #${v.id}`, detalle: `${formatoPesos(v.total)} · ${v.cliente ?? 'Mostrador'}`, ruta: ROUTES.SALE_DETAIL(v.id) }))
      },
      {
        titulo: 'Usuarios',
        resultados: datos.usuarios
          .filter((u) => contiene([`${u.nombre} ${u.apellido ?? ''}`, u.documento, u.email], q))
          .map((u) => ({ id: `u${u.id}`, texto: `${u.nombre} ${u.apellido ?? ''}`.trim(), detalle: `${u.role} · ${u.email}`, ruta: ROUTES.USER_DETAIL(u.id) }))
      },
      {
        titulo: 'Domicilios',
        resultados: datos.pedidos
          .filter((p) => (n !== null ? p.id === n : contiene([p.cliente, p.direccionEntrega, p.barrio], q)))
          .map((p) => ({ id: `d${p.id}`, texto: `Pedido #${p.id}`, detalle: `${p.cliente} · ${p.barrio}`, ruta: ROUTES.DELIVERY_DETAIL(p.id) }))
      }
    ]

    return grupos
      .filter((g) => g.resultados.length > 0)
      .map((g) => ({ ...g, total: g.resultados.length, resultados: g.resultados.slice(0, MAXIMO) }))
  }
}

export default SearchController
