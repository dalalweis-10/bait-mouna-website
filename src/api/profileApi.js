import axiosInstance from './axiosInstance'

export const getProfile = async (signal) => {
  const response = await axiosInstance.get('/users/me', { requiresSession: true, signal })
  return response.data
}

export const updateProfile = async (values) => {
  const response = await axiosInstance.patch('/users/me/profile', values, { requiresSession: true })
  return response.data
}

export const uploadAvatar = async (file) => {
  const form = new FormData()
  form.append('file', file)
  await axiosInstance.post('/users/me/profile/avatar', form, { requiresSession: true })
}

export function avatarUrl(value) {
  if (!value) return undefined
  try {
    const url = new URL(value, axiosInstance.defaults.baseURL)
    if (['https:', 'http:'].includes(url.protocol)) return url.href
  } catch {
    return undefined
  }
}
