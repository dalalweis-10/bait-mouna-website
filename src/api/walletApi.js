import axiosInstance from './axiosInstance'

export async function getWallet(signal) {
  const { data } = await axiosInstance.get('/wallet', { signal, requiresSession: true })
  return data?.data ?? data
}

export async function getWalletTransactions(page, signal) {
  const { data } = await axiosInstance.get('/wallet/transactions', {
    params: { page, limit: 10 },
    signal,
    requiresSession: true,
  })
  const rows = Array.isArray(data) ? data : data?.data
  if (!Array.isArray(rows)) throw new Error('تعذّرت قراءة عمليات المحفظة.')
  const meta = data.meta ?? data
  const hasNext = meta.totalPages != null ? page < Number(meta.totalPages)
    : meta.total != null ? page * Number(meta.limit ?? 10) < Number(meta.total)
      : rows.length === 10
  return { rows, hasNext }
}


export async function depositWallet(amount) {
  const { data } = await axiosInstance.post(
    '/wallet/deposit',
    { amount },
    { requiresSession: true },
  )
  return data
}
