import axiosInstance from './axiosInstance'

export async function createOrder(values) {
  const { data } = await axiosInstance.post('/orders', values, { requiresSession: true })
  return data
}

export async function requestOccasionQuote(values) {
  const { data } = await axiosInstance.post('/special-orders', values, { requiresSession: true })
  return data
}

export async function getMyOrders(page, signal) {
  const { data } = await axiosInstance.get('/orders', {
    params: { page, limit: 10 },
    requiresSession: true,
    signal,
  })
  const orders = data?.data
  if (!Array.isArray(orders)) throw new Error('Invalid orders response')

  const meta = data.meta ?? data
  const hasNext = meta.totalPages != null ? page < Number(meta.totalPages)
    : meta.total != null ? page * Number(meta.limit ?? 10) < Number(meta.total)
      : orders.length === 10
  return { orders, hasNext }
}

export async function getOrderDetails(id, signal) {
  const { data } = await axiosInstance.get('/orders/' + encodeURIComponent(id), {
    requiresSession: true,
    signal,
  })
  return data?.data ?? data
}

export async function cancelOrder(id) {
  await axiosInstance.patch('/orders/' + encodeURIComponent(id) + '/cancel', undefined, { requiresSession: true })
}
