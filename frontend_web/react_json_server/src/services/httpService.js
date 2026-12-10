// src/services/httpService.js
// Wrapper de fetch: arma la URL, adjunta el token JWT, corta las peticiones que tardan demasiado (TIMEOUT)
// y convierte los errores en Error con mensaje. Un 401 con token avisa a quien se suscribió (onUnauthorized).
import API_CONFIG from '../config/api'
import storageService from './storageService'

class HttpService {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL
    this.timeout = API_CONFIG.TIMEOUT // 10000 ms
    this.onUnauthorized = null // función que se llama ante un 401 (la registra AuthProvider por medio del controlador)
  }

  // Token guardado al iniciar sesión (lo pone AuthModel con storageService)
  getToken() {
    return storageService.getToken()
  }

  // Encabezados: JSON siempre; Authorization solo si se pide y hay token
  getHeaders(includeAuth = true) {
    const headers = { 'Content-Type': 'application/json' }
    if (includeAuth) {
      const token = this.getToken()
      if (token) headers.Authorization = `Bearer ${token}`
    }
    return headers
  }

  // Respuesta: si no es 2xx lanza Error con el mensaje del servidor (json-server-auth manda un texto)
  async handleResponse(response, conToken) {
    if (!response.ok) {
      // III.3: 401 en una petición que llevaba token = la sesión ya no sirve (token vencido o inválido)
      if (response.status === 401 && conToken) this.onUnauthorized?.()
      const cuerpo = await response.text()
      let mensaje = `Error HTTP: ${response.status}`
      try {
        const datos = JSON.parse(cuerpo)
        mensaje = typeof datos === 'string' ? datos : datos.message || datos.error || mensaje
      } catch {
        if (cuerpo) mensaje = cuerpo
      }
      const error = new Error(mensaje)
      error.status = response.status // 401 = sin sesión, 403 = sin permiso, 404 = no existe
      throw error
    }
    if (response.status === 204) return null
    return response.json()
  }

  // Método común: los demás solo cambian el verbo HTTP y si llevan cuerpo.
  // III.3: AbortController cancela la petición si pasa el TIMEOUT, para que la pantalla no se quede esperando.
  async request(method, endpoint, data, includeAuth = true) {
    const headers = this.getHeaders(includeAuth)
    const controlador = new AbortController()
    const temporizador = setTimeout(() => controlador.abort(), this.timeout)
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method,
        headers,
        body: data === undefined ? undefined : JSON.stringify(data),
        signal: controlador.signal
      })
      return await this.handleResponse(response, Boolean(headers.Authorization))
    } catch (error) {
      if (error.name === 'AbortError') {
        const tardanza = new Error(`El servidor tardó más de ${this.timeout / 1000} segundos en responder. Intenta de nuevo.`)
        tardanza.status = 408 // Request Timeout
        throw tardanza
      }
      throw error
    } finally {
      clearTimeout(temporizador)
    }
  }

  get(endpoint, includeAuth = true) {
    return this.request('GET', endpoint, undefined, includeAuth)
  }

  post(endpoint, data, includeAuth = true) {
    return this.request('POST', endpoint, data, includeAuth)
  }

  put(endpoint, data, includeAuth = true) {
    return this.request('PUT', endpoint, data, includeAuth)
  }

  patch(endpoint, data, includeAuth = true) {
    return this.request('PATCH', endpoint, data, includeAuth)
  }

  delete(endpoint, includeAuth = true) {
    return this.request('DELETE', endpoint, undefined, includeAuth)
  }
}

export default new HttpService()
