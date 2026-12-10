// src/views/layouts/AuthLayout.jsx
// Plantilla de las pantallas de acceso (login, registro, recuperar), como el login del Figma:
// GRID de dos columnas en pantallas grandes: a la izquierda (45 %) la marca y lo que hace el sistema,
// a la derecha la tarjeta con el formulario. En celular solo se ve la tarjeta sobre el fondo azul.
import { ChartColumn, Package, ShoppingCart, Store, Truck } from 'lucide-react'

// Lo que ofrece el sistema (los módulos de Control Store)
const FUNCIONES = [
  { icono: Package, texto: 'Inventario con alertas de stock bajo' },
  { icono: ShoppingCart, texto: 'Punto de venta y cierre de caja' },
  { icono: Truck, texto: 'Domicilios con seguimiento por estado' },
  { icono: ChartColumn, texto: 'Reportes para imprimir o llevar a Excel' }
]

// ancho: el máximo de la tarjeta (el registro necesita más espacio que el login)
const AuthLayout = ({ children, ancho = 'max-w-md' }) => (
  <div className="min-h-screen lg:grid lg:grid-cols-[45%_1fr]">
    {/* Panel de marca: solo en pantallas grandes */}
    <aside className="hidden flex-col justify-between bg-gradient-to-br from-nav to-pri p-12 text-white lg:flex">
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-acc"><Store size={26} aria-hidden="true" /></span>
        <span className="leading-tight">
          <span className="block font-titulo text-xl">Control Store</span>
          <span className="text-white/70">Autoservicio Ayuelal</span>
        </span>
      </div>

      <div>
        <h2 className="font-titulo text-3xl leading-tight">Todo tu autoservicio en un solo lugar</h2>
        <ul className="mt-8 grid gap-4">
          {FUNCIONES.map((f) => {
            const Icono = f.icono
            return (
              <li key={f.texto} className="flex items-center gap-3 text-lg">
                <span className="grid size-10 place-items-center rounded-xl bg-white/10"><Icono size={20} aria-hidden="true" /></span>
                {f.texto}
              </li>
            )
          })}
        </ul>
      </div>

      <p className="text-sm text-white/60">Sistema de información · Proyecto de grado ADSO</p>
    </aside>

    {/* Panel del formulario: en celular conserva el fondo azul; en pantallas grandes, el gris claro de la app */}
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-nav to-pri p-6 lg:bg-none lg:bg-fondo">
      <div className={`w-full ${ancho} rounded-2xl bg-card p-8 shadow-xl`}>{children}</div>
    </main>
  </div>
)

export default AuthLayout
