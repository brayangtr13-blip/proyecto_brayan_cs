// src/views/dashboard/PorAgotarse.jsx
// VISTA: tarjeta "Productos por agotarse" del Tablero (Figma): stock actual en rojo y su mínimo debajo.
// Llegan ya ordenados (agotados primero) desde ProductController.getAlerts.
import { Link } from 'react-router-dom'
import { ROUTES } from '../../config/routes'

const MAXIMO = 5 // en el Tablero solo los más urgentes; la lista completa está en Inventario → Alertas

const PorAgotarse = ({ productos = [] }) => (
  <section className="min-w-0 rounded-2xl border border-borde bg-card p-5">
    <div className="mb-4 flex items-center justify-between">
      <h2 className="font-sub text-base text-t1">Productos por agotarse</h2>
      <span className="rounded-lg bg-err/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-err">
        {productos.length} {productos.length === 1 ? 'alerta' : 'alertas'}
      </span>
    </div>

    {productos.length === 0 ? (
      <p className="py-6 text-center text-ok">Todo el inventario está sobre su stock mínimo.</p>
    ) : (
      <ul className="grid gap-2">
        {productos.slice(0, MAXIMO).map((p) => (
          <li key={p.codigo}>
            <Link to={ROUTES.PRODUCT_DETAIL(p.codigo)}
              className="flex items-center justify-between rounded-xl border border-err/20 bg-err/5 px-3 py-2.5 transition hover:bg-err/10">
              <span>
                <span className="block text-sm text-t1">{p.nombre}</span>
                <span className="block text-xs text-t2">{p.categoria}</span>
              </span>
              <span className="text-right">
                <span className="block font-mono text-sm font-bold text-err">{p.stockActual === 0 ? 'Agotado' : p.stockActual}</span>
                <span className="block text-[11px] text-t2">mín {p.stockMinimo}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    )}

    {productos.length > MAXIMO && (
      <Link to={ROUTES.PRODUCT_ALERTS} className="mt-3 block text-center text-sm text-acc hover:underline">
        Ver los {productos.length} productos
      </Link>
    )}
  </section>
)

export default PorAgotarse
