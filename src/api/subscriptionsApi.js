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

async function getCatalogRows(path, params, signal) {
  const rows = []
  const limit = 100
  for (let page = 1; ; page += 1) {
    const { data } = await axiosInstance.get(path, { params: { ...params, page, limit }, signal })
    if (!Array.isArray(data?.data) || !Number.isInteger(data.total)) {
      throw new Error('استجابة قائمة الطبخات غير صالحة.')
    }
    rows.push(...data.data)
    if (!data.data.length || rows.length >= data.total) return rows
  }
}

export const getSubscriptionMeals = async (signal) => {
  const categories = await getCatalogRows('/categories', {}, signal)
  const category = categories.find(({ type }) => ['طبخات', 'الطبخات'].includes(type?.trim()))
  if (!category) throw new Error('تعذّر العثور على تصنيف الطبخات.')

  const items = await getCatalogRows('/items', { categoryId: category.id }, signal)
  return items.filter(item => Number(item.stockQuantity) > 0 && item.isAvailable !== false).map(item => {
    const amount = Number(item.price)
    if (item.price == null || !Number.isFinite(amount) || amount < 0) {
      throw new Error('تعذّر قراءة سعر إحدى الطبخات.')
    }
    return {
      id: item.id,
      name: item.name,
      image: item.image ?? item.imageUrl,
      grandmotherName: item.grandMotherName ?? item.grandmotherName ?? item.grandMother?.fullName ?? '',
      price: Math.round(amount * 100),
      limit: Math.min(99, Number(item.stockQuantity)),
    }
  })
}

export const createSubscription = async (subscription) => {
  const response = await axiosInstance.post('/subscriptions', subscription, { requiresSession: true })
  return response.data
}

export const getSubscriptionWallet = async (signal) => {
  const response = await axiosInstance.get('/wallet', { requiresSession: true, signal })
  return response.data
}

export const confirmSubscription = async (id) => {
  const response = await axiosInstance.post('/subscriptions/' + id + '/confirm', undefined, { requiresSession: true })
  return response.data
}

export async function getSubscriptionAddresses(signal) {
  const { data } = await axiosInstance.get('/users/me/addresses', { requiresSession: true, signal })
  if (!Array.isArray(data)) throw new Error('تعذّر قراءة العناوين المحفوظة.')
  return data
}

export async function createSubscriptionAddress(values) {
  const { data } = await axiosInstance.post('/users/me/addresses', values, { requiresSession: true })
  return data
}
