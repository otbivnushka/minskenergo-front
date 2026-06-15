import axios from 'axios'
import { responseToCamel, requestToSnake } from '../utils/transform'

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
})

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  if (config.data && typeof config.data === 'object' && config.method !== 'get') {
    config.data = requestToSnake(config.data)
  }
  return config
})

axiosInstance.interceptors.response.use(
  (res) => {
    if (res.data && typeof res.data === 'object') {
      res.data = responseToCamel(res.data)
    }
    return res
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)
