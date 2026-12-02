import axios from 'axios'

// TODO (API): ضع عنوان الباك إند بملف .env بجانب package.json:
// VITE_API_BASE_URL=عنوان-السيرفر-الذي-يعطيك-إياه-فريق الـ API
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

export default axiosInstance