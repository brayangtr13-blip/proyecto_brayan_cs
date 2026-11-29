// src/views/auth/LoginHeader.jsx
// COMPONENTE de presentación (II.3): encabezado de las pantallas de acceso (login, registro, recuperar).
// Recibe todo por props y trae valores por defecto: <LoginHeader /> ya muestra el del login.
// Por defecto, el saludo del login del Figma: "Bienvenido"
const LoginHeader = ({ titulo = 'Bienvenido', subtitulo = 'Inicia sesión para continuar', marca = 'Control Store' }) => (
  <div>
    <p className="font-sub text-sm uppercase tracking-widest text-acc">{marca}</p>
    <h1 className="mt-1 font-titulo text-2xl text-nav">{titulo}</h1>
    {subtitulo && <p className="mt-1 text-t2">{subtitulo}</p>}
  </div>
)

export default LoginHeader
