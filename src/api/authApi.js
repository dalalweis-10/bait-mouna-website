import axiosInstance from './axiosInstance'

export const loginUser = async (credentials) => {
  const response = await axiosInstance.post('/auth/login', credentials)
  return response.data
}

export const registerUser = async (userData) => {
  const response = await axiosInstance.post('/auth/register', {
    ...userData,
    role: 'CUSTOMER',
  })
  return response.data
}

export const refreshUser = async (refreshToken) => {
  const response = await axiosInstance.post('/auth/refresh', { refreshToken })
  return response.data
}

export const logoutUser = async () => {
  await axiosInstance.post('/auth/logout', undefined, { requiresSession: true })
}
