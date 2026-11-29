// src/hooks/AuthProvider.jsx
// Patrón Provider (II.9 Context vs props drilling): UNA sola sesión para toda la app.
// Antes cada componente que llamaba useAuth() tenía su propia copia del estado; ahora ProtectedRoute,
// Sidebar, Topbar, LoginView y el resto leen la misma, y cuando cambia (login, logout, token vencido) todos se enteran.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AuthController from '../controllers/AuthController'
import { AuthContext } from './authContext'

const AuthProvider = ({ children }) => {
  // Estado inicial leído una vez del Controller (token guardado en localStorage)
  const [authState, setAuthState] = useState(() => AuthController.getAuthState())
  const [loading, setLoading] = useState(false) // true mientras se envía un formulario
  // Por qué se cerró la sesión ({ aviso, correo }): ProtectedRoute se lo pasa al login para mostrarlo
  const [salida, setSalida] = useState(null)
  const temporizador = useRef(null) // useRef: guarda el id del setTimeout sin volver a dibujar la app

  // Vuelve a leer la sesión del Controller (después de login, logout o cambio de contraseña)
  const refrescar = useCallback(() => setAuthState(AuthController.getAuthState()), [])

  // Cierre automático: cuando el JWT vence (1 hora), se borra la sesión y ProtectedRoute manda al login,
  // aunque la persona no haga clic en nada
  useEffect(() => {
    clearTimeout(temporizador.current)
    if (!authState.isAuthenticated) return
    temporizador.current = setTimeout(() => {
      AuthController.handleSessionExpired()
      setSalida({ aviso: 'Tu sesión venció. Vuelve a iniciar sesión.', correo: authState.currentUser?.email })
      setAuthState(AuthController.getAuthState())
    }, AuthController.getSessionRemainingTime())
    return () => clearTimeout(temporizador.current)
  }, [authState.isAuthenticated, authState.currentToken, authState.currentUser?.email])

  // III.3: si el servidor responde 401 a cualquier petición con token, la sesión se cierra en toda la app
  // (por ejemplo, un token alterado o que el servidor ya no acepta, aunque en el navegador no haya vencido)
  useEffect(() => {
    AuthController.onSessionInvalid(() => {
      const correo = AuthController.getAuthState().currentUser?.email
      AuthController.handleSessionExpired()
      setSalida({ aviso: 'Tu sesión ya no es válida. Vuelve a iniciar sesión.', correo })
      setAuthState(AuthController.getAuthState())
    })
    return () => AuthController.onSessionInvalid(null)
  }, [])

  // Cada acción marca "cargando" mientras espera la respuesta (para deshabilitar el botón)
  const login = useCallback(async (credentials) => {
    setLoading(true)
    const result = await AuthController.handleLogin(credentials)
    if (result.success) {
      setSalida(null)
      refrescar()
    }
    setLoading(false)
    return result
  }, [refrescar])

  const register = useCallback(async (userData) => {
    setLoading(true)
    const result = await AuthController.handleRegister(userData)
    setLoading(false)
    return result
  }, [])

  const logout = useCallback(async () => {
    await AuthController.handleLogout()
    setSalida(null) // salida normal: sin aviso
    refrescar()
  }, [refrescar])

  // Si el cambio sale bien, el controlador ya cerró la sesión: se guarda el aviso y se actualiza el estado
  const changePassword = useCallback(async (datos) => {
    const correo = authState.currentUser?.email // se guarda antes: al salir bien, la sesión se borra
    setLoading(true)
    const result = await AuthController.handleChangePassword(datos)
    if (result.success) {
      setSalida({ aviso: result.message, correo })
      refrescar()
    }
    setLoading(false)
    return result
  }, [refrescar, authState.currentUser?.email])

  const recoverPassword = useCallback((email) => AuthController.handleRecoverPassword(email), [])

  // useMemo: el objeto compartido solo cambia cuando cambia la sesión o "cargando"
  // (si se creara uno nuevo en cada render, toda la app se volvería a dibujar sin necesidad)
  const value = useMemo(() => ({
    isAuthenticated: authState.isAuthenticated,
    currentUser: authState.currentUser,
    salida, loading, login, register, logout, changePassword, recoverPassword
  }), [authState, salida, loading, login, register, logout, changePassword, recoverPassword])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
