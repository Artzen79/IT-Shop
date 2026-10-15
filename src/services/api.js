/**
 * Central API Service
 * Handles all HTTP requests to the backend API
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'
// In development, Vite proxy forwards /api/* to http://localhost:3000
// In production, set VITE_API_BASE_URL to your backend URL

class ApiService {
  constructor(baseUrl) {
    this.baseUrl = baseUrl
  }

  /**
   * Make a GET request
   */
  async get(endpoint, params = {}) {
    const url = new URL(`${this.baseUrl}${endpoint}`, window.location.origin)

    // Add query parameters
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.append(key, value)
      }
    })

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    })

    return this._handleResponse(response)
  }

  /**
   * Make a POST request
   */
  async post(endpoint, data = {}) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(data),
    })

    return this._handleResponse(response)
  }

  /**
   * Make a PUT request
   */
  async put(endpoint, data = {}) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(data),
    })

    return this._handleResponse(response)
  }

  /**
   * Make a DELETE request
   */
  async delete(endpoint) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
      },
    })

    return this._handleResponse(response)
  }

  /**
   * Handle API response
   */
  async _handleResponse(response) {
    if (!response.ok) {
      let errorMessage = `HTTP Error ${response.status}`
      try {
        const errorData = await response.json()
        errorMessage = errorData.message || errorData.error || errorMessage
      } catch {
        // Response body is not JSON
      }
      const error = new Error(errorMessage)
      error.status = response.status
      throw error
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return null
    }

    return response.json()
  }
}

// Export singleton instance
const api = new ApiService(API_BASE_URL)
export default api
