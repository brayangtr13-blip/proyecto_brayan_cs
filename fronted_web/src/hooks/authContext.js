// src/hooks/authContext.js
// Contexto de la sesión (II.9): AuthProvider lo llena y useAuth lo lee.
// Va en su propio archivo para que AuthProvider.jsx solo exporte el componente, como pide react-refresh.
import { createContext } from 'react'

export const AuthContext = createContext(null)
