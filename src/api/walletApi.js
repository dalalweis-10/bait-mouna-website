import axiosInstance from './axiosInstance'

export async function getWalletBalance(signal) {
  const { data } = await axiosInstance.get('/wallet', { requiresSession: true, signal })
  const value = data?.balance
  const balance = typeof value === 'string' && value.trim() ? Number(value) : value

  if (!Number.isFinite(balance)) throw new Error('Invalid wallet balance')

  return balance
}

export async function getWalletTransactions(page, signal) {
  const { data } = await axiosInstance.get('/wallet/transactions', {
    params: { page, limit: 10 },
    requiresSession: true,
    signal,
  })

  if (!Array.isArray(data?.data) || !Number.isInteger(data.total) || data.total < 0) {
    throw new Error('Invalid wallet transactions response')
  }

  return { entries: data.data, hasNext: page * 10 < data.total }
}
