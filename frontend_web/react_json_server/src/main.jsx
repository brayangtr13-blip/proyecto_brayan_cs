// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import AuthProvider from './hooks/AuthProvider'
import '@fontsource/jetbrains-mono/500.css' // fuente de números (Figma), instalada local: funciona sin internet
import '@fontsource/jetbrains-mono/700.css'
import './index.css' // Tailwind y los colores/fuentes de Control Store
import './App.css'
import './styles/common.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* AuthProvider comparte UNA sola sesión con toda la app (II.9 Context) */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
