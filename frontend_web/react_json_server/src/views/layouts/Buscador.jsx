// src/views/layouts/Buscador.jsx
// VISTA: buscador general de la barra superior (Figma). Al escribir 2 letras o más muestra
// resultados agrupados (Productos, Ventas, Usuarios, Domicilios); cada uno lleva a su detalle.
// Teclado: Escape cierra; Enter abre el primer resultado.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import useSearch from '../../hooks/useSearch'

const Buscador = () => {
  const navigate = useNavigate()
  const { texto, setTexto, grupos, cargando, preparar, olvidar } = useSearch()
  const [abierto, setAbierto] = useState(false)

  const cerrar = () => {
    setAbierto(false)
    setTexto('')
    olvidar() // la próxima vez se piden datos frescos
  }

  const ir = (ruta) => {
    cerrar()
    navigate(ruta)
  }

  const alTeclear = (e) => {
    if (e.key === 'Escape') cerrar()
    if (e.key === 'Enter' && grupos[0]) ir(grupos[0].resultados[0].ruta)
  }

  const mostrar = abierto && texto.trim().length >= 2

  return (
    <div className="relative w-full max-w-xs">
      <Search size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-t2" aria-hidden="true" />
      <input type="search" value={texto} placeholder="Buscar productos, ventas, usuarios…" aria-label="Buscar en Control Store"
        onFocus={() => { setAbierto(true); preparar() }}
        onChange={(e) => { setTexto(e.target.value); setAbierto(true) }}
        onKeyDown={alTeclear}
        className="w-full rounded-xl border border-borde bg-fondo py-2 pr-8 pl-9 text-sm text-t1 outline-none focus:border-acc [&::-webkit-search-cancel-button]:hidden" />
      {texto && (
        <button type="button" onClick={cerrar} aria-label="Borrar búsqueda" className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-t2 hover:text-t1">
          <X size={14} />
        </button>
      )}

      {mostrar && (
        <>
          {/* Capa invisible: un clic fuera cierra los resultados */}
          <div className="fixed inset-0 z-30" onClick={() => setAbierto(false)} />
          <div className="absolute right-0 left-0 z-40 mt-2 max-h-[70vh] overflow-y-auto rounded-2xl border border-borde bg-card p-2 shadow-xl sm:right-auto sm:w-96">
            {cargando ? (
              <p className="p-3 text-center text-sm text-t2">Buscando…</p>
            ) : grupos.length === 0 ? (
              <p className="p-3 text-center text-sm text-t2">Sin resultados para “{texto.trim()}”.</p>
            ) : (
              grupos.map((g) => (
                <div key={g.titulo} className="py-1">
                  <p className="px-3 py-1 font-sub text-[11px] tracking-wider text-t2 uppercase">
                    {g.titulo} {g.total > g.resultados.length && <span className="normal-case">({g.total})</span>}
                  </p>
                  {g.resultados.map((r) => (
                    <button key={r.id} type="button" onClick={() => ir(r.ruta)}
                      className="block w-full rounded-lg px-3 py-2 text-left hover:bg-fondo">
                      <span className="block text-sm text-t1">{r.texto}</span>
                      <span className="block font-mono text-[11px] text-t2">{r.detalle}</span>
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Buscador
