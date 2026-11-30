// src/models/DashboardModel.js
// MODELO: trae los datos crudos que resume el Tablero (ventas, métodos de pago, clientes y domicilios).
// Solo lee: los cálculos (vendido hoy, domicilios activos...) los hace DashboardController.
import httpService from '../services/httpService'
import API_CONFIG from '../config/api'

const { SALES, PAYMENT_METHODS, CUSTOMERS, DELIVERIES } = API_CONFIG.ENDPOINTS

class DashboardModel {
  static async getData() {
    try {
      // Las cuatro peticiones salen a la vez (Promise.all) y se espera a que lleguen todas
      const [ventas, metodos, clientes, domicilios] = await Promise.all([
        httpService.get(`${SALES}?_sort=fecha&_order=desc`), // la más reciente primero
        httpService.get(PAYMENT_METHODS),
        httpService.get(CUSTOMERS),
        httpService.get(DELIVERIES)
      ])
      return { success: true, data: { ventas, metodos, clientes, domicilios } }
    } catch (error) {
      return {
        success: false,
        error: /failed to fetch/i.test(error.message) ? 'No hay conexión con el servidor. ¿Está encendido JSON Server?' : error.message
      }
    }
  }
}

export default DashboardModel
