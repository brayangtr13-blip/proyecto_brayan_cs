// src/views/auth/LoginView.jsx
// VISTA: solo dibuja el formulario y llama a useAuth; no sabe de fetch ni de localStorage
import { useCallback, useRef, useState } from 'react'
import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import { ROUTES } from '../../config/routes'
import AlertMessage from '../common/AlertMessage'
import LoginHeader from './LoginHeader'
import AuthLayout from '../layouts/AuthLayout'
import LoginFooter from './LoginFooter'

const LoginView = () => {
  const { login, loading } = useAuth()
  const navigate = useNavigate()
  // Desde el registro llega el correo nuevo; desde "cambiar contraseña", un aviso y el correo
  const { registrado, aviso, correo } = useLocation().state ?? {}
  const [credentials, setCredentials] = useState({ email: registrado ?? correo ?? '', password: '' })
  const [error, setError] = useState('')
  // useRef (II.10): si la contraseña no coincide, el cursor vuelve a ese campo con el texto seleccionado
  const campoPassword = useRef(null)
  // useCallback: la misma función en cada render, para que el cierre automático del aviso no se reinicie al escribir
  const cerrarError = useCallback(() => setError(''), [])
  const [verClave, setVerClave] = useState(false) // botón del ojo: mostrar u ocultar la contraseña

  // Formulario controlado: cada input actualiza su campo en el estado
  const handleChange = (e) => setCredentials({ ...credentials, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault() // evita que el navegador recargue la página
    setError('')
    const result = await login(credentials)
    if (result.success) return navigate(ROUTES.DASHBOARD, { replace: true })
    setError(result.error)
    campoPassword.current?.select() // select() también le da el foco: se reescribe sin borrar a mano
  }

  return (
    <AuthLayout ancho="max-w-md">
        {/* Sin props: usa los valores por defecto (II.3) */}
        <LoginHeader />

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4" noValidate>
          {registrado && !error && <AlertMessage type="success" message="Cuenta creada. Ya puedes iniciar sesión." />}
          {aviso && !error && <AlertMessage type="success" message={aviso} />}
          {/* Con onClose: se puede cerrar con la × y se cierra solo a los 5 s */}
          <AlertMessage type="error" message={error} onClose={cerrarError} />

          {/* Campos con icono (como el Figma): el icono va encima del input, a la izquierda (absolute),
              y el input deja espacio para él con pl-11 */}
          <label className="grid gap-1 font-medium">
            Correo electrónico
            <span className="relative">
              <Mail size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-t2" aria-hidden="true" />
              <input
                type="email" name="email" autoComplete="username" required placeholder="tu@correo.com"
                value={credentials.email} onChange={handleChange}
                className="w-full rounded-xl border border-borde py-3 pr-4 pl-11 font-normal outline-none focus:border-acc focus:ring-2 focus:ring-acc/30"
              />
            </span>
          </label>

          <label className="grid gap-1 font-medium">
            Contraseña
            <span className="relative">
              <Lock size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-t2" aria-hidden="true" />
              <input
                ref={campoPassword} type={verClave ? 'text' : 'password'} name="password" autoComplete="current-password" required
                value={credentials.password} onChange={handleChange}
                className="w-full rounded-xl border border-borde py-3 pr-12 pl-11 font-normal outline-none focus:border-acc focus:ring-2 focus:ring-acc/30"
              />
              {/* type="button": si fuera submit, mostrar la clave enviaría el formulario */}
              <button type="button" onClick={() => setVerClave(!verClave)} aria-label={verClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-t2 hover:text-acc">
                {verClave ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </span>
          </label>

          <Link to={ROUTES.RECOVER_PASSWORD} className="-mt-2 justify-self-end text-sm text-acc hover:underline">¿Olvidaste tu contraseña?</Link>

          <button
            type="submit" disabled={loading}
            className="rounded-xl bg-acc py-3 font-sub text-white transition hover:bg-pri disabled:opacity-60"
          >
            {loading ? 'Entrando…' : 'Entrar'}
          </button>
        </form>

        <p className="mt-6 text-center text-t2">
          ¿No tienes cuenta?{' '}
          <Link to={ROUTES.REGISTER} className="font-semibold text-acc hover:underline">Crear cuenta</Link>
        </p>
        <LoginFooter />
    </AuthLayout>
  )
}

export default LoginView
