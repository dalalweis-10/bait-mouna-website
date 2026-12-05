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
