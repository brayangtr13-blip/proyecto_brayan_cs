// src/views/inventario/StockBadge.jsx
// VISTA: etiqueta de color según el nivel de stock (agotado, bajo o normal).
// Prop "conCantidad": en la tabla de Inventario muestra las unidades ("18 uds"), como la columna
// Existencias del Figma; sin ella muestra el texto (Disponible / Stock bajo / Agotado).
import ProductController from '../../controllers/ProductController'

// Colores del Figma: verde (normal), ámbar (en o bajo el mínimo) y rojo (agotado)
const ESTILO = {
  agotado: ['border-err/30 bg-err/10 text-err', 'Agotado'],
  bajo: ['border-warn/40 bg-warn/10 text-warn', 'Stock bajo'],
  normal: ['border-ok/30 bg-ok/10 text-ok', 'Disponible']
}

const StockBadge = ({ producto, conCantidad = false }) => {
  const nivel = ProductController.nivelStock(producto)
  const [clase, texto] = ESTILO[nivel]
  // Agotado se dice con palabra en los dos modos: "0 uds" se lee menos que "Agotado"
  const etiqueta = conCantidad && nivel !== 'agotado' ? `${producto.stockActual} uds` : texto
  return (
    <span className={`rounded-lg border px-2 py-1 text-sm font-medium whitespace-nowrap ${conCantidad ? 'font-mono text-xs font-semibold' : ''} ${clase}`}>
      {etiqueta}
    </span>
  )
}

export default StockBadge
