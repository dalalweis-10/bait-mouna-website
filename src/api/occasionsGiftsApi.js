import axiosInstance from './axiosInstance'
import { getProducts } from './productsApi'

async function getCateringItems(signal) {
  const items = []
  for (let page = 1; ; page += 1) {
    const { data: result } = await axiosInstance.get('/items', { params: { page }, signal })
    items.push(...result.data.map(item => ({
      id: `item-${item.id}`,
      itemId: item.id,
      name: item.name,
      category: `item-category-${item.categoryId ?? 'other'}`,
      categoryLabel: item.categoryName?.trim() || 'أصناف أخرى',
      unit: 'وحدة',
    })))
    if (!result.data.length || result.page * result.limit >= result.total) return items
  }
}

export async function getCateringCatalog(signal) {
  const [items, boxes] = await Promise.all([getCateringItems(signal), getProducts({}, { signal })])
  return [
    ...items,
    ...boxes.filter(box => box.available).map(box => ({
      id: `box-${box.id}`,
      boxId: box.id,
      name: box.name,
      category: 'boxes',
      categoryLabel: 'الصناديق',
      unit: 'صندوق',
    })),
  ]
}

export async function getOccasionRequests(page, signal) {
  const { data } = await axiosInstance.get('/special-orders', {
    params: { page, limit: 10 },
    requiresSession: true,
    signal,
  })
  if (!Array.isArray(data?.data)) throw new Error('Invalid occasion requests response')
  const meta = data.meta ?? data
  return {
    requests: data.data,
    hasNext: meta.totalPages != null ? page < Number(meta.totalPages)
      : meta.total != null ? page * Number(meta.limit ?? 10) < Number(meta.total)
        : data.data.length === 10,
  }
}

export async function replyToOccasionRequest(id, status) {
  await axiosInstance.patch('/special-orders/' + encodeURIComponent(id) + '/reply', { status }, { requiresSession: true })
}
