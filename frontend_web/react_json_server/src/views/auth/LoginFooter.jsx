// src/views/auth/LoginFooter.jsx
// COMPONENTE de presentación (II.3): pie del login con una cuenta de prueba para la demostración.
// Props con valores por defecto: la cuenta del administrador de db.json y su contraseña de prueba.
// Es solo para el ambiente de pruebas: en producción este pie no se mostraría.
const LoginFooter = ({ emailDemo = 'admin@controlstore.com', passwordDemo = 'ayuelal2026' }) => (
  <div className="mt-6 rounded-xl bg-fondo px-4 py-3 text-sm text-t2">
    <p>Prueba con una cuenta de la base de datos:</p>
    <p className="mt-1">
      <strong className="text-nav">Correo:</strong> {emailDemo}
      <br />
      <strong className="text-nav">Contraseña:</strong> {passwordDemo}
    </p>
  </div>
)

export default LoginFooter
