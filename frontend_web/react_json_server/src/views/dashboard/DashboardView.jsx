// src/views/dashboard/DashboardView.jsx
// VISTA: contenedor del dashboard con sus rutas hijas (/dashboard, /dashboard/usuarios, /dashboard/inventario...)
import { Navigate, Route, Routes } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import useDashboard from '../../hooks/useDashboard'
import AuthController from '../../controllers/AuthController'
import { ROUTES } from '../../config/routes'
import { USER_ROLES } from '../../config/constants'
import AlertMessage from '../common/AlertMessage'
import LoadingSpinner from '../common/LoadingSpinner'
import DashboardHeader from './DashboardHeader'
import DashboardStats from './DashboardStats'
import UltimasVentas from './UltimasVentas'
import PorAgotarse from './PorAgotarse'
import UsersView from './UsersView'
import UserForm from './UserForm'
import UserDetails from './UserDetails'
import ProductsView from '../inventario/ProductsView'
import EditarProducto, { NuevoProducto } from '../inventario/ProductForm'
import ProductDetails from '../inventario/ProductDetails'
import StockAlertsView from '../inventario/StockAlertsView'
import PosView from '../ventas/PosView'
import SalesView from '../ventas/SalesView'
import SaleDetails from '../ventas/SaleDetails'
import CashCloseView from '../ventas/CashCloseView'
import DeliveriesView from '../domicilios/DeliveriesView'
import NewDeliveryView from '../domicilios/NewDeliveryView'
import DeliveryDetails from '../domicilios/DeliveryDetails'
import MyDeliveriesView from '../domicilios/MyDeliveriesView'
import ChatbotView from '../domicilios/ChatbotView'
import ReportsView from '../reportes/ReportsView'
import SalesChartReport from '../reportes/SalesChartReport'
import SalesPrintReport from '../reportes/SalesPrintReport'
import InventoryReport from '../reportes/InventoryReport'
import RotationReport from '../reportes/RotationReport'
import DeliveriesReport from '../reportes/DeliveriesReport'
import UsersChartReport from '../reportes/UsersChartReport'
import UsersPrintReport from '../reportes/UsersPrintReport'
import { PERMISOS_REPORTES } from '../../controllers/ReportController'
import AuditLogView from '../auditoria/AuditLogView'
import ProfileView from '../perfil/ProfileView'

const INVENTARIO = [USER_ROLES.ADMIN, USER_ROLES.CAJERO] // rol_permiso: inventario.ver
const VENTAS = [USER_ROLES.ADMIN, USER_ROLES.CAJERO] // rol_permiso: ventas.ver y ventas.registrar
const DOMICILIOS = [USER_ROLES.ADMIN, USER_ROLES.DOMICILIARIO] // rol_permiso: domicilios.ver

// Tablero (Figma): saludo, fila de indicadores y, debajo, dos tarjetas lado a lado.
// Cada parte aparece solo si el rol la puede ver (el controlador manda null en lo que no le toca).
const Tablero = () => {
  const { currentUser } = useAuth()
  const { tablero, loading, error } = useDashboard()
  return (
    <div className="grid gap-6">
      <DashboardHeader user={currentUser} />
      <AlertMessage type="error" message={error} />
      {!loading && tablero?.sinModulos && (
        <AlertMessage type="info" message={`Tu rol (${tablero.rol}) todavía no tiene módulos en Control Store. Pídele al administrador que te asigne el rol de cajero o domiciliario.`} />
      )}
      {loading ? <LoadingSpinner /> : tablero && !tablero.sinModulos && (
        <>
          <DashboardStats tablero={tablero} />
          {/* En pantalla grande, las dos tarjetas en columnas iguales; en el celular, una debajo de la otra */}
          <div className="grid gap-4 lg:grid-cols-2">
            {tablero.ventas && <UltimasVentas ventas={tablero.ventas.ultimas} />}
            {tablero.porAgotarse && <PorAgotarse productos={tablero.porAgotarse} />}
          </div>
        </>
      )}
    </div>
  )
}

// Guard por rol: quien no tenga el rol vuelve al inicio. Es una protección de la interfaz:
// json-server-auth (660) solo exige sesión, no revisa el rol; eso lo haría un backend real (Express).
const SoloRoles = ({ roles, children }) => {
  if (!AuthController.hasAnyRole(roles)) return <Navigate to={ROUTES.DASHBOARD} replace />
  return children
}

const SoloAdmin = ({ children }) => <SoloRoles roles={[USER_ROLES.ADMIN]}>{children}</SoloRoles>
const ConInventario = ({ children }) => <SoloRoles roles={INVENTARIO}>{children}</SoloRoles>
const ConVentas = ({ children }) => <SoloRoles roles={VENTAS}>{children}</SoloRoles>

const DashboardView = () => {
  return (
    <div className="mx-auto max-w-6xl p-6 print:max-w-none print:p-0">
      <Routes>
        <Route index element={<Tablero />} />
        <Route path="usuarios" element={<SoloAdmin><UsersView /></SoloAdmin>} />
        <Route path="usuarios/nuevo" element={<SoloAdmin><UserForm /></SoloAdmin>} />
        <Route path="usuarios/:id" element={<SoloAdmin><UserDetails /></SoloAdmin>} />
        <Route path="usuarios/:id/editar" element={<SoloAdmin><UserForm /></SoloAdmin>} />
        {/* Inventario: ver y registrar (admin y cajero); editar solo admin. "alertas" y "nuevo" van antes de ":codigo" */}
        <Route path="inventario" element={<ConInventario><ProductsView /></ConInventario>} />
        <Route path="inventario/alertas" element={<ConInventario><StockAlertsView /></ConInventario>} />
        <Route path="inventario/nuevo" element={<ConInventario><NuevoProducto /></ConInventario>} />
        <Route path="inventario/:codigo" element={<ConInventario><ProductDetails /></ConInventario>} />
        <Route path="inventario/:codigo/editar" element={<SoloAdmin><EditarProducto /></SoloAdmin>} />
        {/* Ventas y caja: vender y consultar (admin y cajero); cerrar caja solo admin (RF18) */}
        <Route path="vender" element={<ConVentas><PosView /></ConVentas>} />
        <Route path="ventas" element={<ConVentas><SalesView /></ConVentas>} />
        <Route path="ventas/:id" element={<ConVentas><SaleDetails /></ConVentas>} />
        <Route path="caja" element={<SoloAdmin><CashCloseView /></SoloAdmin>} />
        {/* Domicilios: panel, registrar y chatbot (admin); detalle (admin y su domiciliario); mis pedidos (domiciliario).
            "nuevo" y "chatbot" van antes de ":id" */}
        <Route path="domicilios" element={<SoloAdmin><DeliveriesView /></SoloAdmin>} />
        <Route path="domicilios/nuevo" element={<SoloAdmin><NewDeliveryView /></SoloAdmin>} />
        <Route path="domicilios/chatbot" element={<SoloAdmin><ChatbotView /></SoloAdmin>} />
        <Route path="domicilios/:id" element={<SoloRoles roles={DOMICILIOS}><DeliveryDetails /></SoloRoles>} />
        <Route path="mis-pedidos" element={<SoloRoles roles={[USER_ROLES.DOMICILIARIO]}><MyDeliveriesView /></SoloRoles>} />
        {/* Reportes: ventas e inventario (admin y cajero); domicilios y usuarios (solo admin) */}
        <Route path="reportes" element={<ConVentas><ReportsView /></ConVentas>} />
        <Route path="reportes/ventas" element={<SoloRoles roles={PERMISOS_REPORTES.ventas}><SalesChartReport /></SoloRoles>} />
        <Route path="reportes/ventas/impreso" element={<SoloRoles roles={PERMISOS_REPORTES.ventas}><SalesPrintReport /></SoloRoles>} />
        <Route path="reportes/inventario" element={<SoloRoles roles={PERMISOS_REPORTES.inventario}><InventoryReport /></SoloRoles>} />
        <Route path="reportes/rotacion" element={<SoloRoles roles={PERMISOS_REPORTES.inventario}><RotationReport /></SoloRoles>} />
        <Route path="reportes/domicilios" element={<SoloRoles roles={PERMISOS_REPORTES.domicilios}><DeliveriesReport /></SoloRoles>} />
        <Route path="reportes/usuarios" element={<SoloRoles roles={PERMISOS_REPORTES.usuarios}><UsersChartReport /></SoloRoles>} />
        <Route path="reportes/usuarios/impreso" element={<SoloRoles roles={PERMISOS_REPORTES.usuarios}><UsersPrintReport /></SoloRoles>} />
        {/* Seguridad: el log solo lo ve el administrador (RNF04); el perfil, cualquiera con sesión */}
        <Route path="auditoria" element={<SoloAdmin><AuditLogView /></SoloAdmin>} />
        <Route path="perfil" element={<ProfileView />} />
        <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
      </Routes>
    </div>
  )
}

export default DashboardView
