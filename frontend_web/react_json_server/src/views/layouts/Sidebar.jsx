// src/views/layouts/Sidebar.jsx
// VISTA: barra lateral del Figma (250 px): logo, menú por grupos con iconos y el usuario abajo.
// No decide qué opciones hay: las toma de config/menu.js según el rol de la sesión.
// En pantallas grandes queda fija a la izquierda; en celular se esconde y se abre con el botón de Topbar.
import { NavLink } from 'react-router-dom'
import { Store, X } from 'lucide-react'
import useAuth from '../../hooks/useAuth'
import { useStockAlerts } from '../../hooks/useProducts'
import { menuDelRol } from '../../config/menu'
import { ROUTES } from '../../config/routes'

// Opción del menú: NavLink marca la activa (isActive) para pintarla de azul
const claseOpcion = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2 font-medium transition ${isActive ? 'bg-acc text-white' : 'text-white/75 hover:bg-white/10 hover:text-white'}`

// Insignia roja de "Inventario" (como el Figma): cuántos productos están en o bajo su stock mínimo.
// Es un componente aparte para que solo pida las alertas cuando la opción Inventario se muestra.
const InsigniaStock = () => {
  const { alerts } = useStockAlerts()
  if (alerts.length === 0) return null
  return (
    <span className="ml-auto rounded-full bg-err px-2 py-0.5 font-mono text-xs font-bold text-white" title={`${alerts.length} producto(s) con stock bajo`}>
      {alerts.length}
    </span>
  )
}

// Iniciales para el círculo del usuario: "Andres Gomez" → "AG"
const iniciales = (u) => `${u?.nombre?.[0] ?? ''}${u?.apellido?.[0] ?? ''}`.toUpperCase()

const Sidebar = ({ abierto, onCerrar }) => {
  const { currentUser } = useAuth()
  const grupos = menuDelRol(currentUser?.role)

  return (
    <>
      {/* En celular, el fondo oscuro detrás del menú abierto; tocarlo lo cierra */}
      {abierto && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={onCerrar} aria-hidden="true" />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[250px] flex-col bg-nav text-white transition-transform
          lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${abierto ? 'translate-x-0' : '-translate-x-full'} print:hidden`}
        aria-label="Menú principal"
      >
        {/* Logo y nombre */}
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
          <span className="grid size-10 place-items-center rounded-xl bg-acc"><Store size={22} aria-hidden="true" /></span>
          <span className="leading-tight">
            <span className="block font-titulo text-base">Control Store</span>
            <span className="text-xs text-white/60">Autoservicio Ayuelal</span>
          </span>
          <button type="button" onClick={onCerrar} className="ml-auto rounded-lg p-1 hover:bg-white/10 lg:hidden" aria-label="Cerrar menú">
            <X size={20} />
          </button>
        </div>

        {/* Menú por grupos: PRINCIPAL, OPERACIÓN, ADMINISTRACIÓN (solo los que el rol puede ver) */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {grupos.map((g) => (
            <div key={g.grupo} className="mb-5">
              <p className="mb-2 px-3 text-xs font-semibold tracking-widest text-white/45">{g.grupo}</p>
              <ul className="grid gap-1">
                {g.opciones.map((opcion) => {
                  // El icono es un componente guardado en la lista: con mayúscula se puede usar como <Icono />
                  const Icono = opcion.icono
                  return (
                    <li key={opcion.ruta}>
                      <NavLink to={opcion.ruta} end={opcion.exacta} onClick={onCerrar} className={claseOpcion}>
                        <Icono size={18} aria-hidden="true" />
                        {opcion.texto}
                        {opcion.ruta === ROUTES.PRODUCTS && <InsigniaStock />}
                      </NavLink>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Usuario abajo: lleva a "Mi perfil" */}
        {currentUser && (
          <NavLink to={ROUTES.PROFILE} onClick={onCerrar} title="Mi perfil"
            className="flex items-center gap-3 border-t border-white/10 px-5 py-4 transition hover:bg-white/10">
            <span className="grid size-9 place-items-center rounded-full bg-white/15 text-sm font-semibold">{iniciales(currentUser)}</span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-semibold">{currentUser.nombre} {currentUser.apellido}</span>
              <span className="text-sm capitalize text-white/60">{currentUser.role}</span>
            </span>
          </NavLink>
        )}
      </aside>
    </>
  )
}

export default Sidebar
