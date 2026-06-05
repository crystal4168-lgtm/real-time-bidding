import axios from 'axios'
import useStore from '../store'

const BASE_URL = 'http://localhost:3000/api'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use((config) => {
  const token = useStore.getState().token || localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
}, (error) => Promise.reject(error))

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      const { status, data } = error.response
      // 401：令牌过期/无效 — 但如果在登录/注册页面则不应跳转，否则会打断错误提示
      if (status === 401 && !window.location.pathname.startsWith('/auth')) {
        useStore.getState().logout()
        window.location.href = '/auth'
      }
      return Promise.reject(data || { message: '请求失败' })
    }
    // 网络错误（未收到任何响应）
    return Promise.reject({ message: '请求失败，请检查网络' })
  }
)

export default api
