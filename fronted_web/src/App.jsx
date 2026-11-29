// src/App.jsx
// Rutas de la app: públicas (login, registro, recuperar) y protegidas (/dashboard/*)
import { Routes, Route, Navigate } from 'react-router-dom'
import { ROUTES } from './config/routes'
import ProtectedRoute from './views/common/ProtectedRoute'
import PublicRoute from './views/common/PublicRoute'
import LoginView from './views/auth/LoginView'
import RegisterView from './views/auth/RegisterView'
import RecoverPasswordView from './views/auth/RecoverPasswordView'
import DashboardView from './views/dashboard/DashboardView'
import MainLayout from './views/layouts/MainLayout'

// Tabla de rutas: los guards ProtectedRoute y PublicRoute viven en views/common (III.8)
function App() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Navigate to={ROUTES.LOGIN} replace />} />
      <Route path={ROUTES.LOGIN} element={<PublicRoute><LoginView /></PublicRoute>} />
      <Route path={ROUTES.REGISTER} element={<PublicRoute><RegisterView /></PublicRoute>} />
      <Route path={ROUTES.RECOVER_PASSWORD} element={<PublicRoute><RecoverPasswordView /></PublicRoute>} />
      <Route
        path={`${ROUTES.DASHBOARD}/*`}
        element={
          <ProtectedRoute>
            <MainLayout>
              <DashboardView />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
    </Routes>
  )
}

export default App
