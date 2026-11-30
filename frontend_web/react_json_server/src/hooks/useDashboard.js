// src/hooks/useDashboard.js
// HOOK: pide los datos del Tablero al montar la pantalla
import { useEffect, useState } from 'react'
import DashboardController from '../controllers/DashboardController'

const useDashboard = () => {
  const [tablero, setTablero] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true // evita actualizar si la vista ya se cerró
    DashboardController.getTablero().then((result) => {
      if (!activo) return
      if (result.success) setTablero(result.data)
      else setError(result.error)
      setLoading(false)
    })
    return () => {
      activo = false
    }
  }, [])

  return { tablero, loading, error }
}

export default useDashboard
