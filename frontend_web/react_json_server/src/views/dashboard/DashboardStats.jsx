// src/views/dashboard/DashboardStats.jsx
// VISTA: fila de indicadores del Tablero, como el Figma (icono en un cuadro de color, dato y una línea de apoyo).
// Solo dibuja lo que recibe: si el rol no ve ventas o domicilios, esas tarjetas no aparecen.
import { Link } from 'react-router-dom'
import { TrendingUp, ShoppingCart, Bike, TriangleAlert } from 'lucide-react'
import { ROUTES } from '../../config/routes'
import { formatoPesos } from '../../utils/helpers'

// Props: el icono es un componente; se guarda en una variable con mayúscula (Icono) para dibujarlo como <Icono />
const Indicador = ({ icono, titulo, valor, apoyo, color, ruta }) => {
  const Icono = icono
  return (
  <Link to={ruta} className="flex items-start gap-3.5 rounded-2xl border border-borde bg-card p-5 shadow-sm transition hover:shadow-md">
    {/* Cuadro del icono: el mismo color del dato, con 10 % de opacidad de fondo */}
    <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${color.fondo}`}>
      <Icono size={20} className={color.texto} aria-hidden="true" />
    </span>
    <span className="min-w-0">
      <span className="block text-xs text-t2">{titulo}</span>
      <span className="mt-1 block font-mono text-2xl font-bold leading-none text-t1">{valor}</span>
      <span className={`mt-1.5 block text-xs ${color.texto}`}>{apoyo}</span>
    </span>
  </Link>
  )
}

// Colores del Figma: azul (vendido), verde (ventas), ámbar (domicilios) y rojo (por agotarse)
const AZUL = { fondo: 'bg-pri/10', texto: 'text-pri' }
const VERDE = { fondo: 'bg-ok/10', texto: 'text-ok' }
const AMBAR = { fondo: 'bg-warn/10', texto: 'text-warn' }
const ROJO = { fondo: 'bg-err/10', texto: 'text-err' }

const DashboardStats = ({ tablero }) => {
  const { ventas, domicilios, porAgotarse } = tablero

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {ventas && (
        <>
          <Indicador icono={TrendingUp} titulo="Vendido hoy" valor={formatoPesos(ventas.vendidoHoy)}
            apoyo="Sin contar anuladas" color={AZUL} ruta={ROUTES.SALES} />
          <Indicador icono={ShoppingCart} titulo="Ventas del día" valor={ventas.cantidadHoy}
            apoyo="Ver historial" color={VERDE} ruta={ROUTES.SALES} />
        </>
      )}
      {domicilios && (
        <Indicador icono={Bike} titulo="Domicilios activos" valor={domicilios.activos}
          apoyo={`${domicilios.enCamino} en camino`} color={AMBAR}
          ruta={ventas ? ROUTES.DELIVERIES : ROUTES.MY_DELIVERIES} />
      )}
      {porAgotarse && (
        <Indicador icono={TriangleAlert} titulo="Por agotarse" valor={porAgotarse.length}
          apoyo="Ver inventario" color={ROJO} ruta={ROUTES.PRODUCT_ALERTS} />
      )}
    </div>
  )
}

export default DashboardStats
