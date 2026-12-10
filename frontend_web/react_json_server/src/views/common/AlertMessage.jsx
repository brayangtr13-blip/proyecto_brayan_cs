// src/views/common/AlertMessage.jsx
// COMPONENTE de presentación (II.3): muestra un aviso de color según su tipo.
// Props: type (info, success, warning, error), message, onClose y duration (ms).
// Si llega onClose, aparece la × para cerrarlo y, pasado "duration", se cierra solo.
// Sin onClose el aviso se queda (así se usa en la mayoría de pantallas: un error no debe desaparecer sin leerse).
import { useEffect } from 'react'

// Colores por tipo de alerta (clases de Tailwind con los tokens de index.css)
const ESTILOS = {
  info: 'bg-acc/10 text-acc border-acc/30',
  success: 'bg-ok/10 text-ok border-ok/30',
  warning: 'bg-warn/10 text-warn border-warn/30',
  error: 'bg-err/10 text-err border-err/30'
}

const AlertMessage = ({ type = 'info', message, onClose, duration = 5000 }) => {
  // Cierre automático: el temporizador arranca cada vez que cambia el mensaje y se limpia al desmontar
  useEffect(() => {
    if (!message || !onClose || !duration) return
    const temporizador = setTimeout(onClose, duration)
    return () => clearTimeout(temporizador)
  }, [message, onClose, duration])

  if (!message) return null
  return (
    <div role="alert" className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 font-medium ${ESTILOS[type] ?? ESTILOS.info}`}>
      <span>{message}</span>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Cerrar aviso" className="-my-1 text-xl leading-none opacity-70 hover:opacity-100">×</button>
      )}
    </div>
  )
}

export default AlertMessage
