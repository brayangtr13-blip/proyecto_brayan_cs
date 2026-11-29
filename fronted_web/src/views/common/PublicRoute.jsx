// src/views/common/PublicRoute.jsx
// GUARD de ruta pública (III.8): login, registro y recuperar contraseña.
// Si ya hay sesión no tiene sentido verlas otra vez: manda al dashboard.
import { Navigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import { ROUTES } from '../../config/routes'

const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) return <Navigate to={ROUTES.DASHBOARD} replace />
  return children
}

export default PublicRoute
