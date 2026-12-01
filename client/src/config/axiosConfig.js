import axios from 'axios'

const BACKEND_URL = 'http://localhost:5000'

const api = axios.create({ baseURL: BACKEND_URL })

// Only allow requests to the configured backend domain.
api.interceptors.request.use((config) => {
  const requestUrl = new URL(config.url, config.baseURL)

  if (requestUrl.origin !== BACKEND_URL) {
    return Promise.reject(new Error('Requests are only allowed to http://localhost:5000'))
  }

  return config
})

export default api
