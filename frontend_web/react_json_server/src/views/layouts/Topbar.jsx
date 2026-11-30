// src/views/layouts/Topbar.jsx
// VISTA: barra superior del Figma: botón del menú (solo en celular), título de la pantalla, buscador, campana de avisos y "Cerrar sesión".
// Cerrar sesión pide confirmación ("¿Estás seguro…?"), como en el Figma, para no salir por un clic accidental.
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { LogOut, Menu } from 'lucide-react'
import useAuth from '../../hooks/useAuth'
import { tituloDeRuta } from '../../config/menu'
import { ROUTES } from '../../config/routes'
import { USER_ROLES } from '../../config/constants'
import AuthController from '../../controllers/AuthController'
import SearchController from '../../controllers/SearchController'
import Campana from './Campana'
import Buscador from './Buscador'

const VEN_INVENTARIO = [USER_ROLES.ADMIN, USER_ROLES.CAJERO] // rol_permiso: inventario.ver

// Prop titulo (ejercicio II.3): si llega, se usa; si no, el título sale de la ruta actual
const Topbar = ({ titulo, onAbrirMenu }) => {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [confirmando, setConfirmando] = useState(false)

  const salir = async () => {
    setConfirmando(false)
    await logout()
    navigate(ROUTES.LOGIN, { replace: true })
  }

  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-borde bg-card px-4 py-3 sm:px-6 print:hidden">
      <button type="button" onClick={onAbrirMenu} className="rounded-lg p-2 text-nav hover:bg-fondo lg:hidden" aria-label="Abrir menú">
        <Menu size={22} />
      </button>
      <p className="font-sub text-lg text-nav">{titulo ?? tituloDeRuta(pathname)}</p>

      {/* Buscador general (Figma): desde tableta en adelante; en el celular no cabe junto al título */}
      <div className="ml-auto hidden flex-1 justify-end md:flex">{SearchController.usaBuscador() && <Buscador />}</div>

      {/* Campana de avisos (Figma): solo para quien ve el inventario */}
      <div className="ml-auto md:ml-0">{AuthController.hasAnyRole(VEN_INVENTARIO) && <Campana />}</div>

      <button type="button" onClick={() => setConfirmando(true)}
        className="flex items-center gap-2 rounded-xl border border-borde px-4 py-2 font-medium text-nav transition hover:border-err hover:text-err">
        <LogOut size={18} aria-hidden="true" />
        <span className="hidden sm:inline">Cerrar sesión</span>
      </button>

      {/* Confirmación antes de salir (Escape o "Cancelar" la cierran) */}
      {confirmando && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onKeyDown={(e) => e.key === 'Escape' && setConfirmando(false)}>
          <div role="alertdialog" aria-modal="true" aria-labelledby="titulo-salir" className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-xl">
            <h2 id="titulo-salir" className="font-sub text-lg text-nav">¿Estás seguro de que quieres cerrar sesión?</h2>
            <p className="mt-1 text-t2">Tendrás que volver a escribir tu correo y contraseña.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmando(false)} autoFocus className="rounded-xl border border-borde px-4 py-2 font-medium hover:border-acc">
                Cancelar
              </button>
              <button type="button" onClick={salir} className="rounded-xl bg-err px-4 py-2 font-sub text-white hover:opacity-90">
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Topbar
