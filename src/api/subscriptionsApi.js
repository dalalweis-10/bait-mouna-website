import axiosInstance from './axiosInstance'

export const getSubscriptions = async (page, signal) => {
  const response = await axiosInstance.get('/subscriptions', {
    params: { page, limit: 10 },
    requiresSession: true,
    signal,
  })
  return response.data
}

export const getSubscription = async (id, signal) => {
  const response = await axiosInstance.get('/subscriptions/' + id, { requiresSession: true, signal })
  return response.data
}
