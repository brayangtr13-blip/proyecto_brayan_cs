// src/hooks/useAuth.js
// HOOK: puente entre el Controlador y las Vistas. Lee la sesión que comparte AuthProvider (useContext),
// así todas las pantallas ven la misma sesión. Las vistas lo usan igual que antes: const { currentUser } = useAuth()
import { useContext } from 'react'
import { AuthContext } from './authContext'

const useAuth = () => {
  const contexto = useContext(AuthContext)
  if (!contexto) throw new Error('useAuth debe usarse dentro de <AuthProvider> (ver main.jsx)')
  return contexto // { isAuthenticated, currentUser, salida, loading, login, register, logout, changePassword, recoverPassword }
}

export default useAuth
