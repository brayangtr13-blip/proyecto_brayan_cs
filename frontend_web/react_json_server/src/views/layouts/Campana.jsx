// src/views/layouts/Campana.jsx
// VISTA: campana de avisos de la barra superior (Figma). Punto rojo si hay productos en o bajo su
// stock mínimo; al hacer clic abre "Avisos" con el resumen y un enlace a Inventario → Alertas.
// Solo la ven los roles con inventario.ver (admin y cajero): al domiciliario no le sirve.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bell, TriangleAlert } from 'lucide-react'
import { useStockAlerts } from '../../hooks/useProducts'
import { ROUTES } from '../../config/routes'

const Campana = () => {
  const { alerts } = useStockAlerts()
  const [abierta, setAbierta] = useState(false)
  const total = alerts.length
  const agotados = alerts.filter((p) => p.stockActual === 0).length

  return (
    <div className="relative">
      <button type="button" onClick={() => setAbierta((v) => !v)} aria-expanded={abierta}
        aria-label={total > 0 ? `Avisos: ${total} productos por agotarse` : 'Avisos: sin pendientes'}
        className="relative grid size-10 place-items-center rounded-xl border border-borde text-nav transition hover:bg-fondo">
        <Bell size={18} aria-hidden="true" />
        {/* Punto rojo: hay algo que revisar */}
        {total > 0 && <span className="absolute top-2 right-2 size-2 rounded-full border-2 border-card bg-err" />}
      </button>

      {abierta && (
        <>
          {/* Capa invisible: un clic fuera del cuadro lo cierra */}
          <div className="fixed inset-0 z-30" onClick={() => setAbierta(false)} />
          <div className="absolute right-0 z-40 mt-2 w-72 rounded-2xl border border-borde bg-card p-4 shadow-xl">
            <p className="mb-2.5 font-sub text-sm text-t1">Avisos</p>
            {total > 0 ? (
              <Link to={ROUTES.PRODUCT_ALERTS} onClick={() => setAbierta(false)}
                className="flex gap-2.5 rounded-xl border border-warn/40 bg-warn/10 p-3 transition hover:bg-warn/20">
                <TriangleAlert size={16} className="mt-0.5 shrink-0 text-warn" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold text-t1">
                    {total} {total === 1 ? 'producto por agotarse' : 'productos por agotarse'}
                  </span>
                  <span className="mt-0.5 block text-xs text-warn">
                    {agotados > 0 ? `${agotados} agotado(s) · ` : ''}Revisa el módulo de Inventario
                  </span>
                </span>
              </Link>
            ) : (
              <p className="py-2 text-center text-sm text-t2">Sin avisos pendientes</p>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Campana
