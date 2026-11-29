// src/views/layouts/MainLayout.jsx
// Plantilla de las pantallas con sesión, como el Figma: barra lateral a la izquierda y, a la derecha,
// la barra superior con el contenido debajo. Es un GRID de dos columnas: 250 px para el menú y el resto (1fr)
// para la pantalla. Cada vista (Domicilios, Auditoría...) se dibuja en <main> sin cambiar nada de ella.
import { useState } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

const MainLayout = ({ children }) => {
  // En celular el menú está escondido: Topbar lo abre y Sidebar lo cierra (estado compartido aquí, en el padre)
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <div className="min-h-screen bg-fondo lg:grid lg:grid-cols-[250px_1fr]">
      <Sidebar abierto={menuAbierto} onCerrar={() => setMenuAbierto(false)} />
      {/* min-w-0: deja que las tablas anchas se desplacen dentro de su caja en vez de estirar la página */}
      <div className="flex min-w-0 flex-col">
        <Topbar onAbrirMenu={() => setMenuAbierto(true)} />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}

export default MainLayout
