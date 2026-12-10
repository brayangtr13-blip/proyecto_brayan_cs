// src/controllers/DashboardController.js
// CONTROLADOR: arma el Tablero del Figma (4 indicadores, últimas ventas y productos por agotarse).
// Cada rol ve solo lo que rol_permiso le deja: ventas (admin y cajero), inventario (admin y cajero)
// y domicilios (el admin ve todos; el domiciliario, solo los suyos).
import DashboardModel from '../models/DashboardModel'
import ProductController from './ProductController'
import AuthController from './AuthController'
import { fechaActual } from '../models/AuditModel'
import { USER_ROLES } from '../config/constants'

const { ADMIN, CAJERO, DOMICILIARIO } = USER_ROLES
const VE_VENTAS = [ADMIN, CAJERO] // ventas.ver
const VE_INVENTARIO = [ADMIN, CAJERO] // inventario.ver
const VE_DOMICILIOS = [ADMIN, DOMICILIARIO] // domicilios.ver

// Un pedido sigue "activo" mientras no se haya entregado ni cancelado
const ACTIVOS = ['pendiente', 'asignado', 'en_camino']

// "2026-11-29 10:42:00" → "2026-11-29" (para saber si una venta es de hoy)
const dia = (fecha) => String(fecha).slice(0, 10)
const nombreCompleto = (p) => `${p.nombre} ${p.apellido ?? ''}`.trim()

class DashboardController {
  static async getTablero() {
    const { currentUser } = AuthController.getAuthState()
    const rol = currentUser?.role

    // Roles de la tabla roles que todavía no tienen módulos (supervisor, bodeguero, contador, auxiliar):
    // no se les descargan datos; el Tablero les muestra un aviso en vez de quedar en blanco
    if (!Object.values(USER_ROLES).includes(rol)) return { success: true, data: { sinModulos: true, rol } }

    // Las alertas de stock se piden aparte (ya las calcula ProductController, como la vista vw_inventario_stock_bajo)
    const [result, alertas] = await Promise.all([
      DashboardModel.getData(),
      VE_INVENTARIO.includes(rol) ? ProductController.getAlerts() : { success: true, data: null }
    ])
    if (!result.success) return result
    if (!alertas.success) return alertas

    const { ventas, metodos, clientes, domicilios } = result.data
    const tablero = { ventas: null, domicilios: null, porAgotarse: alertas.data }

    if (VE_VENTAS.includes(rol)) {
      const hoy = dia(fechaActual())
      // Una venta anulada no suma: su dinero se devolvió
      const deHoy = ventas.filter((v) => dia(v.fecha) === hoy && v.estado === 'pagada')
      tablero.ventas = {
        vendidoHoy: deHoy.reduce((suma, v) => suma + v.total, 0),
        cantidadHoy: deHoy.length,
        // Las 5 más recientes, de cualquier día (llegan ordenadas desde el modelo)
        ultimas: ventas.slice(0, 5).map((v) => {
          const cliente = clientes.find((c) => c.id === v.id_cliente)
          return {
            id: v.id,
            cliente: cliente ? nombreCompleto(cliente) : 'Mostrador', // venta sin cliente = compra en la tienda
            total: v.total,
            metodo: metodos.find((m) => m.id === v.id_metodo_pago)?.nombre ?? '—',
            fecha: v.fecha,
            anulada: v.estado === 'anulada'
          }
        })
      }
    }

    if (VE_DOMICILIOS.includes(rol)) {
      // El domiciliario solo cuenta sus propios pedidos
      const suyos = rol === DOMICILIARIO ? domicilios.filter((d) => d.id_domiciliario === currentUser.id) : domicilios
      const activos = suyos.filter((d) => ACTIVOS.includes(d.estado))
      tablero.domicilios = {
        activos: activos.length,
        enCamino: activos.filter((d) => d.estado === 'en_camino').length
      }
    }

    return { success: true, data: tablero }
  }
}

export default DashboardController
