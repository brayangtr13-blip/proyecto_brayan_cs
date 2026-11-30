// src/hooks/useSearch.js
// HOOK: estado del buscador general. Los datos se piden la primera vez que se enfoca el campo
// (no al cargar cada pantalla) y los resultados se recalculan con useMemo solo cuando cambia el texto.
import { useCallback, useMemo, useRef, useState } from 'react'
import SearchController from '../controllers/SearchController'

const useSearch = () => {
  const [texto, setTexto] = useState('')
  const [datos, setDatos] = useState(null)
  const [cargando, setCargando] = useState(false)
  const pidiendo = useRef(false) // useRef: evita pedir dos veces si se enfoca rápido varias veces

  const preparar = useCallback(async () => {
    if (datos || pidiendo.current) return
    pidiendo.current = true
    setCargando(true)
    setDatos(await SearchController.cargar())
    setCargando(false)
    pidiendo.current = false
  }, [datos])

  // Al volver a abrir después de crear o editar algo, se piden datos frescos
  const olvidar = useCallback(() => setDatos(null), [])

  const grupos = useMemo(() => SearchController.buscar(texto, datos), [texto, datos])

  return { texto, setTexto, grupos, cargando, preparar, olvidar }
}

export default useSearch
