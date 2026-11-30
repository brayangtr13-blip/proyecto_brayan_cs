// src/views/dashboard/UltimasVentas.jsx
// VISTA: tarjeta "Últimas ventas" del Tablero (Figma): las 5 más recientes con cliente, total, pago y fecha.
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { ROUTES } from '../../config/routes'
import { formatoPesos } from '../../utils/helpers'

// "2026-09-24 09:30:00" → "24 sept · 09:30" (corto, para que quepa en la tarjeta)
const diaCorto = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short' })
const fechaCorta = (texto) => {
  const valor = String(texto)
  return `${diaCorto.format(new Date(valor.replace(' ', 'T'))).replace(' de ', ' ').replace('.', '')} · ${valor.slice(11, 16)}`
}

const UltimasVentas = ({ ventas = [] }) => (
  <section className="min-w-0 rounded-2xl border border-borde bg-card p-5">
    <div className="mb-4 flex items-center justify-between">
      <h2 className="font-sub text-base text-t1">Últimas ventas</h2>
      <Link to={ROUTES.SALES} className="flex items-center gap-1 text-sm text-acc hover:underline">
        Ver todas <ArrowUpRight size={13} aria-hidden="true" />
      </Link>
    </div>

    {ventas.length === 0 ? (
      <p className="py-6 text-center text-t2">Todavía no hay ventas registradas.</p>
    ) : (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-sm">
          <thead className="border-b border-borde text-xs text-t2">
            <tr>
              <th className="pb-2 pr-3 font-medium">N.º</th>
              <th className="pb-2 font-medium">Cliente</th>
              <th className="pb-2 text-right font-medium">Total</th>
              <th className="pb-2 pr-3 pl-4 font-medium">Pago</th>
              <th className="pb-2 font-medium">Fecha</th>
            </tr>
          </thead>
          <tbody>
            {ventas.map((v) => (
              <tr key={v.id} className="border-b border-borde/60 last:border-0">
                <td className="py-2.5 pr-3">
                  <Link to={ROUTES.SALE_DETAIL(v.id)} className="font-mono text-xs text-acc hover:underline">#{v.id}</Link>
                </td>
                <td className="py-2.5 text-t1">{v.cliente}</td>
                {/* Una venta anulada se ve tachada: no sumó al total del día */}
                <td className={`py-2.5 text-right font-mono text-xs ${v.anulada ? 'text-err line-through' : 'text-t1'}`}>
                  {formatoPesos(v.total)}
                </td>
                <td className="py-2.5 pr-3 pl-4 text-t2">{v.metodo}</td>
                {/* Las últimas ventas pueden ser de días distintos: se muestra día y hora */}
                <td className="py-2.5 font-mono text-xs whitespace-nowrap text-t2">{fechaCorta(v.fecha)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
)

export default UltimasVentas
