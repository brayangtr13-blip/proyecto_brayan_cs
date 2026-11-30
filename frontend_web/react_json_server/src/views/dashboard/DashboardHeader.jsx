// src/views/dashboard/DashboardHeader.jsx
// VISTA: saludo corto del Tablero. El título "Tablero" ya está en la barra superior (Figma),
// así que aquí solo va el saludo según la hora y la fecha de hoy.
const saludo = () => {
  const hora = new Date().getHours()
  if (hora < 12) return 'Buenos días'
  if (hora < 19) return 'Buenas tardes'
  return 'Buenas noches'
}

const DashboardHeader = ({ user }) => {
  const hoy = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())

  return (
    <header>
      <h1 className="font-sub text-xl text-t1">{saludo()}, {user?.nombre}</h1>
      <p className="text-sm text-t2 first-letter:uppercase">{hoy}</p>
    </header>
  )
}

export default DashboardHeader
