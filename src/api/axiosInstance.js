import axios from 'axios'

const backend = 'https://mouneh-backend-production.up.railway.app/api'
const configuredBase = (import.meta.env.VITE_API_BASE_URL || backend).trim().replace(/\/+$/, '')
const baseURL = configuredBase.endsWith('/api') ? configuredBase : configuredBase + '/api'

const axiosInstance = axios.create({ baseURL, timeout: 15000 })

export default axiosInstance
