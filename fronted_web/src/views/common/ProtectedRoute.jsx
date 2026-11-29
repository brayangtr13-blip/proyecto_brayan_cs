// src/views/common/ProtectedRoute.jsx
// GUARD de ruta (III.8): solo deja pasar si hay una sesión válida; si no, manda al login.
// Si la sesión se cerró por algo (token vencido, cambio de contraseña), le pasa el aviso al login.
// Se usa envolviendo la pantalla: <ProtectedRoute><MainLayout>...</MainLayout></ProtectedRoute>
import { Navigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import { ROUTES } from '../../config/routes'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, salida } = useAuth()
  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace state={salida ?? undefined} />
  return children
}

export default ProtectedRoute
